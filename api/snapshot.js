// Tác vụ định kỳ (Vercel Cron): chốt tài sản ròng mỗi ngày cho mọi người dùng.
const { createClient } = require('@supabase/supabase-js');
const { getAll, valueOf, goldValue } = require('../lib/prices');

function vnDay() {
  // Ngày theo giờ Việt Nam (UTC+7)
  return new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
}

module.exports = async (req, res) => {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(500).json({ error: 'Thiếu SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY' });

  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { data: assets, error } = await sb.from('assets').select('*').eq('archived', false);
  if (error) return res.status(500).json({ error: error.message });

  const crypto = assets.filter((a) => a.type === 'crypto').map((a) => a.symbol);
  const stock = assets.filter((a) => a.type === 'stock' && a.symbol).map((a) => a.symbol);
  const prices = await getAll(crypto, stock);
  const { data: gold } = await sb.from('gold_lots').select('*').eq('status', 'holding').eq('purpose', 'invest');
  const goldBy = {};
  const { data: gman } = await sb.from('gold_manual').select('*');
  const manBy = {};
  for (const m of gman || []) (manBy[m.user_id] ||= {})['M_' + m.id] = { buy: +m.buy, sell: m.sell };
  for (const l of gold || []) (goldBy[l.user_id] ||= []).push(l);

  const byUser = {};
  for (const a of assets) {
    const t = (byUser[a.user_id] ||= { crypto: 0, stock: 0, bank: 0, receivable: 0, loan: 0, savings: 0, debt: 0, stock_value: 0 });
    const v = valueOf(a, prices);
    t[a.type] += v;
    if (a.type === 'stock' && a.symbol) t.stock_value += v;
  }
  const day = vnDay();
  const rows = Object.entries(byUser).map(([user_id, t]) => { const g = goldValue(goldBy[user_id], { ...prices, gold: { ...(prices.gold || {}), ...(manBy[user_id] || {}) } }); return {
    user_id,
    day,
    crypto: Math.round(t.crypto),
    stock: Math.round(t.stock),
    bank: Math.round(t.bank),
    debt: Math.round(t.debt),
    loan: Math.round(t.loan),
    receivable: Math.round(t.receivable),
    savings: Math.round(t.savings),
    liquid: Math.round(t.crypto + t.stock + t.bank),
    stock_value: Math.round(t.stock_value),
    gold: Math.round(g),
    total: Math.round(t.crypto + t.stock + t.bank + t.receivable + t.loan + g - t.debt), // quỹ cho con và vàng để dành chỉ theo dõi
    usd_vnd: prices.usdVnd,
    taken_at: new Date().toISOString(),
  }; });
  if (rows.length) {
    const { error: e2 } = await sb.from('snapshots').upsert(rows, { onConflict: 'user_id,day' });
    if (e2) return res.status(500).json({ error: e2.message });
  }
  res.status(200).json({ ok: true, day, users: rows.length });
};
