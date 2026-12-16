// Lấy giá thị trường: crypto (Binance -> CoinGecko), chứng khoán VN (VPS -> VNDirect), tỷ giá USD/VND.
const STABLE = ['USDT', 'USDC', 'FDUSD', 'DAI', 'TUSD', 'BUSD'];
const UA = { 'User-Agent': 'Mozilla/5.0 (so-tai-san)', Accept: 'application/json' };

async function getJSON(url, ms = 6000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: UA, signal: ctl.signal });
    if (!r.ok) throw new Error(url + ' -> HTTP ' + r.status);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}

const clean = (list) =>
  [...new Set((list || []).map((s) => String(s).trim().toUpperCase()).filter((s) => /^[A-Z0-9]{1,15}$/.test(s)))];

async function getCrypto(symbols) {
  const out = {};
  const syms = clean(symbols).filter((s) => !STABLE.includes(s));
  // 1) Binance market-data endpoint (không yêu cầu API key)
  await Promise.allSettled(
    syms.map(async (s) => {
      const d = await getJSON(`https://data-api.binance.vision/api/v3/ticker/24hr?symbol=${s}USDT`);
      out[s] = { usd: +d.lastPrice, chg: +d.priceChangePercent, src: 'binance' };
    })
  );
  // 2) CoinGecko cho các coin không có trên Binance
  const miss = syms.filter((s) => !out[s]);
  if (miss.length) {
    try {
      const d = await getJSON(
        `https://api.coingecko.com/api/v3/simple/price?symbols=${miss.join(',').toLowerCase()}&vs_currencies=usd&include_24hr_change=true`
      );
      for (const [k, v] of Object.entries(d)) out[k.toUpperCase()] = { usd: v.usd, chg: v.usd_24h_change, src: 'coingecko' };
    } catch (e) {
      console.warn('coingecko', e.message);
    }
  }
  for (const s of clean(symbols)) if (STABLE.includes(s)) out[s] = { usd: 1, chg: 0, src: 'stable' };
  return out;
}

async function getStocks(symbols) {
  const out = {};
  const syms = clean(symbols);
  if (!syms.length) return out;
  // 1) VPS: giá khớp gần nhất (đơn vị nghìn đồng)
  try {
    const d = await getJSON(`https://bgapidatafeed.vps.com.vn/getliststockdata/${syms.join(',')}`);
    for (const r of Array.isArray(d) ? d : []) {
      const ref = +r.r || 0;
      const last = +r.lastPrice || ref;
      if (!last) continue;
      out[String(r.sym).toUpperCase()] = {
        price: Math.round(last * 1000),
        ref: Math.round(ref * 1000),
        chg: ref ? ((last - ref) / ref) * 100 : 0,
        src: 'vps',
      };
    }
  } catch (e) {
    console.warn('vps', e.message);
  }
  // 2) VNDirect: giá đóng cửa gần nhất cho mã còn thiếu
  const miss = syms.filter((s) => !out[s]);
  if (miss.length) {
    await Promise.allSettled(
      miss.map(async (s) => {
        const d = await getJSON(`https://finfo-api.vndirect.com.vn/v4/stock_prices?sort=date&q=code:${s}&size=1`);
        const r = d && d.data && d.data[0];
        if (!r) return;
        out[s] = {
          price: Math.round(+r.close * 1000),
          ref: Math.round(+r.basicPrice * 1000),
          chg: +r.pctChange || 0,
          src: 'vndirect',
          date: r.date,
        };
      })
    );
  }
  return out;
}

let fxCache = { v: null, at: 0 };
async function getUsdVnd() {
  if (fxCache.v && Date.now() - fxCache.at < 10 * 60 * 1000) return fxCache.v;
  let v = null;
  try {
    // Giá USDT theo VND (sát giá mua bán crypto thực tế)
    const d = await getJSON('https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=vnd');
    v = d && d.tether && d.tether.vnd;
  } catch (e) {
    console.warn('fx coingecko', e.message);
  }
  if (!v) {
    try {
      const d = await getJSON('https://open.er-api.com/v6/latest/USD');
      v = d && d.rates && d.rates.VND;
    } catch (e) {
      console.warn('fx er-api', e.message);
    }
  }
  if (!v) v = +process.env.USD_VND_FALLBACK || 26300;
  fxCache = { v, at: Date.now() };
  return v;
}

