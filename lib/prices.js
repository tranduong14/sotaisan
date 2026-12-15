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

async function getAll(crypto, stock) {
  const [c, s, fx] = await Promise.all([getCrypto(crypto), getStocks(stock), getUsdVnd()]);
  return { crypto: c, stock: s, usdVnd: fx, at: new Date().toISOString() };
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

module.exports = { getAll, getCrypto, getStocks, getUsdVnd, valueOf };