// Bảng giá vàng / bạc nhiều nguồn. Vàng quy về VND / chỉ. buy = tiệm mua lại (bạn bán), sell = tiệm bán (bạn mua)
async function getText(url, ms = 7000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (so-tai-san)' }, signal: ctl.signal });
    if (!r.ok) throw new Error(url + ' -> HTTP ' + r.status);
    return await r.text();
  } finally {
    clearTimeout(t);
  }
}
let goldCache = { v: null, at: 0 };
async function getGold() {
  if (goldCache.v && Date.now() - goldCache.at < 5 * 60 * 1000) return goldCache.v;
  const rows = [];
  const add = (r) => { if (r.buy > 0 || r.sell > 0 || r.usd > 0) rows.push(r); };
  const jobs = [
    // SJC (VND / lượng)
    (async () => {
      const d = JSON.parse(await getText('https://sjc.com.vn/GoldPrice/Services/PriceService.ashx'));
      const hcm = (d.data || []).filter((r) => r.BranchName === 'Hồ Chí Minh');
      const pick = (re) => hcm.find((r) => re.test(r.TypeName));
      const m = pick(/^Vàng SJC 1L/), n = pick(/^Vàng nhẫn SJC 99,99% 1 chỉ/), j = pick(/^Nữ trang 99,99%/);
      const at = d.latestDate;
      if (m) add({ id: 'SJC', name: 'Vàng miếng SJC', brand: 'SJC', group: 'gold', buy: m.BuyValue / 10, sell: m.SellValue / 10, at });
      if (n) add({ id: 'SJC_RING', name: 'Vàng nhẫn SJC 9999', brand: 'SJC', group: 'gold', buy: n.BuyValue / 10, sell: n.SellValue / 10, at });
      if (j) add({ id: 'SJC_JEW', name: 'Nữ trang SJC 99,99%', brand: 'SJC', group: 'gold', buy: j.BuyValue / 10, sell: j.SellValue / 10, at });
    })(),
    // PNJ (nghìn đồng / chỉ)
    (async () => {
      const d = JSON.parse(await getText('https://edge-api.pnj.io/ecom-frontend/v1/get-gold-price?zone=00'));
      const m = {};
      for (const r of d.data || []) m[r.masp] = r;
      const k = (x) => (+x > 0 ? +x * 1000 : null);
      const at = d.updateDate;
      if (m.N24K) add({ id: 'N24K', name: 'Vàng nhẫn PNJ 9999', brand: 'PNJ', group: 'gold', buy: k(m.N24K.giamua), sell: k(m.N24K.giaban), at });
      if (m['24K']) add({ id: '24K', name: 'Nữ trang PNJ 9999', brand: 'PNJ', group: 'gold', buy: k(m['24K'].giamua), sell: k(m['24K'].giaban), at });
      if (m['999']) add({ id: '999', name: 'Nữ trang PNJ 999', brand: 'PNJ', group: 'gold', buy: k(m['999'].giamua), sell: k(m['999'].giaban), at });
      if (m['22K']) add({ id: '22K', name: 'Vàng 916 (22K) PNJ', brand: 'PNJ', group: 'gold', buy: k(m['22K'].giamua), sell: k(m['22K'].giaban), at });
      if (m['75']) add({ id: '75', name: 'Vàng 750 (18K) PNJ', brand: 'PNJ', group: 'gold', buy: k(m['75'].giamua), sell: k(m['75'].giaban), at });
    })(),
    // Bảo Tín Minh Châu (VND / chỉ; bạc theo đơn vị ghi trong tên)
    (async () => {
      const x = await getText('https://api.btmc.vn/api/BTMCAPI/getpricebtmc?key=3kd8ub1llcg9t45hnoh8hmn7t5kc2v', 14000);
      const latest = {};
      const dt = (s) => { const m = /(\d+)\/(\d+)\/(\d+) (\d+):(\d+)/.exec(s || ''); return m ? +new Date(+m[3], m[2] - 1, +m[1], +m[4], +m[5]) : 0; };
      for (const m of x.matchAll(/n_(\d+)="([^"]*)"[^>]*?pb_\1="(\d*)"[^>]*?ps_\1="(\d*)"[^>]*?d_\1="([^"]*)"/g)) {
        const name = m[2], t = dt(m[5]);
        if (!latest[name] || latest[name].t < t) latest[name] = { buy: +m[3], sell: +m[4], at: m[5], t };
      }
      const g = (n) => latest[n];
      const r1 = g('NHẪN TRÒN TRƠN (Vàng Rồng Thăng Long)'), r2 = g('VÀNG MIẾNG VRTL (Vàng Rồng Thăng Long)'), r3 = g('TRANG SỨC VÀNG RỒNG THĂNG LONG 999.9 (Vàng BTMC)');
      if (r1) add({ id: 'BTMC_RING', name: 'Vàng nhẫn Bảo Tín Minh Châu', brand: 'BTMC', group: 'gold', buy: r1.buy, sell: r1.sell, at: r1.at });
      if (r2) add({ id: 'BTMC_VRTL', name: 'Vàng miếng Rồng Thăng Long', brand: 'BTMC', group: 'gold', buy: r2.buy, sell: r2.sell, at: r2.at });
      if (r3) add({ id: 'BTMC_JEW', name: 'Trang sức BTMC 999.9', brand: 'BTMC', group: 'gold', buy: r3.buy, sell: r3.sell, at: r3.at });
      for (const [name, v] of Object.entries(latest)) {
        if (!/^BẠC/.test(name)) continue;
        const unit = /1 KG|1000 GRAM/i.test(name) ? 'kg' : /1 LƯỢNG/i.test(name) ? 'lượng' : null;
        if (!unit) continue;
        const nice = name.replace(/\s*\(.*\)\s*$/, '').toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
        add({ id: 'AG_' + nice.replace(/[^A-Za-z0-9]/g, '').slice(0, 24) + unit, name: nice, brand: 'BTMC', group: 'silver', unit, buy: v.buy, sell: v.sell || null, at: v.at });
      }
    })(),
    // DOJI, Phú Quý, Bảo Tín Mạnh Hải (qua vang.today, VND / lượng)
    (async () => {
      const d = JSON.parse(await getText('https://www.vang.today/api/prices'));
      const p = d.prices || {};
      const at = (d.time || '') + ' ' + (d.date || '').split('-').reverse().join('/');
      const map = [['DOHCML', 'DOJI_BAR', 'Vàng miếng DOJI', 'DOJI'], ['DOJINHTV', 'DOJI_RING', 'Vàng nhẫn DOJI Hưng Thịnh Vượng', 'DOJI'], ['PQHN24NTT', 'PQ_RING', 'Vàng nhẫn Phú Quý 9999', 'Phú Quý'], ['BT9999NTT', 'BTMH_RING', 'Vàng nhẫn Bảo Tín Mạnh Hải', 'Bảo Tín Mạnh Hải']];
      for (const [code, id, name, brand] of map) {
        const r = p[code];
        if (r) add({ id, name, brand, group: 'gold', buy: r.buy / 10, sell: r.sell / 10, chg: (r.change_buy || 0) / 10, at });
      }
    })(),
    // Thế giới (USD / ounce)
    (async () => {
      const [au, ag] = await Promise.all([getJSON('https://api.gold-api.com/price/XAU'), getJSON('https://api.gold-api.com/price/XAG')]);
      if (au && au.price) add({ id: 'XAU', name: 'Vàng thế giới (XAU/USD)', brand: 'Thế giới', group: 'world', unit: 'oz', usd: +au.price, at: au.updatedAt });
      if (ag && ag.price) add({ id: 'XAG', name: 'Bạc thế giới (XAG/USD)', brand: 'Thế giới', group: 'world', unit: 'oz', usd: +ag.price, at: ag.updatedAt });
    })(),
  ];
  const res = await Promise.allSettled(jobs);
  res.forEach((r, i) => r.status === 'rejected' && console.warn('gold src', i, r.reason && r.reason.message));
  // nguồn nào lỗi lần này thì giữ giá lần trước của nguồn đó (có ghi giờ cập nhật)
  const out = { ...(goldCache.v || {}) };
  for (const r of rows) out[r.id] = r;
  if (rows.length) goldCache = { v: out, at: Date.now() };
  return out;
}

async function getAll(crypto, stock) {
  const [c, s, fx, g] = await Promise.all([getCrypto(crypto), getStocks(stock), getUsdVnd(), getGold()]);
  return { crypto: c, stock: s, usdVnd: fx, gold: g, at: new Date().toISOString() };
}

// Giá trị vàng đầu tư đang giữ (vàng để dành không tính)
function goldValue(lots, p) {
  let v = 0;
  for (const l of lots || []) {
    if (l.purpose !== 'invest' || l.status !== 'holding') continue;
    const px = (p.gold && p.gold[l.product] && p.gold[l.product].buy) || +l.buy_price || 0;
    v += (+l.qty || 0) * px;
  }
  return v;
}

// Tính giá trị (dùng chung cho cron chốt sổ)
function valueOf(a, p) {
  const q = +a.quantity || 0;
  const sym = (a.symbol || '').toUpperCase();
  if (a.type === 'crypto') {
    const px = a.manual_price != null ? +a.manual_price : STABLE.includes(sym) ? 1 : p.crypto[sym]?.usd ?? +a.avg_cost ?? 0;
    return q * px * p.usdVnd;
  }
  if (a.type === 'stock') {
    if (!a.symbol) return +a.amount || 0; // tiền sẵn trong tài khoản
    const px = a.manual_price != null ? +a.manual_price : p.stock[sym]?.price ?? +a.avg_cost ?? 0;
    return q * px;
  }
  if (a.type === 'bank') return (+a.amount || 0) * (a.currency === 'USD' ? p.usdVnd : 1);
  if (a.status === 'Đã trả') return 0;
  return +a.amount || 0;
}

module.exports = { getAll, getCrypto, getStocks, getUsdVnd, getGold, goldValue, valueOf };
