{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STABLE=['USDT','USDC','FDUSD','DAI','TUSD','BUSD'];
const TYPES={
  crypto:{label:'Crypto',one:'coin'},
  stock:{label:'Chứng khoán',one:'mã cổ phiếu'},
  bank:{label:'Ngân hàng',one:'tài khoản'},
  receivable:{label:'Tiền nợ',one:'người nợ',sub:'Người khác đang nợ bạn'},
  loan:{label:'Cho vay',one:'khoản cho vay'},
  savings:{label:'Tiết kiệm cho con',one:'quỹ tiết kiệm'},
  debt:{label:'Bạn đang nợ',one:'khoản bạn nợ'}
};
const IC={
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 finger:'<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M9.9 4.2A10 10 0 0 1 12 4c6.4 0 10 8 10 8a17 17 0 0 1-2.2 3.2M6.6 6.6C3.8 8.4 2 12 2 12s3.6 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="M14.1 14.1a3 3 0 0 1-4.2-4.2"/><path d="m2 2 20 20"/>',
 gold:'<path d="M3 20h18l-2.4-6H5.4z"/><path d="M7.5 14 9 9h6l1.5 5"/><path d="M12 3v2M7 4.5l1 1.5M17 4.5 16 6"/>',
 overview:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 crypto:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
 stock:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
 bank:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 21 7H3z"/>',
 receivable:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 loan:'<circle cx="12" cy="12" r="10"/><path d="M8 16 16 8"/><path d="M9 8h7v7"/>',
 savings:'<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
 debt:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
 trades:'<path d="m8 3-4 4 4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
 history:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
 more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
 settings:'<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
 plus:'<path d="M5 12h14"/><path d="M12 5v14"/>'};
Object.assign(IC,{
 cashflow:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
 check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
 rate:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
 calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
 pie:'<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>'});
IC.yearly='<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx=".5"/><rect x="12" y="8" width="3" height="10" rx=".5"/><rect x="17" y="5" width="3" height="13" rx=".5"/>';
Object.assign(IC,{heart:'<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
 plane:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',work:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',home:'<path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-8h6v8"/>'});
IC.goals='<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>';
IC.x='<path d="M18 6 6 18M6 6l12 12"/>';
IC.alert='<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>';
const KICON=[[/^tiến độ/i,'goals'],[/^đúng hạn/i,'check'],[/^đã qua/i,'calendar'],[/^đầu năm/i,'calendar'],[/^thay đổi trong/i,'activity'],[/^tháng tăng/i,'stock'],[/^(hiện tại|cuối năm)$/i,'wallet'],[/^thu trong/i,'stock'],[/^chi trong/i,'cashflow'],[/còn lại/i,'wallet'],[/trung bình/i,'calendar'],[/chủ động/i,'activity'],[/đang giữ/i,'stock'],[/đã chốt/i,'check'],[/tỷ giá|lãi suất|lãi .*tháng|lãi tiết kiệm/i,'rate'],[/tiền sẵn/i,'cash'],[/hạn/i,'calendar'],[/số lệnh/i,'trades'],[/cho vay/i,'loan'],[/nợ|chưa trả/i,'receivable'],[/tài khoản/i,'bank'],[/coin/i,'crypto'],[/cổ phiếu/i,'stock']];
const kicon=l=>{for(const [re,k] of KICON)if(re.test(l))return k;return 'wallet'};
const icon=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[k]||''}</svg>`;
const STATUS={receivable:['Chưa trả','Đã trả'],loan:['Đang vay','Đã trả'],debt:['Đang nợ','Đã trả']};
const ORDER=['crypto','stock','bank','receivable','loan','savings','debt'];
const RANGES=[[30,'30 ngày'],[90,'90 ngày'],[180,'6 tháng'],[365,'1 năm'],[0,'Tất cả']];
const LIQUID=['crypto','stock','bank'];

const S={mode:'demo',sb:null,user:null,assets:[],snaps:[],logs:[],trades:[],cashflows:[],recurring:[],budgets:[],goals:[],gold:[],goldManual:[],cfMonth:null,yrYear:null,cfScope:'all',cfView:'month',cfBar:(()=>{try{return localStorage.getItem('cfBar')}catch{return null}})(),cfYear:null,
  prices:{crypto:{},stock:{},gold:null,usdVnd:null,at:null},
  set:{usdVnd:'',interval:15},tab:'overview',range:0,prev:{},histAll:false};

/* ---------- format ---------- */
const nf=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:0});
const nf2=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2});
const nf8=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:8});
const vnd=v=>v==null||isNaN(v)?'—':nf.format(Math.round(v))+' ₫';
function short(v){return vnd(v)}
const usd=v=>v==null||isNaN(v)?'—':'$'+(Math.abs(v)<1?nf8:nf2).format(v);
const sgnU=v=>v==null||isNaN(v)?'—':(v>0?'+':v<0?'−':'')+usd(Math.abs(v));
const pct=v=>v==null||!isFinite(v)?'—':(v>0?'+':v<0?'−':'')+nf2.format(Math.abs(v))+'%';
const sgn=v=>v==null||isNaN(v)?'—':(v>0?'+':v<0?'−':'')+short(Math.abs(v));
const cls=v=>v>0?'up':v<0?'down':'mute';
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const dParse=s=>{const[y,m,d]=String(s).slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const dFmt=s=>s?dParse(s).toLocaleDateString('vi-VN'):'';
const uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const isCash=a=>a.type==='stock'&&!a.symbol;
const monthsBetween=(a,b)=>(b.getFullYear()-a.getFullYear())*12+(b.getMonth()-a.getMonth())-(b.getDate()<a.getDate()?1:0);

/* ---------- valuation ---------- */
const fx=()=>+S.set.usdVnd||S.prices.usdVnd||26000;
function priceOf(a){
  if(a.manual_price!=null&&a.manual_price!=='')return +a.manual_price;
  const sym=(a.symbol||'').toUpperCase();
  if(a.type==='crypto'){if(STABLE.includes(sym))return 1;return S.prices.crypto[sym]?.usd??null}
  if(a.type==='stock')return S.prices.stock[sym]?.price??null;
  return null}
function chgOf(a){const sym=(a.symbol||'').toUpperCase();
  if(a.type==='crypto')return STABLE.includes(sym)?0:S.prices.crypto[sym]?.chg;
  if(a.type==='stock')return S.prices.stock[sym]?.chg;}
function valueOf(a){const q=+a.quantity||0;
  if(a.type==='crypto'){const p=priceOf(a)??(+a.avg_cost||0);return q*p*fx()}
  if(a.type==='stock'){if(isCash(a))return +a.amount||0;const p=priceOf(a)??(+a.avg_cost||0);return q*p}
  if(a.type==='bank')return (+a.amount||0)*(a.currency==='USD'?fx():1);
  if(STATUS[a.type]&&a.status==='Đã trả')return 0;
  return +a.amount||0}
function costOf(a){const q=+a.quantity||0;
  if(a.type==='crypto')return q*(+a.avg_cost||0)*fx();
  if(a.type==='stock')return isCash(a)?0:q*(+a.avg_cost||0);
  return 0}
const live=()=>S.assets.filter(a=>!a.archived);
function totals(){const t={};for(const k of ORDER)t[k]=0;
  for(const a of live())t[a.type]+=valueOf(a);
  t.assets=ORDER.filter(k=>k!=='debt'&&k!=='savings').reduce((s,k)=>s+t[k],0);
  t.gold=goldInvestValue();t.assets+=t.gold;
  t.liquid=LIQUID.reduce((s,k)=>s+t[k],0);t.net=t.assets-t.debt;return t}

/* ---------- storage ---------- */
const LS='so-tai-san.v2';
const lsGet=()=>{try{return JSON.parse(localStorage.getItem(LS))}catch{return null}};
const lsSave=()=>{if(S.mode==='demo')return;try{localStorage.setItem(LS,JSON.stringify({assets:S.assets,snaps:S.snaps,logs:S.logs,trades:S.trades,cashflows:S.cashflows,recurring:S.recurring,budgets:S.budgets,goals:S.goals,gold:S.gold,goldManual:S.goldManual,set:S.set}))}catch{}};
const lsSaveSet=()=>{try{const d=lsGet()||{};d.set=S.set;localStorage.setItem(LS,JSON.stringify(d))}catch{}};
const strip=o=>{const x={...o};delete x.id;delete x.user_id;delete x.created_at;return x};
const DB={
  async load(){
    if(S.mode==='cloud'){
      const sb=S.sb;
      const [a,s,l,t,cf,rc,bg,gl,gm,go]=await Promise.all([
        sb.from('assets').select('*').order('created_at'),
        sb.from('snapshots').select('*').order('day'),
        sb.from('logs').select('*').order('created_at',{ascending:false}).limit(300),
        sb.from('trades').select('*').order('day',{ascending:false}),
        sb.from('cashflows').select('*').order('day',{ascending:false}),
        sb.from('cf_recurring').select('*').order('dom'),
        sb.from('cf_budgets').select('category,amount'),
        sb.from('gold_lots').select('*').order('buy_day'),
        sb.from('gold_manual').select('*').order('name'),
        sb.from('goals').select('*').order('created_at')]);
      for(const r of [a,s,l,t])if(r.error)throw r.error;
      S.assets=a.data;S.snaps=s.data;S.logs=l.data;S.trades=t.data;S.cashflows=cf.error?[]:cf.data;if(cf.error)console.warn(cf.error);S.recurring=rc.error?[]:rc.data;S.budgets=bg.error?[]:bg.data;S.gold=gl.error?[]:gl.data;S.goldManual=gm.error?[]:gm.data;S.goals=go.error?[]:go.data;if(go.error)console.warn(go.error);
      const st=lsGet();if(st?.set)S.set=st.set;
    }else if(S.mode==='local'){
      const d=lsGet();
      if(d){S.assets=d.assets||[];S.snaps=d.snaps||[];S.logs=d.logs||[];S.trades=d.trades||[];S.cashflows=d.cashflows||[];S.recurring=d.recurring||[];S.budgets=d.budgets||[];S.goals=d.goals||[];S.gold=d.gold||[];S.goldManual=d.goldManual||[];if(d.set)S.set=d.set}
    }else seed();
  },
  async saveAsset(a){
    a.updated_at=new Date().toISOString();
    if(S.mode==='cloud'){
      const row={...a};if(!row.id)delete row.id;row.user_id=S.user.id;
      const {data,error}=await S.sb.from('assets').upsert(row).select().single();
      if(error)throw error;return data}
    if(!a.id){a.id=uid();a.created_at=a.updated_at}
    return a},
  async delAsset(id){if(S.mode==='cloud'){const {error}=await S.sb.from('assets').delete().eq('id',id);if(error)throw error}},
  async putSnaps(list){
    for(const sn of list){const i=S.snaps.findIndex(x=>x.day===sn.day);if(i>=0)S.snaps[i]={...S.snaps[i],...sn};else S.snaps.push(sn)}
    S.snaps.sort((a,b)=>a.day<b.day?-1:1);
    if(S.mode==='cloud'){const {error}=await S.sb.from('snapshots').upsert(list.map(sn=>({...strip(sn),user_id:S.user.id})),{onConflict:'user_id,day'});if(error)throw error}
    else lsSave()},
  async addTrade(t){
    if(S.mode==='cloud'){const {data,error}=await S.sb.from('trades').insert({...strip(t),user_id:S.user.id}).select().single();if(error)throw error;t=data}
    else{t.id=uid();t.created_at=new Date().toISOString()}
    S.trades.push(t);S.trades.sort((a,b)=>a.day<b.day?1:-1);lsSave();return t},
  async delTrade(id){if(S.mode==='cloud'){const {error}=await S.sb.from('trades').delete().eq('id',id);if(error)throw error}
    S.trades=S.trades.filter(x=>x.id!==id);lsSave()},
  async addLog(l){l.created_at=new Date().toISOString();
    if(S.mode==='cloud'){l.user_id=S.user.id;const {data,error}=await S.sb.from('logs').insert(l).select().single();if(!error)l=data}
    else l.id=uid();
    S.logs.unshift(l);lsSave()}
};

/* ---------- preview data ---------- */
function seed(){
  const D=window.SEED;
  if(D){
    S.assets=D.assets.map(a=>({id:uid(),created_at:new Date().toISOString(),...a}));
    S.trades=D.trades.map(t=>({id:uid(),...t})).sort((a,b)=>a.day<b.day?1:-1);
    S.snaps=D.snaps.slice();Object.assign(S.prices,D.prices||{});
    const byName=n=>S.assets.find(a=>a.name===n)?.id||null;
    S.cashflows=(D.cashflows||[]).map(t=>({id:uid(),created_at:new Date().toISOString(),...t,account_id:t.account_id||byName(t.account_name),to_account_id:t.to_account_id||byName(t.to_account_name)}));
    S.cashflows.forEach(t=>cfApplyLocal(t,1));
    if(D.usdVnd)S.set.usdVnd=D.usdVnd;S.logs=[];return}
  const A=o=>({id:uid(),created_at:new Date().toISOString(),quantity:0,avg_cost:0,amount:0,...o});
  S.assets=[A({type:'crypto',symbol:'BTC',name:'Bitcoin',quantity:0.05,avg_cost:62000}),A({type:'stock',symbol:'FPT',name:'FPT',quantity:500,avg_cost:118000}),
    A({type:'stock',symbol:null,name:'Tiền sẵn trong tài khoản',amount:20000000}),A({type:'bank',name:'Vietcombank',note:'Tiền sinh hoạt',amount:15000000}),
    A({type:'receivable',name:'Bạn A',status:'Chưa trả',amount:5000000}),A({type:'loan',name:'Anh B',status:'Đang vay',amount:50000000}),
    A({type:'savings',name:'Tiết kiệm cho con',counterparty:'Vietcombank',amount:11000000,initial_amount:3000000,monthly_amount:2000000,interest_rate:6,term_months:24,start_date:'2026-08-05',last_contrib:'2026-12-05'})];
  S.prices.crypto={BTC:{usd:90000}};S.prices.stock={FPT:{price:125000}};S.prices.usdVnd=26000;
}

/* ---------- prices ---------- */
let ws=null,wsKey='',wsRetry=0,pollT=null;
async function refreshPrices(){
  if(S.mode==='demo')return;
  const c=[...new Set(live().filter(a=>a.type==='crypto'&&a.symbol).map(a=>a.symbol.toUpperCase()).filter(s=>!STABLE.includes(s)))];
  const s=[...new Set(live().filter(a=>a.type==='stock'&&a.symbol).map(a=>a.symbol.toUpperCase()))];
  try{
    const r=await fetch('/api/prices?crypto='+encodeURIComponent(c.join(','))+'&stock='+encodeURIComponent(s.join(',')));
    if(!r.ok)throw new Error(r.status);
    const d=await r.json();
    for(const k in d.crypto)if(!(ws&&ws.readyState===1&&S.prices.crypto[k]?.src==='ws'))S.prices.crypto[k]=d.crypto[k];
    Object.assign(S.prices.stock,d.stock||{});if(d.gold&&Object.keys(d.gold).length)S.prices.gold=d.gold;
    if(d.usdVnd)S.prices.usdVnd=d.usdVnd;
    S.prices.at=Date.now();setLive(true);
  }catch(e){console.warn('prices',e);setLive(false,'Không lấy được giá')}
  openWS(c);priceRender();autoSnap();
}
function openWS(syms){
  const key=syms.slice().sort().join(',');
  if(key===wsKey&&ws&&ws.readyState<=1)return;
  wsKey=key;try{ws&&ws.close()}catch{}ws=null;
  if(!syms.length)return;
  try{
    ws=new WebSocket('wss://data-stream.binance.vision/stream?streams='+syms.map(s=>s.toLowerCase()+'usdt@miniTicker').join('/'));
    ws.onopen=()=>{wsRetry=0;setLive(true)};
    ws.onmessage=e=>{const d=JSON.parse(e.data).data;if(!d||!d.s)return;
      const k=d.s.replace(/USDT$/,''),c=+d.c,o=+d.o;
      S.prices.crypto[k]={usd:c,chg:o?(c-o)/o*100:0,src:'ws'};S.prices.at=Date.now();queueRender()};
    ws.onclose=()=>{if(wsKey!==key)return;setTimeout(()=>{if(wsKey===key){wsKey='';openWS(syms)}},Math.min(30000,2000*2**wsRetry++))};
  }catch(e){console.warn(e)}
}
function startPolling(){clearInterval(pollT);if(S.mode==='demo')return;
  pollT=setInterval(refreshPrices,Math.max(5,+S.set.interval||15)*1000)}
let lastSnap=0;
function curSnap(){const t=totals();const r=x=>Math.round(x);
  return {day:today(),total:r(t.net),crypto:r(t.crypto),stock:r(t.stock),bank:r(t.bank),receivable:r(t.receivable),loan:r(t.loan),savings:r(t.savings),debt:r(t.debt),gold:r(t.gold),liquid:r(t.liquid),taken_at:new Date().toISOString(),stock_value:r(live().filter(a=>a.type==='stock'&&!isCash(a)).reduce((s,a)=>s+valueOf(a),0)),usd_vnd:fx()}}
async function autoSnap(force){
  if(S.mode==='demo'||!S.prices.at)return;
  if(!force&&Date.now()-lastSnap<10*60*1000)return;lastSnap=Date.now();
  try{await DB.putSnaps([curSnap()])}catch(e){console.warn(e)}
}
function setLive(on,msg){
  const txt=S.mode==='demo'?'Bản xem trước':on?'Trực tiếp · '+new Date(S.prices.at||Date.now()).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}):(msg||'Ngoại tuyến');
  const short=S.mode==='demo'?'Xem trước':on?'Trực tiếp':(msg||'Ngoại tuyến');
  for(const [d,t,x] of [['#liveDot','#liveTxt',txt],['#liveDot2','#liveTxt2',short]]){$(d).className='dot'+(on?' live':'');$(t).textContent=x}
  $('#liveDot2').parentElement.title=txt}

/* ---------- render ---------- */
let rq=0;function queueRender(){if(rq)return;rq=setTimeout(()=>{rq=0;priceRender();setLive(true)},1000)}
function priceRender(){renderHero();if(['overview','crypto','stock','gold','goals'].includes(S.tab))renderView()}
function render(){renderHero();renderView()}
const NAV_GROUPS=[
  {id:'cash',label:'Dòng tiền',ic:'wallet',items:['cashflow','bank']},
  {id:'invest',label:'Đầu tư',ic:'stock',items:['crypto','stock','gold','trades']},
  {id:'debt',label:'Cho vay & nợ',ic:'loan',items:['receivable','loan','debt']},
  {id:'goals',label:'Quỹ & mục tiêu',ic:'goals',items:['goals','savings']},
  {id:'report',label:'Báo cáo',ic:'history',items:['yearly','history']}];
const navCollapsed=()=>{try{return JSON.parse(localStorage.getItem('sts.nav')||'{}')}catch{return {}}};
function navHTML(tl,cur,more){
  const lab=Object.fromEntries(tl);const col=more?{}:navCollapsed();
  const link=k=>`<a href="#${k}" ${cur(k)}>${more?icon(k):''}<span>${lab[k]}</span></a>`;
  let h=more?'':`<a class="ntop" href="#overview" ${cur('overview')}>${icon('overview')}<span>Tổng quan</span></a>`;
  for(const g of NAV_GROUPS){const its=g.items.filter(k=>lab[k]&&(!more||!more.includes(k)));if(!its.length)continue;
    const active=its.includes(S.tab),closed=!more&&col[g.id]&&!active;
    h+=`<div class="ngrp${closed?' closed':''}${active?' act':''}">${more?`<div class="nhead">${icon(g.ic)}<span>${g.label}</span></div>`
      :`<button type="button" class="nhead" data-navgrp="${g.id}" aria-expanded="${!closed}">${icon(g.ic)}<span>${g.label}</span><svg class="i chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>`}<div class="nitems">${its.map(link).join('')}</div></div>`}
  return h}
function moreHTML(tl,cur){
  const lab=Object.fromEntries(tl);
  const tile=k=>`<a class="mtile" href="#${k}" ${cur(k)}>${icon(k)}<span>${esc(lab[k])}</span></a>`;
  const sec=(ic,label,inner,n)=>`<section class="msec" style="--n:${Math.min(4,n)}"><div class="mlbl"><span>${label}</span></div><div class="mgrid">${inner}</div></section>`;
  let h=`<div class="mhead"><b>Menu</b><button type="button" class="iconbtn" data-closemore aria-label="Đóng menu">${icon('x')}</button></div>`;
  let body=sec('overview','Chung',tile('overview'),1);
  for(const g of NAV_GROUPS){const its=g.items.filter(k=>lab[k]);if(its.length)body+=sec(g.ic,({goals:'Mục tiêu',debt:'Cho vay & nợ'})[g.id]||g.label,its.map(tile).join(''),its.length)}
  let sys=`<button type="button" class="mtile" id="btnSettings3">${icon('settings')}<span>Cài đặt</span></button>`;
  if(typeof lockOn==='function'&&lockOn())sys+=`<button type="button" class="mtile" id="btnLockNow">${icon('lock')}<span>Khoá app</span></button>`;
  return h+`<div class="mwrap">${body}${sec('settings','Hệ thống',sys,sys.split('mtile').length-1)}</div>`}
function tabList(){const t=[['overview','Tổng quan'],['cashflow','Thu chi'],['crypto','Crypto'],['stock','Chứng khoán'],['gold','Vàng'],['bank','Ngân hàng'],['receivable','Tiền nợ'],['loan','Cho vay'],['goals','Mục tiêu năm'],['savings','Quỹ cho con']];
  if(S.assets.some(a=>a.type==='debt')||S.tab==='debt')t.push(['debt','Bạn đang nợ']);
  t.push(['trades','Giao dịch'],['yearly','Tổng hợp năm'],['history','Lịch sử']);return t}

function snapsInRange(){
  const list=S.snaps.slice();const cur=curSnap();
  if(S.prices.at||S.mode==='demo'){const last=list[list.length-1];if(last&&last.day===cur.day)list[list.length-1]=cur;else if(S.mode!=='demo'||!last||Math.abs(last.total-cur.total)>1)list.push(cur)}
  if(!S.range)return list;
  const c=new Date();c.setDate(c.getDate()-S.range);
  return list.filter(s=>dParse(s.day)>=c)}
function snapBefore(days){const c=new Date();c.setHours(0,0,0,0);c.setDate(c.getDate()-days);
  let r=null;for(const s of S.snaps)if(dParse(s.day)<=c)r=s;return r}

function renderHero(){
  const t=totals();
  $('#netWorth').textContent=vnd(t.net);
  $('#liquid').textContent=vnd(t.liquid);
  const y=snapBefore(1),r=S.range?snapBefore(S.range):S.snaps[0];
  const dd=(el,base)=>{const e=$(el);if(!base){e.textContent='Chưa có dữ liệu';e.className='mute';e.style.fontWeight='400';return}
    e.style.fontWeight='';const v=t.net-base.total;e.textContent=sgn(v)+' ('+pct(base.total?v/Math.abs(base.total)*100:0)+')';e.className='num '+cls(v)};
  
  dd('#d1',y);dd('#dR',r);
  $('#d1').previousElementSibling.textContent=y?'So với lần chốt '+dParse(y.day).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'}):'So với lần chốt trước';
  $('#dRangeLbl').textContent=S.range?'So với '+RANGES.find(x=>x[0]===S.range)[1]+' trước':'Từ '+(S.snaps[0]?dFmt(S.snaps[0].day):'đầu');
  $('#mix').innerHTML=donutHTML(t);
  $('#ranges').innerHTML=RANGES.map(([d,l])=>`<button type="button" data-r="${d}" aria-pressed="${S.range===d}">${l}</button>`).join('');
  drawChart();
}

const PAL={crypto:'#F7931A',stock:'#3B82F6',bank:'#3ECF8E',receivable:'#A78BFA',loan:'#F472B6',savings:'#22D3EE',debt:'#F87171',gold:'#E5A50A'};
function donutHTML(t){
  const keys=ORDER.filter(k=>k!=='debt'&&k!=='savings'&&t[k]>0).concat(t.gold>0?['gold']:[]);const TL=k=>k==='gold'?'Vàng đầu tư':TYPES[k].label;const tot=keys.reduce((s,k)=>s+t[k],0);
  if(!tot)return '<p class="hint">Chưa có tài sản để phân bổ.</p>';
  const r=58,C=2*Math.PI*r,gap=keys.length>1?3:0;let off=0;
  const segs=keys.map(k=>{const len=t[k]/tot*C;const seg=`<circle class="seg-d" data-k="${k}" r="${r}" cx="80" cy="80" fill="none" stroke="${PAL[k]}" stroke-width="20" stroke-dasharray="${Math.max(0,len-gap).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"><title>${TL(k)}: ${vnd(t[k])} (${nf2.format(t[k]/tot*100)}%)</title></circle>`;off+=len;return seg}).join('');
  const legend=keys.map(k=>`<li data-k="${k}"><i style="background:${PAL[k]}"></i><span>${TL(k)}</span><b class="num">${nf2.format(t[k]/tot*100)}%</b><span class="num amt">${vnd(t[k])}</span></li>`).join('')+
    (t.debt?`<li><i style="background:${PAL.debt}"></i><span>Bạn đang nợ</span><b></b><span class="num amt down">−${vnd(t.debt)}</span></li>`:'');
  return `<div class="donut"><div class="dhead"><span class="ic">${icon('pie')}</span><span class="lbl">Phân bổ tài sản</span></div>
   <div class="dwrap"><svg viewBox="0 0 160 160" role="img" aria-label="Biểu đồ tròn phân bổ tài sản theo nhóm"><circle r="${r}" cx="80" cy="80" fill="none" stroke="var(--muted)" stroke-width="20"/><g transform="rotate(-90 80 80)">${segs}</g>
   <text x="80" y="74" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">Tổng tài sản</text><text x="80" y="92" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">${vnd(tot)}</text></svg></div>
   <ul class="legend">${legend}</ul><p class="hint" style="margin:8px 6px 0">Dòng tiền chủ động gồm crypto, chứng khoán và ngân hàng.</p></div>`}
const HPAL=['#3B82F6','#3ECF8E','#F7931A','#A78BFA','#F472B6','#22D3EE','#FACC15','#FB7185','#94A3B8','#34D399'];
function donutSVG(items,centerLabel){
  const tot=items.reduce((s,x)=>s+x.v,0);if(!tot)return '';const r=58,C=2*Math.PI*r,gap=items.length>1?3:0;let off=0;
  const segs=items.map(x=>{const len=x.v/tot*C;const g=`<circle class="seg-d" data-k="${esc(x.k)}" r="${r}" cx="80" cy="80" fill="none" stroke="${x.c}" stroke-width="20" stroke-dasharray="${Math.max(0,len-gap).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"><title>${esc(x.label)}: ${vnd(x.v)} (${nf2.format(x.v/tot*100)}%)</title></circle>`;off+=len;return g}).join('');
  return `<svg viewBox="0 0 160 160" role="img" aria-label="Biểu đồ tròn phân bổ"><circle r="${r}" cx="80" cy="80" fill="none" stroke="var(--muted)" stroke-width="20"/><g transform="rotate(-90 80 80)">${segs}</g><text x="80" y="74" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">${esc(centerLabel)}</text><text x="80" y="92" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">${vnd(tot)}</text></svg>`}
function tabChartsHTML(k,list){
  const items=list.map((a,i)=>({k:a.id,label:isCash(a)?'Tiền sẵn':(a.symbol||a.name),v:Math.max(0,valueOf(a)),c:isCash(a)?'#64748B':HPAL[i%HPAL.length]})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
  const tot=items.reduce((s,x)=>s+x.v,0);
  const legend=items.map(x=>`<li data-k="${esc(x.k)}"><i style="background:${x.c}"></i><span>${esc(x.label)}</span><b class="num">${nf2.format(x.v/tot*100)}%</b><span class="num amt">${esc(vnd(x.v))}${k==='crypto'?`<br><small>${esc(usd(x.v/fx()))}</small>`:''}</span></li>`).join('');
  return `<div class="duo"><div class="card pc"><div class="dhead"><span class="ic">${icon('activity')}</span><span class="lbl">Giá trị ${k==='stock'?'tài khoản chứng khoán (gồm tiền sẵn)':'crypto'} theo thời gian</span></div>
    ${k==='stock'?'<div class="clegend"><span><i style="background:var(--pri)"></i>Giá trị tài khoản</span><span><i style="background:#3B82F6"></i>Giá trị cổ phiếu</span><span><i class="mk-out"></i>Lần rút</span><span><i class="mk-in"></i>Lần nạp</span></div>':''}
    ${k==='stock'&&!S.snaps.some(x=>x.stock_value!=null&&x.day<today())?'<p class="hint" style="margin:4px 0 0">Đường giá trị cổ phiếu bắt đầu ghi nhận từ '+esc(dFmt(today()))+', sẽ dài dần qua mỗi lần chốt sổ.</p>':''}
    <div class="cwrap"><svg class="schart" id="sc_${k}" tabindex="0" role="img" aria-label="Biểu đồ giá trị theo thời gian"></svg><div class="ctip" hidden></div></div></div>
    <div class="card pc donut"><div class="dhead"><span class="ic">${icon('pie')}</span><span class="lbl">Phân bổ ${k==='stock'?'theo mã':'theo coin'}</span></div>
    ${tot?`<div class="dwrap">${donutSVG(items,'Tổng')}</div><ul class="legend">${legend}</ul>`:'<p class="hint">Chưa có dữ liệu.</p>'}</div></div>`}
function seriesFor(k){
  const pts=S.snaps.map(s=>({day:s.day,v:+s[k]||0,h:s.stock_value==null?null:+s.stock_value,fx:+s.usd_vnd||26000}));const cur=totals()[k],d=today(),ch=curSnap().stock_value;
  if(S.prices.at||S.mode==='demo'){if(pts.length&&pts[pts.length-1].day===d){pts[pts.length-1].v=cur;pts[pts.length-1].h=ch}else pts.push({day:d,v:cur,h:ch})}
  return pts}
function drawSeries(k){
  const svg=document.getElementById('sc_'+k);if(!svg)return;const W=svg.clientWidth||600,H=svg.clientHeight||240;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const data=seriesFor(k);if(data.length<2){svg.innerHTML=`<text x="0" y="${H/2}" fill="currentColor" opacity=".6" font-size="14">Cần ít nhất 2 lần chốt sổ để vẽ biểu đồ.</text>`;return}
  const pl=4,pr=4,pt=22,pb=24;const two=k==='stock';const vs=data.map(d=>d.v).concat(two?data.filter(d=>d.h!=null).map(d=>d.h):[]);let mn=Math.min(...vs),mx=Math.max(...vs);if(mn===mx){mn-=1;mx+=1}const pad=(mx-mn)*.1;mn=Math.max(0,mn-pad);mx+=pad;
  const t0=dParse(data[0].day).getTime(),t1=dParse(data[data.length-1].day).getTime();
  const Xd=day=>pl+(dParse(day).getTime()-t0)/Math.max(1,t1-t0)*(W-pl-pr),X=i=>Xd(data[i].day),Y=v=>pt+(mx-v)*(H-pt-pb)/(mx-mn);
  const col=k==='crypto'?'#F7931A':'var(--pri)';const line=data.map((d,i)=>X(i).toFixed(1)+','+Y(d.v).toFixed(1)).join(' ');
  let g='';for(let j=0;j<=3;j++){const v=mn+(mx-mn)*j/3,y=Y(v);g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".1"/><text x="${pl+2}" y="${y-6}" font-size="11" fill="currentColor" opacity=".7" paint-order="stroke" stroke="var(--card)" stroke-width="3">${esc(vnd(v))}</text>`}
  let lx=-99;for(let j=0;j<5;j++){const i=Math.round(j*(data.length-1)/4),x=X(i);if(x-lx<56)continue;lx=x;g+=`<text x="${x}" y="${H-6}" font-size="11" fill="currentColor" opacity=".6" text-anchor="${j===0?'start':j===4?'end':'middle'}">${esc(dParse(data[i].day).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'}))}</text>`}
  let mk='';const ev=k==='stock'?S.trades.filter(t=>t.channel==='stock'&&(t.side==='withdraw'||t.side==='deposit')&&dParse(t.day).getTime()>=t0&&dParse(t.day).getTime()<=t1):[];
  for(const t of ev){const x=Xd(t.day);mk+=`<g><line x1="${x}" x2="${x}" y1="${pt}" y2="${H-pb}" stroke="${t.side==='withdraw'?'var(--down)':'var(--up)'}" stroke-dasharray="2 3" opacity=".6"/><circle cx="${x}" cy="${H-pb}" r="4" fill="${t.side==='withdraw'?'var(--down)':'var(--up)'}"><title>${t.side==='withdraw'?'Rút':'Nạp'} ${vnd(+t.total)} · ${dFmt(t.day)}</title></circle></g>`}
  let hl='';if(two){const hp=data.map((d,i)=>d.h==null?null:[X(i),Y(d.h)]);let seg=[];const flush=()=>{if(seg.length>1)hl+=`<polyline points="${seg.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linejoin="round"/>`;else if(seg.length===1)hl+=`<circle cx="${seg[0][0]}" cy="${seg[0][1]}" r="4" fill="#3B82F6" stroke="var(--card)" stroke-width="2"/>`;seg=[]};hp.forEach(p=>{if(p)seg.push(p);else flush()});flush()}
  svg.innerHTML=g+`<polygon points="${X(0)},${H-pb} ${line} ${X(data.length-1)},${H-pb}" fill="${col}" opacity=".12"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>${hl}${mk}<line class="cx" y1="${pt}" y2="${H-pb}" stroke="var(--fg)" stroke-dasharray="3 3" opacity="0"/><circle class="cd" r="5" fill="${col}" stroke="var(--card)" stroke-width="2" opacity="0"/><rect class="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;
  const tipEl=svg.parentElement.querySelector('.ctip');let idx=null;
  const show=i=>{idx=i;const d=data[i],p=data[i-1];const cx=svg.querySelector('.cx'),cd=svg.querySelector('.cd');cx.setAttribute('x1',X(i));cx.setAttribute('x2',X(i));cx.setAttribute('opacity','.4');cd.setAttribute('cx',X(i));cd.setAttribute('cy',Y(d.v));cd.setAttribute('opacity','1');
    const evs=ev.filter(t=>p&&t.day>p.day&&t.day<=d.day);
    tipEl.innerHTML=`<div class="tt">${esc(dParse(d.day).toLocaleDateString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'}))}</div><div class="tr"><i style="background:${col}"></i><span>${k==='stock'?'Giá trị tài khoản':'Giá trị crypto'}</span><b class="num">${esc(vnd(d.v))}</b></div>${k==='crypto'?`<div class="tr sub"><i></i><span>Quy đổi USD</span><b class="num">${esc(usd(d.v/(d.fx||fx())))}</b></div>`:''}${two?`<div class="tr"><i style="background:#3B82F6"></i><span>Giá trị cổ phiếu</span><b class="num">${d.h==null?'<span class="mute">chưa ghi nhận</span>':esc(vnd(d.h))}</b></div>${d.h!=null?`<div class="tr sub"><i></i><span>Tiền sẵn</span><b class="num">${esc(vnd(d.v-d.h))}</b></div>`:''}`:''}${p?`<div class="tr sub"><i></i><span>So với lần chốt trước</span><b class="num ${cls(d.v-p.v)}">${esc(sgn(d.v-p.v))}</b></div>`:''}${evs.map(t=>`<div class="tr sub"><i></i><span>${t.side==='withdraw'?'Trong đó rút ra':'Trong đó nạp vào'}</span><b class="num ${t.side==='withdraw'?'down':'up'}">${t.side==='withdraw'?'−':'+'}${esc(vnd(+t.total))}</b></div>`).join('')}`;
    tipEl.hidden=false;const box=svg.getBoundingClientRect(),host=tipEl.parentElement.getBoundingClientRect();const px=box.left-host.left+X(i)*(box.width/W),py=box.top-host.top+Y(d.v)*(box.height/H);
    const tw=tipEl.offsetWidth,th=tipEl.offsetHeight;let left=px+14;if(left+tw>host.width-8)left=px-tw-14;left=Math.max(8,left);const top=Math.max(8,Math.min(py-th/2,host.height-th-8));tipEl.style.transform=`translate(${left}px,${top}px)`};
  const hide=()=>{tipEl.hidden=true;svg.querySelector('.cx')?.setAttribute('opacity','0');svg.querySelector('.cd')?.setAttribute('opacity','0')};
  const mv=e=>{const b=svg.getBoundingClientRect();const x=((e.touches?e.touches[0].clientX:e.clientX)-b.left)*(W/b.width);let i=0,best=1e9;for(let j=0;j<data.length;j++){const dx=Math.abs(X(j)-x);if(dx<best){best=dx;i=j}}show(i)};
  const hit=svg.querySelector('.hit');hit.addEventListener('mousemove',mv);hit.addEventListener('mouseleave',hide);hit.addEventListener('touchstart',mv,{passive:true});hit.addEventListener('touchmove',mv,{passive:true});
  svg.onkeydown=e=>{if(e.key==='Escape')return hide();if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();let i=idx??data.length-1;i=Math.max(0,Math.min(data.length-1,i+(e.key==='ArrowLeft'?-1:1)));show(i)};svg.onblur=hide;
}
let chartIdx=null;
function drawChart(){
  const svg=$('#chart');const W=svg.clientWidth||600,H=svg.clientHeight||300;
  const data=snapsInRange();
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  if(data.length<2){svg.innerHTML=`<text x="0" y="${H/2}" fill="currentColor" opacity=".6" font-size="15">Lịch sử sẽ hiện ở đây sau vài ngày ghi nhận.</text>`;return}
  const pl=4,pr=4,pt=22,pb=26;
  const vals=data.map(d=>d.total),liq=data.map(d=>d.liquid??(d.crypto+d.stock+d.bank));
  let mn=Math.min(...vals,...liq),mx=Math.max(...vals,...liq);
  if(mn===mx){mn-=1;mx+=1}const pad=(mx-mn)*0.08;mn=Math.max(0,mn-pad);mx+=pad;
  const t0=dParse(data[0].day).getTime(),t1=dParse(data[data.length-1].day).getTime()||t0+1;
  const X=i=>pl+(dParse(data[i].day).getTime()-t0)/Math.max(1,t1-t0)*(W-pl-pr),Y=v=>pt+(mx-v)*(H-pt-pb)/(mx-mn);
  const line=arr=>arr.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ');
  const up=vals[vals.length-1]>=vals[0];
  let g='';
  for(let k=0;k<=3;k++){const v=mn+(mx-mn)*k/3,y=Y(v);
    g+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="${pl+2}" y="${y-6}" font-size="11" fill="currentColor" opacity=".7" paint-order="stroke" stroke="var(--card)" stroke-width="3">${esc(short(v))}</text>`}
  const ticks=6;let lastX=-99;
  for(let k=0;k<ticks;k++){const i=Math.round(k*(data.length-1)/(ticks-1));const x=X(i);if(x-lastX<56)continue;lastX=x;
    g+=`<text x="${x}" y="${H-6}" font-size="12" fill="currentColor" opacity=".6" text-anchor="${k===0?'start':k===ticks-1?'end':'middle'}">${esc(dParse(data[i].day).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'}))}</text>`}
  const col=up?'var(--up)':'var(--down)';
  const lx=X(data.length-1);
  svg.innerHTML=g+`<polygon points="${X(0)},${H-pb} ${line(vals)} ${lx},${H-pb}" fill="${col}" opacity=".10"/>`+
    `<polyline points="${line(vals)}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round"/>`+
    `<polyline points="${line(liq)}" fill="none" stroke="var(--fg)" stroke-width="1.6" stroke-dasharray="5 4" opacity=".55"/>`+
    `<line id="cx" y1="${pt}" y2="${H-pb}" stroke="var(--fg)" stroke-dasharray="3 3" opacity="0"/>`+
    `<circle id="cd" r="5" fill="${col}" stroke="var(--card)" stroke-width="2" opacity="0"/><circle id="cl" r="4" fill="var(--fg)" stroke="var(--card)" stroke-width="2" opacity="0"/>`+
    `<rect x="0" y="0" width="${W}" height="${H}" fill="transparent" id="hit"/>`;
  $('#chartLegend').innerHTML=`<span><i style="background:${col}"></i>Tổng tài sản thực</span><span><i class="dash"></i>Dòng tiền chủ động</span>`;
  const hit=svg.querySelector('#hit'),tipEl=$('#ctip');
  const show=i=>{chartIdx=i;
    const d=data[i];const cx=svg.querySelector('#cx');cx.setAttribute('x1',X(i));cx.setAttribute('x2',X(i));cx.setAttribute('opacity','.4');
    const c=svg.querySelector('#cd');c.setAttribute('cx',X(i));c.setAttribute('cy',Y(d.total));c.setAttribute('opacity','1');
    const c2=svg.querySelector('#cl');c2.setAttribute('cx',X(i));c2.setAttribute('cy',Y(liq[i]));c2.setAttribute('opacity','1');
    const p=data[i-1];const ch=p?d.total-p.total:null;
    tipEl.innerHTML=`<div class="tt">${esc(dParse(d.day).toLocaleDateString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'}))}</div>
      <div class="tr"><i style="background:${col}"></i><span>Tổng tài sản thực</span><b class="num">${esc(vnd(d.total))}</b></div>
      <div class="tr"><i class="dash"></i><span>Dòng tiền chủ động</span><b class="num">${esc(vnd(liq[i]))}</b></div>
      ${ch!=null?`<div class="tr sub"><i></i><span>So với lần chốt trước</span><b class="num ${cls(ch)}">${esc(sgn(ch))}</b></div>`:''}`;
    tipEl.hidden=false;
    const box=svg.getBoundingClientRect(),host=tipEl.parentElement.getBoundingClientRect();
    const sx=box.width/W,px=box.left-host.left+X(i)*sx,py=box.top-host.top+Math.min(Y(d.total),Y(liq[i]))*(box.height/H);
    const tw=tipEl.offsetWidth,th=tipEl.offsetHeight;
    let left=px+14;if(left+tw>host.width-8)left=px-tw-14;left=Math.max(8,left);
    let top=Math.max(8,Math.min(py-th/2,host.height-th-8));
    tipEl.style.transform=`translate(${left}px,${top}px)`;
    $('#tip').textContent=dFmt(d.day)+': tổng tài sản thực '+vnd(d.total)+', dòng tiền chủ động '+vnd(liq[i])};
  const hide=()=>{tipEl.hidden=true;['#cx','#cd','#cl'].forEach(s=>svg.querySelector(s)?.setAttribute('opacity','0'))};
  const mv=ev=>{const b=svg.getBoundingClientRect();const x=((ev.touches?ev.touches[0].clientX:ev.clientX)-b.left)*(W/b.width);
    let i=0,best=1e9;for(let j=0;j<data.length;j++){const dx=Math.abs(X(j)-x);if(dx<best){best=dx;i=j}}show(i)};
  svg.onkeydown=e=>{if(e.key==='Escape'){hide();return}if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();
    let i=chartIdx==null||chartIdx>=data.length?data.length-1:chartIdx;
    i=e.key==='Home'?0:e.key==='End'?data.length-1:Math.max(0,Math.min(data.length-1,i+(e.key==='ArrowLeft'?-1:1)));show(i)};
  svg.onblur=hide;
  chartIdx=null;tipEl.hidden=true;
  hit.addEventListener('mousemove',mv);hit.addEventListener('mouseleave',hide);hit.addEventListener('touchstart',mv,{passive:true});hit.addEventListener('touchmove',mv,{passive:true});
}

function renderView(){
  const tl=tabList(),cur=k=>S.tab===k?'aria-current="page"':'';
  $('#tabs').innerHTML=navHTML(tl,cur,null);
  const main=['overview','cashflow','crypto','stock'];const inMore=!main.includes(S.tab);
  $('#bnav').innerHTML=main.map(k=>`<a href="#${k}" ${cur(k)}>${icon(k)}<span>${tl.find(t=>t[0]===k)[1]}</span></a>`).join('')+
    `<button type="button" id="btnMoreNav" ${inMore?'aria-current="page"':''} aria-haspopup="dialog">${icon('more')}<span>${inMore?esc(tl.find(t=>t[0]===S.tab)?.[1]||'Menu'):'Menu'}</span></button>`;
  $('#moreList').innerHTML=moreHTML(tl,cur);
  $('#hero').style.display=(S.tab==='overview'||S.tab==='history')?'':'none';
  if(S.tab==='overview'||S.tab==='history')drawChart();
  const v=$('#view');
  v.innerHTML=S.tab==='cashflow'?viewCashflow():S.tab==='overview'?viewOverview():S.tab==='history'?viewHistory():S.tab==='yearly'?viewYearly():S.tab==='trades'?viewTrades():S.tab==='gold'?viewGold():S.tab==='goals'?viewGoals():S.tab==='savings'?viewSavings():viewType(S.tab);
  if(S.animTab!==S.tab){S.animTab=S.tab;let n=0;v.querySelectorAll('.vhead,.kpis>div,.cards>button,.tbl,.plan,.logs,.empty,h3.sec').forEach(el=>{el.classList.add('rise');el.style.setProperty('--i',Math.min(n++,12))})}
  if(S.tab==='crypto'||S.tab==='stock')drawSeries(S.tab);
  if(S.tab==='cashflow'){drawCfBars();drawCfYear()}
  if(S.tab==='yearly')drawYearly();
  v.querySelectorAll('[data-pk]').forEach(el=>{const k=el.dataset.pk,val=el.textContent;
    if(S.prev[k]!=null&&S.prev[k]!==val)el.classList.add('flash');S.prev[k]=val});
}
const kpi=(l,v,sub='',c='')=>`<div><span class="kh"><span class="ic">${icon(kicon(l))}</span><span class="lbl">${l}</span></span><b class="num ${c}">${v}</b>${sub?`<span class="lbl">${sub}</span>`:''}</div>`;
function flows(ch){const y=String(new Date().getFullYear());const l=S.trades.filter(t=>(!ch||t.channel===ch)&&String(t.day).startsWith(y));
  const out=l.filter(t=>t.side==='withdraw').reduce((s,t)=>s+(+t.total||0),0),inn=l.filter(t=>t.side==='deposit').reduce((s,t)=>s+(+t.total||0),0);return {out,inn,net:out-inn}}
function realized(ch){const y=String(new Date().getFullYear());return S.trades.filter(t=>(!ch||t.channel===ch)&&t.side==='sell'&&String(t.day).startsWith(y)).reduce((s,t)=>s+(+t.pnl||0),0)}

function viewOverview(){
  const t=totals();
  const pl=live().filter(a=>a.type==='crypto'||(a.type==='stock'&&!isCash(a)));
  const cost=pl.reduce((s,a)=>s+costOf(a),0),val=pl.reduce((s,a)=>s+valueOf(a),0);
  const cards=ORDER.filter(k=>k!=='debt'||t.debt).map(k=>{
    const l=live().filter(a=>a.type===k);let sub;
    if(k==='crypto'||k==='stock'){const h=l.filter(a=>!isCash(a));const c=h.reduce((s,a)=>s+costOf(a),0),vv=h.reduce((s,a)=>s+valueOf(a),0);
      sub=h.length+' '+TYPES[k].one+(c?` · <span class="${cls(vv-c)}">${esc(sgn(vv-c))} (${esc(pct((vv-c)/c*100))})</span>`:'')}
    else if(STATUS[k])sub=l.filter(a=>a.status!=='Đã trả').length+' '+(k==='loan'?'người đang vay':k==='receivable'?'người chưa trả':'khoản');
    else if(k==='savings')sub='Chỉ theo dõi · không tính vào tài sản';
    else sub=l.filter(a=>+a.amount).length+' tài khoản có tiền';
    return `<button type="button" data-go="${k}"><span class="ct"><span class="ic">${icon(k)}</span>${TYPES[k].label}</span><b class="num">${k==='debt'&&t[k]?'−':''}${esc(vnd(t[k]))}</b><span class="lbl">${sub}</span></button>`}).join('')+
    (S.gold.length?(()=>{const g=goldSum(goldLive().filter(l=>l.purpose==='invest')),r=goldSum(goldLive().filter(l=>l.purpose==='reserved'));
      return `<button type="button" data-go="gold"><span class="ct"><span class="ic">${icon('gold')}</span>Vàng đầu tư</span><b class="num">${esc(vnd(g.v))}</b><span class="lbl">${g.q?esc(chi(g.q))+(g.c?` · <span class="${cls(g.pl)}">${esc(sgn(g.pl))}</span>`:''):'Chưa có'}${r.q?' · để dành '+esc(chi(r.q))+' (không tính)':''}</span></button>`})():'');
  return `<div class="vhead"><h2>Tổng quan</h2><button class="btn dark" type="button" data-cf="expense">${icon('cashflow')}Ghi thu/chi</button><button class="btn" type="button" data-trade="">${icon('trades')}Ghi giao dịch</button><button class="btn" type="button" data-add="">${icon('plus')}Thêm khoản</button></div>
  <div class="kpis">
    ${kpi('Tổng tài sản thực',esc(vnd(t.net)))}
    ${kpi('Dòng tiền đang chủ động',esc(vnd(t.liquid)),t.net?esc(nf.format(t.liquid/t.net*100))+'% tổng tài sản':'')}
    ${kpi('Lãi/lỗ đang giữ',esc(sgn(val-cost)),cost?esc(pct((val-cost)/cost*100)):'',cls(val-cost))}
    ${kpi('Lãi/lỗ đã chốt '+new Date().getFullYear(),esc(sgn(realized())),'',cls(realized()))}
  </div>
  <div class="cards ${t.debt||S.gold.length?'n4':''}">${cards}</div>${goalsMini()}`;
}

function rowBtn(a){return `<td class="act"><button class="btn sm" type="button" data-edit="${a.id}">Sửa</button></td>`}
function viewType(k){
  const list=S.assets.filter(a=>a.type===k&&!a.archived);
  const t=list.reduce((s,a)=>s+valueOf(a),0);
  let kp=kpi(k==='receivable'?'Tổng người khác đang nợ':k==='loan'?'Tổng đang cho vay':k==='debt'?'Tổng bạn đang nợ':'Tổng giá trị',esc(vnd(t)),k==='crypto'?esc(usd(t/fx())):'');
  let head,rows;
  if(k==='crypto'||k==='stock'){
    const isC=k==='crypto';
    const h=list.filter(a=>!isCash(a)),cash=list.filter(isCash);
    const c=h.reduce((s,a)=>s+costOf(a),0),v=h.reduce((s,a)=>s+valueOf(a),0);
    kp+=kpi(isC?'Giá trị coin':'Giá trị cổ phiếu',esc(vnd(v)),isC?esc(usd(v/fx())):'')+kpi('Lãi/lỗ đang giữ',esc(sgn(v-c)),(isC?esc(sgnU((v-c)/fx()))+' · ':'')+(c?esc(pct((v-c)/c*100)):''),cls(v-c));
    kp+=isC?kpi('Tỷ giá USDT',esc(nf.format(fx())),S.set.usdVnd?'đặt tay trong Cài đặt':'theo thị trường'):kpi('Tiền sẵn',esc(vnd(cash.reduce((s,a)=>s+valueOf(a),0))));
    kp+=isC?kpi('Đã chốt '+new Date().getFullYear(),esc(sgn(realized(k)*fx())),esc(sgnU(realized(k))),cls(realized(k))):kpi('Đã chốt '+new Date().getFullYear(),esc(sgn(realized(k))),'',cls(realized(k)));
    if(!isC){const f=flows('stock');kp+=kpi('Rút ròng '+new Date().getFullYear(),esc(vnd(f.net)),'Rút '+esc(vnd(f.out))+' · Nạp '+esc(vnd(f.inn)),f.net>0?'down':'')}
    head=['Mã','Khối lượng','Giá hiện tại','Hôm nay','Giá vốn TB','Giá trị','Lãi/lỗ',''];
    rows=h.map(a=>{const p=priceOf(a),ch=chgOf(a),v=valueOf(a),c=costOf(a);
      const pS=p==null?'<span class="mute">chưa có giá</span>':isC?esc(usd(p))+`<span class="sub">${esc(vnd(p*fx()))}</span>`:esc(nf.format(p));
      return `<tr><td><b>${esc((a.symbol||'').toUpperCase())}</b><span class="sub">${esc(a.name&&a.name!==a.symbol?a.name:'')}${a.manual_price?' · giá nhập tay':''}</span></td>
      <td class="num">${esc(nf8.format(+a.quantity||0))}</td>
      <td class="num" data-pk="p${a.id}">${pS}</td>
      <td class="num ${cls(ch)}">${esc(pct(ch))}</td>
      <td class="num">${isC?esc(usd(+a.avg_cost))+`<span class="sub">${esc(vnd((+a.avg_cost||0)*fx()))}</span>`:esc(nf.format(+a.avg_cost||0))}</td>
      <td class="num" data-pk="v${a.id}">${esc(vnd(v))}${isC?`<span class="sub">${esc(usd(v/fx()))}</span>`:''}</td>
      <td class="num ${cls(v-c)}">${esc(sgn(v-c))}<span class="sub">${isC?esc(sgnU((v-c)/fx()))+' · ':''}${c?esc(pct((v-c)/c*100)):''}</span></td>${rowBtn(a)}</tr>`});
    rows.push(...cash.map(a=>`<tr class="cashrow"><td><span class="bname"><span class="blogo cash">${icon('cash')}</span><span><b>${esc(a.name||'Tiền sẵn')}</b><span class="sub">Hay rút ra / nạp vào</span></span></span></td><td></td><td></td><td></td><td></td><td class="num"><b>${esc(vnd(valueOf(a)))}</b></td><td></td><td class="act"><button class="btn sm danger" type="button" data-cash="withdraw">− Rút</button> <button class="btn sm quick" type="button" data-cash="deposit">+ Nạp</button> <button class="btn sm" type="button" data-edit="${a.id}">Sửa</button></td></tr>`));
  }else if(k==='bank'){
    kp+=kpi('Tài khoản có tiền',String(list.filter(a=>+a.amount).length)+' / '+list.length);
    head=['Tài khoản','Công năng','Số tiền',''];
    rows=list.map(a=>`<tr class="${+a.amount?'':'paid'}"><td><span class="bname">${bankBadge(a)}<b>${esc(a.name)}</b></span></td><td style="text-align:left">${esc(a.note||'')}${+a.quick_amount&&a.last_contrib?`<span class="sub">Cộng nhanh gần nhất: ${esc(dFmt(a.last_contrib))}</span>`:''}</td><td class="num">${esc(a.currency==='USD'?usd(+a.amount)+' · '+vnd(valueOf(a)):vnd(+a.amount))}</td><td class="act">${+a.quick_amount?`<button class="btn sm quick" type="button" data-quick="${a.id}" title="${esc(a.quick_label||'Cộng nhanh')}">+${esc(vnd(+a.quick_amount))}</button> `:''}<button class="btn sm" type="button" data-edit="${a.id}">Sửa</button></td></tr>`);
  }else{
    const open=list.filter(a=>a.status!=='Đã trả'),paid=list.filter(a=>a.status==='Đã trả');
    const yr=open.reduce((s,a)=>s+(+a.amount||0)*(+a.interest_rate||0)/100,0);
    kp+=kpi(k==='debt'?'Đang nợ':'Chưa trả',open.length+' '+(k==='debt'?'khoản':'người'),paid.length?paid.length+' đã trả xong':'');
    if(yr)kp+=kpi(k==='debt'?'Lãi phải trả/tháng (ước)':'Lãi nhận/tháng (ước)',esc(vnd(yr/12)));
    head=[k==='debt'?'Chủ nợ':'Tên','Trạng thái','Số tiền','Lãi suất','Từ ngày','Hẹn trả',''];
    rows=[...open,...paid].map(a=>{
      const due=a.due_date?dParse(a.due_date):null;const days=due?Math.ceil((due-new Date())/864e5):null;
      const dueS=due?esc(dFmt(a.due_date))+(a.status!=='Đã trả'?`<span class="sub ${days<=14?'down':''}">${days<0?'quá hạn '+(-days)+' ngày':'còn '+days+' ngày'}</span>`:''):'—';
      return `<tr class="${a.status==='Đã trả'?'paid':''}"><td><b>${esc(a.name)}</b><span class="sub">${esc(a.note||'')}</span></td><td><span class="badge ${a.status==='Đã trả'?'ok':(due&&days<0)?'bad':'warn'}">${esc(a.status||'')}</span></td><td class="num">${esc(vnd(+a.amount))}</td><td class="num">${a.interest_rate?esc(nf2.format(a.interest_rate))+'%/năm':'—'}</td><td class="num">${esc(dFmt(a.start_date))||'—'}</td><td class="num">${dueS}</td>${rowBtn(a)}</tr>`});
  }
  const sub=TYPES[k].sub?`<p class="mute" style="margin:-6px 0 16px;font-size:14px">${TYPES[k].sub}.</p>`:'';
  const extra=(k==='stock'?`<button class="btn" type="button" data-cash="withdraw">${icon('cash')}Nạp/Rút tiền</button>`:'')+((k==='crypto'||k==='stock')?`<button class="btn" type="button" data-trade="${k}">${icon('trades')}Ghi giao dịch</button>`:'');
  const tail=k==='stock'?stockFlowHTML():'';
  const charts=(k==='crypto'||k==='stock')?tabChartsHTML(k,list):'';
  return `<div class="vhead"><h2>${TYPES[k].label}</h2>${extra}<button class="btn dark" type="button" data-add="${k}">${icon('plus')}Thêm ${TYPES[k].one}</button></div>${sub}
  <div class="kpis">${kp}</div>${charts}
  ${rows.length?`<div class="scroll tbl"><table class="stack"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`:`<p class="empty">Chưa có ${TYPES[k].one} nào.</p>`}${tail}`;
}
function stockFlowHTML(){
  const y=new Date().getFullYear(),f=flows('stock'),rz=realized('stock');
  const h=live().filter(a=>a.type==='stock'&&!isCash(a));const un=h.reduce((s,a)=>s+valueOf(a)-costOf(a),0);
  const rows=[['Tiền đã rút ra',-f.out,'Tiền bạn rút ra dùng, không phải lỗ'],['Tiền đã nạp vào',f.inn,''],['Lãi/lỗ đã chốt (bán)',rz,''],['Lãi/lỗ đang giữ (chưa bán)',un,'Thay đổi theo giá thị trường']];
  const list=S.trades.filter(t=>t.channel==='stock'&&(t.side==='withdraw'||t.side==='deposit')).slice(0,8);
  return `<h3 class="sec">Vì sao tài khoản chứng khoán tăng/giảm · ${y}</h3>
  <div class="tbl flow">${rows.map(([l,v,n])=>`<div class="frow"><span>${l}${n?`<small>${n}</small>`:''}</span><b class="num ${cls(v)}">${esc(sgn(v))}</b></div>`).join('')}
  <div class="frow tot"><span>Tổng thay đổi do bạn rút/nạp</span><b class="num ${cls(-f.net)}">${esc(sgn(-f.net))}</b></div>
  <div class="frow tot"><span>Tổng thay đổi do giao dịch (lãi/lỗ)</span><b class="num ${cls(rz+un)}">${esc(sgn(rz+un))}</b></div></div>
  ${list.length?`<h3 class="sec">Lần nạp/rút gần đây</h3><ul class="logs">${list.map(t=>`<li><time class="mute num">${esc(dFmt(t.day))}</time><span>${t.side==='withdraw'?'Rút ra':'Nạp vào'}${t.note?' · '+esc(t.note):''}</span><span class="num ${t.side==='withdraw'?'down':'up'}">${t.side==='withdraw'?'−':'+'}${esc(vnd(+t.total))}</span></li>`).join('')}</ul>`:`<p class="hint" style="margin-top:10px">Mỗi lần rút tiền sẵn ra, bấm “Nạp/Rút tiền” để ghi lại. App sẽ tách tiền bạn rút với tiền lỗ do giao dịch.</p>`}`}

/* bank badge */
const BANKS=[[/vietcombank|\bvcb\b/i,'VCB','#00703C'],[/techcombank|\btcb\b/i,'TCB','#E31837'],[/tp ?bank|\btpb\b/i,'TPB','#5D2E8C'],[/\bacb\b/i,'ACB','#1E4F9C'],[/bidv/i,'BIDV','#00676B'],[/vietinbank|\bctg\b/i,'VTB','#0A4F94'],[/agribank/i,'AGR','#A6192E'],[/vpbank/i,'VPB','#00A651'],[/\bmb\b|mbbank|quân đội/i,'MB','#1A3E8E'],[/sacombank|\bstb\b/i,'STB','#0D5CAB'],[/hdbank/i,'HDB','#E2231A'],[/\bvib\b/i,'VIB','#0066B3'],[/\bshb\b/i,'SHB','#F37021'],[/\bmsb\b/i,'MSB','#E05A1A'],[/\bocb\b/i,'OCB','#00843D'],[/momo/i,'MoMo','#A50064'],[/zalo ?pay/i,'ZLP','#0068FF']];
const LOGO={};
function logoState(u){
  if(LOGO[u])return LOGO[u];LOGO[u]='loading';
  const im=new Image();im.referrerPolicy='no-referrer';
  im.onload=()=>{LOGO[u]=im.naturalWidth?'ok':'err';if(S.tab==='bank')renderView()};
  im.onerror=()=>{LOGO[u]='err'};im.src=u;return 'loading'}
function bankBadge(a){
  const u=String(a.logo_url||'');
  if(/^https:\/\//i.test(u)){const st=logoState(u);if(st==='ok')return `<span class="blogo img"><img src="${esc(u)}" alt="" decoding="sync" referrerpolicy="no-referrer"></span>`}
  if(/tiền mặt|cash/i.test(a.name))return `<span class="blogo cash">${icon('cash')}</span>`;
  const m=BANKS.find(([re])=>re.test(a.name||''));
  const code=m?m[1]:String(a.name||'?').replace(/[^A-Za-zÀ-ỹ0-9 ]/g,'').split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase();
  return `<span class="blogo" style="background:${m?m[2]:'var(--slate)'}">${esc(code)}</span>`}

/* quick add (VD: nhận lãi hằng tháng) */
let toastT=0;
function toast(html,kind='ok'){const el=$('#toast');el.className='toast '+kind;el.innerHTML=`<span class="tic">${icon(kind==='err'?'alert':'check')}</span>`+html;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,kind==='err'?9000:4000)}
const ok=t=>toast('<span>'+esc(t)+'</span>'),fail=t=>toast('<span>'+esc(t)+'</span>','err');
async function quickAdd(id){
  const a=S.assets.find(x=>x.id===id);if(!a||!(+a.quick_amount))return;
  if(today()>=cfStart()){
    const amt=+a.quick_amount;const t={day:today(),kind:'income',amount:amt,category:/lãi/i.test(a.quick_label||'')?'Lãi cho vay':'Khác',account_id:a.id,to_account_id:null,scope:'personal',note:a.quick_label||null};
    try{const saved=await CFDB.save(t,null);S.cashflows.push(saved);a.last_contrib=today();Object.assign(a,await DB.saveAsset(a));
      await DB.addLog({asset_id:a.id,action:'create',title:'Thu · '+(a.quick_label||t.category)+' · '+a.name,delta:amt});lsSave();render();
      toast(`<span>Đã ghi thu <b>${esc(vnd(amt))}</b> vào ${esc(a.name)}</span><button class="btn sm" type="button" data-undocf="${saved.id}">Hoàn tác</button>`)}
    catch(e){fail('Không lưu được: '+(e.message||e))}
    return}
  const prev={amount:+a.amount||0,last:a.last_contrib||null};const amt=+a.quick_amount;
  a.amount=prev.amount+amt;a.last_contrib=today();
  try{Object.assign(a,await DB.saveAsset(a));
    await DB.addLog({asset_id:a.id,action:'update',title:'Cộng nhanh · '+a.name+(a.quick_label?' · '+a.quick_label:''),delta:amt});
    lsSave();render();
    toast(`<span>Đã cộng <b>${esc(vnd(amt))}</b> vào ${esc(a.name)}</span><button class="btn sm" type="button" data-undo="${a.id}" data-amt="${prev.amount}" data-last="${esc(prev.last||'')}">Hoàn tác</button>`);
  }catch(e){fail('Không lưu được: '+(e.message||e))}
}
async function undoQuick(b){
  const a=S.assets.find(x=>x.id===b.dataset.undo);if(!a)return;const diff=(+a.amount||0)-(+b.dataset.amt);
  a.amount=+b.dataset.amt;a.last_contrib=b.dataset.last||null;
  try{Object.assign(a,await DB.saveAsset(a));await DB.addLog({asset_id:a.id,action:'update',title:'Hoàn tác cộng nhanh · '+a.name,delta:-diff});lsSave();render();ok('Đã hoàn tác. '+a.name+' trở lại '+vnd(+a.amount)+'.')}
  catch(e){fail('Không hoàn tác được: '+(e.message||e))}
}

/* savings */
function planInfo(a){
  const start=a.start_date?dParse(a.start_date):new Date();const now=new Date();
  const term=+a.term_months||0,m=+a.monthly_amount||0,r=(+a.interest_rate||0)/100/12;
  const elapsed=Math.max(0,Math.min(term||999,monthsBetween(start,now)));
  const end=new Date(start);end.setMonth(end.getMonth()+term);
  let B=+a.amount||0;const left=Math.max(0,term-elapsed);
  let deposits=0;for(let i=0;i<left;i++){B=B*(1+r)+(i<left-1?m:0);deposits+=(i<left-1?m:0)}
  const principal=(+a.initial_amount||0)+m*Math.max(0,term-1);
  const ym=today().slice(0,7);const done=a.last_contrib&&String(a.last_contrib).slice(0,7)===ym;
  return {elapsed,term,end,proj:B,principal,done,left}
}
function viewSavings(){
  const list=S.assets.filter(a=>a.type==='savings'&&!a.archived);
  const plans=list.map(a=>{const p=planInfo(a);
    return `<div class="plan"><div>
      <span class="lbl">${esc(a.name)}${a.counterparty?' · '+esc(a.counterparty):''}</span>
      <div class="big num">${esc(vnd(+a.amount))}</div>
      <div class="prog"><i style="width:${p.term?Math.min(100,p.elapsed/p.term*100).toFixed(1):0}%"></i></div>
      <span class="lbl">Tháng ${p.elapsed}/${p.term||'—'} · đáo hạn ${esc(p.end.toLocaleDateString('vi-VN'))}</span>
      <div class="row" style="margin-top:16px">
        <button class="btn dark" type="button" data-contrib="${a.id}" ${p.done?'disabled':''}>${p.done?'Đã ghi nhận góp tháng này':'Ghi nhận góp tháng '+(new Date().getMonth()+1)+' (+'+esc(short(+a.monthly_amount))+')'}</button>
        <button class="btn" type="button" data-edit="${a.id}">Sửa</button></div>
      ${!p.done&&new Date().getDate()>=(a.start_date?dParse(a.start_date).getDate():1)?`<p class="hint down">Đã tới ngày góp tháng này nhưng chưa ghi nhận.</p>`:''}
    </div><div class="facts">
      ${[['Gửi ban đầu',vnd(+a.initial_amount)],['Góp định kỳ',vnd(+a.monthly_amount)+'/tháng'],['Lãi suất',(a.interest_rate?nf2.format(a.interest_rate)+'%/năm':'—')],['Kỳ hạn',(a.term_months||'—')+' tháng'],['Ngày mở',dFmt(a.start_date)||'—'],['Góp lần gần nhất',dFmt(a.last_contrib)||'—'],['Tổng gốc khi đáo hạn',vnd(p.principal)],['Ước tính nhận khi đáo hạn',vnd(p.proj)]].map(([l,v])=>`<div><span class="lbl">${l}</span><b class="num">${esc(v)}</b></div>`).join('')}
      <p class="hint" style="grid-column:1/-1;margin:0">Ước tính lãi nhập gốc hằng tháng; số thực tế theo cách tính của ngân hàng. Quỹ chỉ để theo dõi, không tính vào tổng tài sản thực và các lần chốt sổ.</p>
    </div></div>`}).join('');
  return `<div class="vhead"><h2>Tiết kiệm cho con</h2><button class="btn dark" type="button" data-add="savings">${icon('plus')}Thêm quỹ</button></div>
  ${plans||'<p class="empty">Chưa có quỹ tiết kiệm nào.</p>'}`;
}
async function contrib(id){
  const a=S.assets.find(x=>x.id===id);if(!a)return;
  const before=valueOf(a);a.amount=(+a.amount||0)+(+a.monthly_amount||0);a.last_contrib=today();
  try{const s=await DB.saveAsset(a);Object.assign(a,s);
    await DB.addLog({asset_id:a.id,action:'update',title:'Góp quỹ · '+a.name,delta:Math.round(valueOf(a)-before)});lsSave();render();ok('Đã ghi nhận góp '+vnd(+a.monthly_amount)+' vào '+a.name+'.')}
  catch(e){fail('Không lưu được: '+(e.message||e))}
}

/* trades */
function viewTrades(){
  const y=new Date().getFullYear();
  const rows=S.trades.map(t=>{const isC=t.channel==='crypto';const f=v=>isC?usd(v):nf.format(v);
    if(t.side==='withdraw'||t.side==='deposit')return `<tr><td class="num">${esc(dFmt(t.day))}</td><td>${isC?'Crypto':'Chứng khoán'}</td><td><span class="badge ${t.side==='withdraw'?'warn':'ok'}">${t.side==='withdraw'?'Rút tiền':'Nạp tiền'}</span></td><td>${esc(t.note||'Tiền sẵn')}</td><td></td><td></td><td class="num ${t.side==='withdraw'?'down':'up'}">${t.side==='withdraw'?'−':'+'}${esc(vnd(+t.total))}</td><td></td><td class="act"><button class="btn sm" type="button" data-deltrade="${t.id}">Xoá</button></td></tr>`;
    return `<tr><td class="num">${esc(dFmt(t.day))}</td><td>${isC?'Crypto':'Chứng khoán'}</td><td><span class="badge ${t.side==='buy'?'ok':'bad'}">${t.side==='buy'?'Mua':'Bán'}</span></td><td><b>${esc(t.symbol)}</b></td><td class="num">${esc(nf8.format(+t.quantity))}</td><td class="num">${esc(f(+t.price))}</td><td class="num">${esc(isC?usd(+t.total):vnd(+t.total))}</td><td class="num ${cls(t.pnl)}">${t.side==='sell'&&t.pnl!=null?esc(isC?usd(+t.pnl):sgn(+t.pnl)):''}</td><td class="act"><button class="btn sm" type="button" data-deltrade="${t.id}">Xoá</button></td></tr>`}).join('');
  const buys=S.trades.filter(t=>t.side==='buy'&&String(t.day).startsWith(String(y))).length,sells=S.trades.filter(t=>t.side==='sell'&&String(t.day).startsWith(String(y))).length;
  return `<div class="vhead"><h2>Nhật ký giao dịch</h2><button class="btn dark" type="button" data-trade="">${icon('plus')}Ghi giao dịch</button></div>
  <p class="mute" style="margin:-6px 0 16px;font-size:14px">Ghi một lệnh mua/bán sẽ tự cập nhật khối lượng, giá vốn trung bình và tiền sẵn trong tài khoản. Xoá dòng nhật ký không hoàn lại danh mục.</p>
  <div class="kpis">${kpi('Lãi/lỗ đã chốt '+y+' · chứng khoán',esc(sgn(realized('stock'))),'',cls(realized('stock')))}${kpi('Lãi/lỗ đã chốt '+y+' · crypto',esc(usd(realized('crypto'))),'',cls(realized('crypto')))}${kpi('Số lệnh '+y,buys+' mua · '+sells+' bán')}${kpi('Rút ròng khỏi chứng khoán '+y,esc(vnd(flows('stock').net)),'Rút '+esc(vnd(flows('stock').out))+' · Nạp '+esc(vnd(flows('stock').inn)),flows('stock').net>0?'down':'')}</div>
  ${rows?`<div class="scroll tbl"><table class="stack"><thead><tr><th>Ngày</th><th>Kênh</th><th>Loại</th><th>Mã</th><th>Số lượng</th><th>Giá khớp</th><th>Tổng tiền</th><th>Lãi/lỗ</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<p class="empty">Chưa có giao dịch nào.</p>'}`;
}

function viewHistory(){
  const s=S.snaps.slice().reverse();
  const rows=s.slice(0,S.histAll?999:30).map((x,i)=>{const p=s[i+1];const ch=p?x.total-p.total:null;
    return `<tr><td class="num">${esc(dFmt(x.day))}${x.taken_at?`<span class="sub">lúc ${esc(new Date(x.taken_at).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}))}</span>`:''}</td><td class="num"><b>${esc(short(x.total))}</b></td><td class="num ${cls(ch)}">${ch==null?'—':esc(sgn(ch))}<span class="sub">${p&&p.total?esc(pct(ch/Math.abs(p.total)*100)):''}</span></td><td class="num">${esc(short(x.liquid??(x.crypto+x.stock+x.bank)))}</td><td class="num">${esc(short(x.crypto))}</td><td class="num">${esc(short(x.stock))}</td><td class="num">${esc(short(x.bank))}</td><td class="num">${esc(short(x.receivable))}</td><td class="num">${esc(short(x.loan))}</td></tr>`}).join('');
  const logs=S.logs.slice(0,60).map(l=>`<li><time class="mute num">${esc(new Date(l.created_at).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}))}</time><span>${esc({create:'Thêm',update:'Cập nhật',delete:'Xoá',trade:'Giao dịch'}[l.action]||l.action)} · ${esc(l.title)}</span><span class="num ${cls(l.delta)}">${l.delta?esc(sgn(l.delta)):''}</span></li>`).join('');
  const months={};for(const x of S.snaps){const m=x.day.slice(0,7);(months[m]=months[m]||[]).push(x)}
  const mk=Object.keys(months).sort().slice(-12);
  const mrows=mk.map((m,i)=>{const a=months[m],last=a[a.length-1];const prevM=i>0?months[mk[i-1]]:null;const base=prevM?prevM[prevM.length-1]:a[0];return {m,v:last.total-base.total,end:last.total}});
  const mmax=Math.max(1,...mrows.map(r=>Math.abs(r.v)));
  const mbars=mrows.map(r=>`<div class="mixrow"><span class="num">Tháng ${esc(+r.m.slice(5)+'/'+r.m.slice(0,4))}</span><span class="bar"><i class="${r.v<0?'neg':''}" style="width:${(Math.abs(r.v)/mmax*100).toFixed(1)}%;${r.v>=0?'background:var(--up)':''}"></i></span><span class="num ${cls(r.v)}">${esc(sgn(r.v))}</span></div>`).join('');
  return `<div class="vhead"><h2>Lịch sử</h2><button class="btn" type="button" id="btnSnap">Chốt sổ ngay</button></div>
  <p class="mute" style="margin:-6px 0 16px;font-size:14px">App chốt sổ mỗi ngày: khi bạn mở app và tự động lúc 15:15. Bấm “Chốt sổ ngay” để lưu số liệu hiện tại.</p>
  ${mrows.length?`<h3 class="sec">Tăng giảm theo tháng</h3><div style="max-width:760px">${mbars}</div>`:''}
  <h3 class="sec">Các lần chốt sổ</h3>
  ${rows?`<div class="scroll tbl"><table class="stack"><thead><tr><th>Ngày</th><th>Tổng tài sản thực</th><th>Thay đổi</th><th>Chủ động</th><th>Crypto</th><th>Chứng khoán</th><th>Ngân hàng</th><th>Tiền nợ</th><th>Cho vay</th></tr></thead><tbody>${rows}</tbody></table></div>${s.length>30&&!S.histAll?'<p><button class="btn sm" type="button" id="btnMore">Xem thêm '+(s.length-30)+' lần chốt</button></p>':''}`:'<p class="empty">Chưa có lần chốt sổ nào.</p>'}
  <h3 class="sec">Nhật ký thay đổi</h3>
  ${logs?`<ul class="logs">${logs}</ul>`:'<p class="empty">Chưa có thay đổi nào trong app.</p>'}`;
}

/* ---------- yearly assets ---------- */
const YK=['crypto','stock','bank','receivable','loan','debt'];
function yearData(y){
  const sn=S.snaps.slice().sort((a,b)=>a.day<b.day?-1:1);const cy=+today().slice(0,4);
  const live=y===cy?curSnap():null;
  const prev=sn.filter(x=>+x.day.slice(0,4)<y).pop();const inY=sn.filter(x=>+x.day.slice(0,4)===y);
  const start=prev||inY[0]||live;
  const months=Array.from({length:12},(_,i)=>{const m=y+'-'+String(i+1).padStart(2,'0');let e=inY.filter(x=>x.day.slice(0,7)===m).pop()||null;
    if(live&&m===today().slice(0,7))e=live;return {m,e}});
  const end=live||inY[inY.length-1]||start;
  return {start,end,months,live:!!live,startFromPrev:!!prev}}
const yv=(x,k)=>k==='debt'?-(+x[k]||0):(+x[k]||0);
function viewYearly(){
  const years=[...new Set(S.snaps.map(x=>+x.day.slice(0,4)))].concat(+today().slice(0,4)).sort();
  if(!S.yrYear)S.yrYear=years[years.length-1];const y=S.yrYear;
  const D=yearData(y);if(!D.start)return `<div class="vhead"><h2>Tổng hợp năm</h2></div><p class="empty">Chưa có dữ liệu chốt sổ cho năm ${y}.</p>`;
  const st=D.start,en=D.end,ch=en.total-st.total;
  let prevT=st.total;const mrows=D.months.map(o=>{if(!o.e)return {...o,d:null};const d=o.e.total-prevT;prevT=o.e.total;return {...o,d}});
  const filled=mrows.filter(r=>r.e&&r.d!=null);const best=filled.slice().sort((a,b)=>b.d-a.d)[0],worst=filled.slice().sort((a,b)=>a.d-b.d)[0];
  const stLbl=D.startFromPrev?'chốt '+dFmt(st.day):'lần chốt đầu tiên '+dFmt(st.day);
  const kp=kpi('Đầu năm',esc(vnd(st.total)),esc(stLbl))+kpi(D.live?'Hiện tại':'Cuối năm',esc(vnd(en.total)),D.live?'số liệu trực tiếp':esc('chốt '+dFmt(en.day)))+
    kpi('Thay đổi trong năm',esc(sgn(ch)),st.total?esc(pct(ch/Math.abs(st.total)*100)):'',cls(ch))+
    kpi('Tháng tăng mạnh nhất',best&&best.d>0?esc('Tháng '+(+best.m.slice(5))):'—',best&&best.d>0?esc(sgn(best.d))+(worst&&worst.d<0?' · giảm mạnh nhất: tháng '+(+worst.m.slice(5))+' '+esc(sgn(worst.d)):''):'',best&&best.d>0?'up':'');
  const keys=YK.filter(k=>k!=='debt'||st.debt||en.debt);
  const crow=keys.map(k=>{const a=yv(st,k),b=yv(en,k),d=b-a;return `<tr><td><span class="ydot" style="background:${PAL[k]}"></span>${esc(TYPES[k].label)}</td><td class="num">${esc(vnd(a))}</td><td class="num"><b>${esc(vnd(b))}</b></td><td class="num ${cls(d)}">${d?esc(sgn(d)):'—'}</td><td class="num ${cls(d)}">${a&&d?esc(pct(d/Math.abs(a)*100)):'—'}</td></tr>`}).join('');
  const mt=mrows.map(r=>r.e?`<tr><td><b>Tháng ${+r.m.slice(5)}</b><span class="sub">${r.e===en&&D.live?'hiện tại':esc(dFmt(r.e.day))}</span></td><td class="num"><b>${esc(vnd(r.e.total))}</b></td><td class="num ${cls(r.d)}">${r.e===st?'—':esc(sgn(r.d))}</td>${['crypto','stock','bank','receivable','loan'].map(k=>`<td class="num ycat">${esc(vnd(+r.e[k]||0))}</td>`).join('')}</tr>`:'').join('');
  const i=years.indexOf(y);
  return `<div class="vhead cfhead"><h2>Tổng hợp năm</h2>
    <div class="mnav"><button class="iconbtn" type="button" data-yr="-1" aria-label="Năm trước" ${i>0?'':'disabled'}>‹</button><b>Năm ${y}</b><button class="iconbtn" type="button" data-yr="1" aria-label="Năm sau" ${i<years.length-1?'':'disabled'}>›</button></div></div>
  <p class="mute" style="margin:-6px 0 16px;font-size:14px">Tính theo số liệu chốt sổ cuối mỗi tháng. Không gồm quỹ tiết kiệm cho con.</p>
  <div class="kpis">${kp}</div>
  <div class="card pc"><div class="dhead"><span class="ic">${icon('activity')}</span><span class="lbl">Tài sản cuối mỗi tháng · ${y}</span><span class="lg">${['crypto','stock','bank','receivable','loan'].map(k=>`<i style="background:${PAL[k]}"></i>${TYPES[k].label}`).join('')}</span></div><div class="cwrap"><svg class="schart" id="yrbars" role="img" aria-label="Biểu đồ cột chồng tài sản theo tháng"></svg><div class="ctip" hidden></div></div></div>
  <h3 class="sec">Theo hạng mục</h3>
  <div class="scroll tbl"><table class="stack"><thead><tr><th>Hạng mục</th><th>Đầu năm</th><th>${D.live?'Hiện tại':'Cuối năm'}</th><th>Thay đổi</th><th>%</th></tr></thead><tbody>${crow}
    <tr class="ytot"><td><b>Tổng tài sản thực</b></td><td class="num">${esc(vnd(st.total))}</td><td class="num"><b>${esc(vnd(en.total))}</b></td><td class="num ${cls(ch)}">${esc(sgn(ch))}</td><td class="num ${cls(ch)}">${st.total?esc(pct(ch/Math.abs(st.total)*100)):'—'}</td></tr></tbody></table></div>
  <h3 class="sec">Từng tháng</h3>
  ${mt?`<div class="scroll tbl"><table class="stack"><thead><tr><th>Tháng</th><th>Tổng tài sản</th><th>So tháng trước</th><th>Crypto</th><th>Chứng khoán</th><th>Ngân hàng</th><th>Tiền nợ</th><th>Cho vay</th></tr></thead><tbody>${mt}</tbody></table></div>`:'<p class="empty">Chưa có lần chốt sổ nào trong năm.</p>'}`;
}
function drawYearly(){
  const svg=$('#yrbars');if(!svg)return;const W=svg.clientWidth||600,H=svg.clientHeight||240;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const D=yearData(S.yrYear);if(!D.start)return;const ks=['crypto','stock','bank','receivable','loan'];
  const tot=e=>ks.reduce((s,k)=>s+Math.max(0,+e[k]||0),0);
  const mx=Math.max(1,...D.months.filter(o=>o.e).map(o=>tot(o.e))),pt=22,pb=22,bw=(W-8)/12,ch=H-pt-pb,cur=today().slice(0,7);
  let g='';for(let j=0;j<=2;j++){const yy=pt+(1-j/2)*ch;g+=`<line x1="4" x2="${W-4}" y1="${yy}" y2="${yy}" stroke="currentColor" opacity=".1"/>`;if(j===2)g+=`<text x="${W-6}" y="${yy-6}" text-anchor="end" font-size="11" fill="currentColor" opacity=".8" paint-order="stroke" stroke="var(--card)" stroke-width="3">${esc(vnd(mx*j/2))}</text>`}
  D.months.forEach((o,i)=>{const x=4+i*bw+bw*.2,w=Math.max(3,bw*.6);
    if(o.e){let base=H-pb;for(const k of ks){const h=Math.max(0,+o.e[k]||0)/mx*ch;if(h>0){g+=`<rect x="${x.toFixed(1)}" y="${(base-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${PAL[k]}" opacity=".9"/>`;base-=h}}}
    g+=`<text x="${(4+i*bw+bw/2).toFixed(1)}" y="${H-6}" font-size="11" fill="currentColor" opacity="${o.m===cur?1:.6}" font-weight="${o.m===cur?700:400}" text-anchor="middle">T${i+1}</text>`});
  svg.innerHTML=g+`<rect class="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;
  const tip=svg.parentElement.querySelector('.ctip');
  const mv=e=>{const b=svg.getBoundingClientRect();const x=((e.touches?e.touches[0].clientX:e.clientX)-b.left)*(W/b.width);const i=Math.max(0,Math.min(11,Math.floor((x-4)/bw)));const o=D.months[i];
    if(!o.e){tip.hidden=true;return}
    tip.innerHTML=`<div class="tt">${esc(monthName(o.m))}</div>${ks.map(k=>`<div class="tr"><i style="background:${PAL[k]}"></i><span>${TYPES[k].label}</span><b class="num">${esc(vnd(+o.e[k]||0))}</b></div>`).join('')}${o.e.debt?`<div class="tr"><i style="background:${PAL.debt}"></i><span>Bạn đang nợ</span><b class="num">−${esc(vnd(o.e.debt))}</b></div>`:''}<div class="tr"><i style="background:var(--fg)"></i><span><b>Tổng tài sản thực</b></span><b class="num">${esc(vnd(o.e.total))}</b></div>`;
    tip.hidden=false;const host=tip.parentElement.getBoundingClientRect();const px=b.left-host.left+(4+i*bw+bw/2)*(b.width/W);const tw=tip.offsetWidth;let left=px+12;if(left+tw>host.width-8)left=px-tw-12;tip.style.transform=`translate(${Math.max(8,left)}px,8px)`};
  const hit=svg.querySelector('.hit');hit.addEventListener('mousemove',mv);hit.addEventListener('mouseleave',()=>tip.hidden=true);hit.addEventListener('touchstart',mv,{passive:true});hit.addEventListener('touchmove',mv,{passive:true});
}

/* ---------- edit dialog ---------- */
const fmtMoney=v=>v==null||v===''||isNaN(+v)?'':new Intl.NumberFormat('vi-VN',{maximumFractionDigits:2}).format(+v);
const parseMoney=x=>{const t=String(x??'').trim();if(!t)return NaN;return +t.replace(/\./g,'').replace(/\s/g,'').replace(',','.')};
const parseDec=x=>{let t=String(x??'').trim().replace(/\s/g,'');if(!t)return NaN;
  if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if((t.match(/\./g)||[]).length>1)t=t.replace(/\./g,'');return +t};
const fmtDec=v=>v==null||v===''||isNaN(+v)?'':new Intl.NumberFormat('vi-VN',{maximumFractionDigits:8}).format(+v);
const F=(id,label,type='text',v='',extra='')=>type==='decimal'
  ?`<label class="field">${label}<input id="f_${id}" name="${id}" type="text" class="dec" inputmode="decimal" autocomplete="off" value="${esc(fmtDec(v))}" placeholder="VD: 101.831,74" ${extra}></label>`
  :type==='money'
  ?`<label class="field">${label}<input id="f_${id}" name="${id}" type="text" class="money" inputmode="numeric" autocomplete="off" value="${esc(fmtMoney(v))}" ${extra}></label>`
  :`<label class="field">${label}<input id="f_${id}" name="${id}" type="${type}" value="${esc(v??'')}" ${type==='number'?'step="any" inputmode="decimal"':''} ${extra}></label>`;
function numIn(name){const el=$('#frm [name="'+name+'"]');if(!el)return 0;const v=el.classList.contains('money')?parseMoney(el.value):el.classList.contains('dec')?parseDec(el.value):+String(el.value).replace(',','.');return isNaN(v)?0:v}
function maskMoney(el){
  const raw=el.value,pos=el.selectionStart??raw.length;
  const digitsBefore=raw.slice(0,pos).replace(/[^\d,]/g,'').length;
  let neg=raw.trim().startsWith('-')||raw.trim().startsWith('−');
  let [i,d]=raw.replace(/[^\d,]/g,'').split(',');i=(i||'').replace(/^0+(?=\d)/,'');
  let out=i?i.replace(/\B(?=(\d{3})+(?!\d))/g,'.'):'';if(d!==undefined)out+=','+d.slice(0,2);if(neg&&out)out='-'+out;
  el.value=out;let n=0,p=0;while(p<out.length&&n<digitsBefore){if(/[\d,]/.test(out[p]))n++;p++}
  try{el.setSelectionRange(p,p)}catch{}
}
function unmaskMoney(form){form.querySelectorAll('input.money').forEach(el=>{const v=parseMoney(el.value);el.value=isNaN(v)?'':String(v)});form.querySelectorAll('input.dec').forEach(el=>{const v=parseDec(el.value);el.value=isNaN(v)?'':String(v)})}
const SEL=(id,label,opts,v)=>`<label class="field">${label}<select id="f_${id}" name="${id}">${opts.map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;
function openEdit(type,id,cashMode){
  const a=id?S.assets.find(x=>x.id===id):{type:type||'crypto'};
  const t=a.type;const cash=id?isCash(a):!!cashMode;
  const sel=`<label class="field">Nhóm<select id="f_type" name="type" ${id?'disabled':''}>${ORDER.map(k=>`<option value="${k}" ${k===t?'selected':''}>${TYPES[k].label}</option>`).join('')}</select></label>`;
  let body='';
  if(t==='crypto')body=`<div class="g2">${F('symbol','Mã coin (VD: BTC)','text',a.symbol,'required autocapitalize="characters"')}${F('name','Tên (tuỳ chọn)','text',a.name)}</div>
    <div class="g2">${F('quantity','Khối lượng','decimal',a.quantity,'required placeholder="VD: 0,01996337"')}${F('avg_cost','Giá vốn TB (USDT)','decimal',a.avg_cost)}</div>
    ${F('manual_price','Giá nhập tay (USDT) – để trống để lấy giá thị trường','decimal',a.manual_price)}`;
  else if(t==='stock')body=`${id?'':`<div class="seg" role="radiogroup" aria-label="Loại"><label><input type="radio" name="_k" value="0" ${cash?'':'checked'}><span>Cổ phiếu</span></label><label><input type="radio" name="_k" value="1" ${cash?'checked':''}><span>Tiền sẵn</span></label></div>`}
    ${cash?`${F('name','Tên','text',a.name||'Tiền sẵn trong tài khoản','required')}${F('amount','Số tiền (VND)','money',a.amount,'required')}`:
    `<div class="g2">${F('symbol','Mã cổ phiếu (VD: HSG)','text',a.symbol,'required autocapitalize="characters"')}${F('name','Tên (tuỳ chọn)','text',a.name)}</div>
    <div class="g2">${F('quantity','Khối lượng','money',a.quantity,'required')}${F('avg_cost','Giá vốn TB (VND/cp)','money',a.avg_cost)}</div>
    ${F('manual_price','Giá nhập tay (VND) – để trống để lấy giá thị trường','money',a.manual_price)}`}`;
  else if(t==='bank')body=`${F('name','Tài khoản (VD: Vietcombank, Tiền mặt)','text',a.name,'required')}
    ${F('note','Công năng','text',a.note)}
    <div class="g2">${F('amount','Số tiền','money',a.amount,'required')}${SEL('currency','Tiền tệ',['VND','USD'],a.currency||'VND')}</div>
    <div class="g2">${F('quick_amount','Nút cộng nhanh (VD: 1.800.000)','money',a.quick_amount)}${F('quick_label','Nội dung cộng nhanh','text',a.quick_label,'placeholder="VD: Lãi anh Trực"')}</div>
    ${F('logo_url','Link logo (tuỳ chọn, ảnh https)','url',a.logo_url,'placeholder="https://…/logo.png"')}`;
  else if(t==='savings')body=`<div class="g2">${F('name','Tên quỹ','text',a.name||'Tiết kiệm cho con','required')}${F('counterparty','Ngân hàng','text',a.counterparty)}</div>
    <div class="g2">${F('amount','Số dư hiện tại (VND)','money',a.amount,'required')}${F('initial_amount','Số tiền gửi ban đầu','money',a.initial_amount)}</div>
    <div class="g2">${F('monthly_amount','Góp định kỳ mỗi tháng','money',a.monthly_amount)}${F('interest_rate','Lãi suất (%/năm)','decimal',a.interest_rate,'placeholder="VD: 6 hoặc 5,5"')}</div>
    <div class="g2">${F('term_months','Kỳ hạn (tháng)','number',a.term_months)}${F('start_date','Ngày mở','date',a.start_date)}</div>
    ${F('last_contrib','Ngày góp gần nhất','date',a.last_contrib)}`;
  else body=`<div class="g2">${F('name',t==='debt'?'Chủ nợ':t==='loan'?'Người vay':'Tên người nợ','text',a.name,'required')}${SEL('status','Trạng thái',STATUS[t],a.status||STATUS[t][0])}</div>
    <div class="g2">${F('amount','Số tiền (VND)','money',a.amount,'required')}${F('interest_rate','Lãi suất (%/năm, nếu có)','decimal',a.interest_rate,'placeholder="VD: 9,5"')}</div>
    <div class="g2">${F('start_date','Từ ngày','date',a.start_date)}${F('due_date','Hẹn trả','date',a.due_date)}</div>`;
  $('#frm').innerHTML=`<h3>${id?'Sửa':'Thêm'} ${TYPES[t].one}</h3>${sel}${body}
    ${t==='bank'?'':`<label class="field">Ghi chú<textarea name="note" rows="2">${esc(a.note||'')}</textarea></label>`}
    <p class="hint" id="frmErr"></p>
    <div class="row">${id?`<button class="btn danger" type="button" id="btnDel">Xoá</button>`:''}<span class="sp"></span>
    <button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">Lưu</button></div>`;
  Object.assign($('#frm').dataset,{id:id||'',type:t,mode:'asset',cash:cash?'1':''});
  const dlg=$('#dlg');if(!dlg.open)dlg.showModal();
  setTimeout(()=>{const f=$('#frm').querySelector('input:not([type=radio])');f&&f.focus()},30);
}
async function submitEdit(e){
  e.preventDefault();const f=$('#frm');
  if(f.dataset.mode==='trade')return submitTrade();
  if(f.dataset.mode==='cash')return submitCash();
  if(f.dataset.mode==='cf')return submitCf();
  if(f.dataset.mode==='rec')return submitReconcile();
  if(f.dataset.mode==='bud')return submitBudget();
  if(f.dataset.mode==='gold')return submitGold();
  if(f.dataset.mode==='gman')return submitGman();
  if(f.dataset.mode==='goldsell')return submitGoldClose();
  if(f.dataset.mode==='rule')return submitRule();
  if(f.dataset.mode==='goal')return submitGoal();
  if(f.dataset.mode==='rules'){$('#dlg').close();return}
  unmaskMoney(f);
  const id=f.dataset.id,type=f.dataset.type,cash=f.dataset.cash==='1';
  const fd=new FormData(f);f.querySelectorAll('input.money').forEach(maskMoney);f.querySelectorAll('input.dec').forEach(el=>{const v=parseDec(el.value);if(!isNaN(v))el.value=fmtDec(v)});const old=id?S.assets.find(x=>x.id===id):null;
  const a={...(old||{}),type};
  for(const [k,v] of fd.entries()){if(k==='type'||k==='_k')continue;a[k]=v===''?null:v}
  for(const k of ['quantity','avg_cost','amount','manual_price','interest_rate','initial_amount','monthly_amount','term_months','quick_amount'])if(k in a&&a[k]!=null)a[k]=+String(a[k]).replace(',','.');
  if(a.symbol)a.symbol=a.symbol.trim().toUpperCase();
  if(cash){a.symbol=null;a.quantity=0}
  const err=$('#frmErr');
  if((type==='crypto'||(type==='stock'&&!cash))&&!a.symbol){err.textContent='Cần nhập mã.';return}
  if(!a.name&&a.symbol)a.name=a.symbol;
  if(!a.name){err.textContent='Cần nhập tên.';return}
  const before=old?valueOf(old):0;
  try{
    const saved=await DB.saveAsset(a);
    if(old)Object.assign(old,saved);else S.assets.push(saved);
    const after=valueOf(saved);
    await DB.addLog({asset_id:saved.id,action:old?'update':'create',title:TYPES[type].label+' · '+(saved.symbol||saved.name),delta:Math.round((type==='debt'?-1:1)*(after-before))});
    lsSave();$('#dlg').close();render();refreshPrices();
    ok((old?'Đã cập nhật ':'Đã thêm ')+(saved.symbol||saved.name)+'.');
  }catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}
async function delAsset(){
  const b=$('#btnDel');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Bấm lần nữa để xoá';return}
  const id=$('#frm').dataset.id;const a=S.assets.find(x=>x.id===id);
  try{await DB.delAsset(id);S.assets=S.assets.filter(x=>x.id!==id);
    await DB.addLog({asset_id:null,action:'delete',title:TYPES[a.type].label+' · '+(a.symbol||a.name),delta:Math.round((a.type==='debt'?1:-1)*valueOf(a))});
    lsSave();$('#dlg').close();render();ok('Đã xoá '+(a.symbol||a.name)+'.');
  }catch(ex){$('#frmErr').textContent='Lỗi khi xoá: '+(ex.message||ex);fail('Chưa xoá được: '+(ex.message||ex))}
}

/* cash flow dialog */
function openCash(side){
  const cashA=live().find(isCash);
  $('#frm').innerHTML=`<h3>${side==='deposit'?'Nạp tiền vào':'Rút tiền khỏi'} tài khoản chứng khoán</h3>
    <div class="seg" role="radiogroup" aria-label="Loại"><label><input type="radio" name="side" value="withdraw" ${side!=='deposit'?'checked':''}><span>Rút ra</span></label><label><input type="radio" name="side" value="deposit" ${side==='deposit'?'checked':''}><span>Nạp vào</span></label></div>
    <div class="g2">${F('amount','Số tiền (VND)','money','','required')}${F('day','Ngày','date',today(),'required')}</div>
    ${F('note','Ghi chú (tuỳ chọn)','text','')}
    <p class="hint" id="tradeCalc">Tiền sẵn hiện có: ${esc(vnd(cashA?+cashA.amount:0))}</p><p class="hint" id="frmErr"></p>
    <div class="row"><span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">Lưu</button></div>`;
  Object.assign($('#frm').dataset,{mode:'cash'});
  if(!$('#dlg').open)$('#dlg').showModal();
  setTimeout(()=>$('#f_amount')?.focus(),30);
}
function cashCalc(){
  const f=$('#frm');if(f.dataset.mode!=='cash')return;const fd=new FormData(f);
  const cashA=live().find(isCash);const cur=cashA?+cashA.amount:0;const a=numIn('amount');const w=fd.get('side')==='withdraw';
  $('#tradeCalc').textContent=`Tiền sẵn: ${vnd(cur)} → ${vnd(cur+(w?-a:a))}`;
  const h=f.querySelector('h3');if(h)h.textContent=(w?'Rút tiền khỏi':'Nạp tiền vào')+' tài khoản chứng khoán';
}
async function submitCash(){
  const f=$('#frm');const fd=new FormData(f);const err=$('#frmErr');
  const side=fd.get('side'),amt=numIn('amount');const day=fd.get('day');
  if(!(amt>0)){err.textContent='Nhập số tiền lớn hơn 0.';return}
  let cashA=live().find(isCash);
  if(side==='withdraw'&&(!cashA||+cashA.amount<amt)){err.textContent='Số tiền rút lớn hơn tiền sẵn hiện có ('+vnd(cashA?+cashA.amount:0)+').';return}
  try{
    if(!cashA){cashA={type:'stock',symbol:null,name:'Tiền sẵn trong tài khoản',amount:0,quantity:0};const c=await DB.saveAsset(cashA);S.assets.push(c);cashA=c}
    cashA.amount=(+cashA.amount||0)+(side==='withdraw'?-amt:amt);Object.assign(cashA,await DB.saveAsset(cashA));
    await DB.addTrade({day,channel:'stock',side,symbol:null,quantity:null,price:null,fee:0,total:amt,pnl:null,note:fd.get('note')||null,account:null});
    await DB.addLog({asset_id:cashA.id,action:'update',title:(side==='withdraw'?'Rút ':'Nạp ')+vnd(amt)+(side==='withdraw'?' khỏi':' vào')+' chứng khoán',delta:side==='withdraw'?-amt:amt});
    lsSave();$('#dlg').close();render();ok((side==='withdraw'?'Đã ghi rút ':'Đã ghi nạp ')+vnd(amt)+'. Tiền sẵn còn '+vnd(+cashA.amount)+'.');
  }catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}

/* trade dialog */
function openTrade(ch){
  ch=ch==='crypto'?'crypto':'stock';
  const syms=[...new Set(live().filter(a=>a.type===ch&&a.symbol).map(a=>a.symbol))];
  $('#frm').innerHTML=`<h3>Ghi giao dịch</h3>
    <div class="g2">${SEL('channel','Kênh',['Chứng khoán','Crypto'],ch==='crypto'?'Crypto':'Chứng khoán')}<label class="field">Loại<div class="seg"><label><input type="radio" name="side" value="buy" checked><span>Mua</span></label><label><input type="radio" name="side" value="sell"><span>Bán</span></label></div></label></div>
    <div class="g2">${F('day','Ngày','date',today(),'required')}<label class="field">Mã<input id="f_symbol" name="symbol" list="symList" required autocapitalize="characters"><datalist id="symList">${syms.map(s=>`<option value="${esc(s)}">`).join('')}</datalist></label></div>
    <div class="g2">${F('quantity','Số lượng',ch==='crypto'?'decimal':'money','','required')}${F('price',ch==='crypto'?'Giá khớp (USDT)':'Giá khớp (VND)',ch==='crypto'?'decimal':'money','','required')}</div>
    ${F('fee',ch==='crypto'?'Phí (USDT)':'Phí + thuế (VND)',ch==='crypto'?'decimal':'money','0')}
    <label class="check"><input type="checkbox" name="apply" checked> Cập nhật danh mục và tiền sẵn</label>
    <p class="hint" id="tradeCalc"></p><p class="hint" id="frmErr"></p>
    <div class="row"><span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">Lưu giao dịch</button></div>`;
  Object.assign($('#frm').dataset,{mode:'trade',ch});
  if(!$('#dlg').open)$('#dlg').showModal();
}
function tradeCalc(){
  const f=$('#frm');if(f.dataset.mode!=='trade')return;
  const fd=new FormData(f);const ch=fd.get('channel')==='Crypto'?'crypto':'stock';
  const q=numIn('quantity'),p=numIn('price'),fee=numIn('fee'),side=fd.get('side');
  const sym=String(fd.get('symbol')||'').trim().toUpperCase();
  const h=live().find(a=>a.type===ch&&a.symbol===sym);
  const fm=v=>ch==='crypto'?usd(v):vnd(v);
  let t='Tổng tiền: '+fm(q*p);
  if(side==='sell'&&h){t+=' · Lãi/lỗ ước tính: '+(ch==='crypto'?usd((p-h.avg_cost)*q-fee):sgn((p-h.avg_cost)*q-fee))+' (giá vốn '+(ch==='crypto'?usd(+h.avg_cost):nf.format(+h.avg_cost))+', đang giữ '+nf8.format(+h.quantity)+')'}
  if(side==='buy'&&h&&q){const nq=+h.quantity+q;t+=' · Giá vốn mới: '+(ch==='crypto'?usd((h.quantity*h.avg_cost+q*p+fee)/nq):nf.format((h.quantity*h.avg_cost+q*p+fee)/nq))}
  $('#tradeCalc').textContent=t;
}
async function submitTrade(){
  const f=$('#frm');const fd=new FormData(f);const err=$('#frmErr');
  const ch=fd.get('channel')==='Crypto'?'crypto':'stock';
  const side=fd.get('side'),sym=String(fd.get('symbol')||'').trim().toUpperCase();
  const q=numIn('quantity'),p=numIn('price'),fee=numIn('fee');
  if(!sym||!(q>0)||!(p>0)){err.textContent='Cần nhập mã, số lượng và giá.';return}
  let h=live().find(a=>a.type===ch&&a.symbol===sym)||S.assets.find(a=>a.type===ch&&a.symbol===sym);
  if(side==='sell'&&fd.get('apply')&&(!h||+h.quantity<q-1e-12)){err.textContent='Không đủ '+sym+' trong danh mục để bán (đang có '+(h?nf8.format(+h.quantity):0)+').';return}
  const total=q*p;let pnl=null;
  try{
    if(side==='sell')pnl=h?Math.round(((p-(+h.avg_cost||0))*q-fee)*(ch==='crypto'?100:1))/(ch==='crypto'?100:1):null;
    if(fd.get('apply')){
      if(side==='buy'){
        if(!h)h={type:ch,symbol:sym,name:sym,quantity:0,avg_cost:0};
        const nq=(+h.quantity||0)+q;h.avg_cost=((+h.quantity||0)*(+h.avg_cost||0)+total+fee)/nq;h.quantity=nq;h.archived=false;
      }else{h.quantity=+h.quantity-q;if(h.quantity<=1e-12){h.quantity=0;h.archived=true}}
      const s=await DB.saveAsset(h);if(!S.assets.includes(h)){S.assets.push(s)}else Object.assign(h,s);
      const cashA=ch==='stock'?live().find(isCash):live().find(a=>a.type==='crypto'&&a.symbol==='USDT');
      if(cashA){const d=side==='buy'?-(total+fee):(total-fee);
        if(ch==='stock')cashA.amount=(+cashA.amount||0)+d;else cashA.quantity=(+cashA.quantity||0)+d;
        Object.assign(cashA,await DB.saveAsset(cashA))}
    }
    await DB.addTrade({day:fd.get('day'),channel:ch,side,symbol:sym,quantity:q,price:p,fee,total,pnl,note:null});
    await DB.addLog({asset_id:h?.id||null,action:'trade',title:(side==='buy'?'Mua ':'Bán ')+nf8.format(q)+' '+sym+' giá '+(ch==='crypto'?usd(p):nf.format(p)),delta:pnl==null?0:(ch==='crypto'?Math.round(pnl*fx()):pnl)});
    lsSave();$('#dlg').close();render();refreshPrices();
    ok('Đã ghi lệnh '+(side==='buy'?'mua ':'bán ')+nf8.format(q)+' '+sym+(pnl!=null?' · lãi/lỗ '+(ch==='crypto'?usd(pnl):sgn(pnl)):'')+'.');
  }catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}

/* ================= THU CHI ================= */
const CF_CATS={
  expense:[['Ăn uống','#F59E0B'],['Đi lại & xăng xe','#3B82F6'],['Nhà cửa & hoá đơn','#A78BFA'],['Con cái','#22D3EE'],['Gia đình','#F472B6'],['Mua sắm','#FB7185'],['Sức khoẻ','#34D399'],['Học tập & phát triển','#FACC15'],['Giải trí & du lịch','#60A5FA'],['Hiếu hỉ & quà','#E879F9'],['Công việc & kinh doanh','#94A3B8'],['Khác','#64748B']],
  income:[['Thu nhập công việc','#3ECF8E'],['Lợi nhuận kinh doanh','#22D3EE'],['Lãi cho vay','#FACC15'],['Affiliate & MMO','#A78BFA'],['Thưởng & quà','#F472B6'],['Khác','#64748B']]};
const CF_KIND={expense:'Chi',income:'Thu',transfer:'Chuyển khoản'};
const cfStart=()=>S.set.cfStart||'2027-01-01';
/* Nhận diện ngày trong ghi chú: hôm nay/qua/kia, 15/1, 15/1/2027, ngày 15 (tháng 1), mùng 5, thứ 2..CN, t2..t7, tuần trước */
function cfParseDay(text,refStr){
  const ref=dParse(refStr||today());
  const raw=String(text||'');let s=' ';const at=[0];for(let i=0;i<raw.length;i++){const c=raw[i].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0111/g,'d');for(let k=0;k<c.length;k++)at.push(i);s+=c}s+=' ';at.push(raw.length);
  const orig=mm=>{const st=mm.index+mm[0].search(/\S/),en=mm.index+mm[0].trimEnd().length;return raw.slice(at[st],at[en-1]+1)};
  const mk=(y,m,d)=>{const x=new Date(y,m-1,d);return x.getFullYear()===y&&x.getMonth()===m-1&&x.getDate()===d?x:null};
  const near=list=>list.filter(Boolean).sort((a,b)=>Math.abs(a-ref)-Math.abs(b-ref))[0]||null;
  const add=n=>{const x=new Date(ref);x.setDate(x.getDate()+n);return x};
  let m,hit=null,src='';
  if(m=s.match(/(?:^|[^\d])(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?(?![\d])/)){
    const d=+m[1],mo=+m[2];let y=m[3]?+m[3]:0;if(y&&y<100)y+=2000;
    hit=y?mk(y,mo,d):near([mk(ref.getFullYear()-1,mo,d),mk(ref.getFullYear(),mo,d),mk(ref.getFullYear()+1,mo,d)]);src=orig(m);
  }else if(m=s.match(/\b(?:ngay|mung|mong)\s*(\d{1,2})(?:\s*(?:thang|\/)\s*(\d{1,2}))?\b/)){
    const d=+m[1];
    if(m[2]){const mo=+m[2];hit=near([mk(ref.getFullYear()-1,mo,d),mk(ref.getFullYear(),mo,d),mk(ref.getFullYear()+1,mo,d)])}
    else{const y=ref.getFullYear(),mo=ref.getMonth()+1;hit=near([mk(y,mo-1||12,d)&&mk(mo===1?y-1:y,mo===1?12:mo-1,d),mk(y,mo,d),mk(mo===12?y+1:y,mo===12?1:mo+1,d)])}
    src=orig(m);
  }else if(m=s.match(/\b(hom nay|bua nay|hom qua|toi qua|dem qua|sang qua|trua qua|chieu qua|hom kia|bua kia)\b/)){
    hit=add(/nay/.test(m[1])?0:/kia/.test(m[1])?-2:-1);src=orig(m);
  }else if(m=s.match(/\b(?:thu\s*(2|3|4|5|6|7|hai|ba|tu|nam|sau|bay)|t([2-7])|(chu nhat|cn))\b/)){
    const map={hai:2,ba:3,tu:4,nam:5,sau:6,bay:7};const k=m[3]?8:+(map[m[1]]||m[1]||m[2]);
    const wd=k===8?0:k-1;let back=(ref.getDay()-wd+7)%7;if(/\btuan truoc\b/.test(s))back+=7;hit=add(-back);src=orig(m);
  }
  return hit?{day:ymd(hit),src}:null;
}
function cfDetectDay(){
  const f=$('#frm');if(f.dataset.mode!=='cf')return;const inp=$('#f_day'),h=$('#cfDayHint');if(!inp||!h)return;
  if(f.dataset.dayManual==='1'){h.textContent='Đang dùng ngày bạn chọn thủ công.';return}
  const r=cfParseDay($('#f_note')?.value);
  if(!f.dataset.dayAuto)f.dataset.dayAuto=inp.value;
  if(r){inp.value=r.day;const lbl=dParse(r.day).toLocaleDateString('vi-VN',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});
    h.innerHTML=`Đã nhận diện ngày <b>${esc(lbl)}</b> từ “${esc(r.src)}”. Sai thì sửa ở ô Ngày.`+(r.day<cfStart()?` <span class="down">Ngày này trước ngày bắt đầu sổ (${esc(dFmt(cfStart()))}).</span>`:'');}
  else{inp.value=f.dataset.dayAuto;h.innerHTML='Mẹo: gõ “hôm qua”, “15/1”, “thứ 2”… trong ghi chú để tự điền ngày.'}
}
const ym=d=>d.slice(0,7);
const monthName=m=>'Tháng '+(+m.slice(5))+'/'+m.slice(0,4);
const addMonth=(m,n)=>{const d=new Date(+m.slice(0,4),+m.slice(5)-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
function cfDefaultMonth(){const t=ym(today()),s=ym(cfStart());return t<s?s:t}
function catColor(kind,name){const c=(CF_CATS[kind]||[]).find(x=>x[0]===name);if(c)return c[1];let h=0;for(const ch of String(name||''))h=(h*31+ch.charCodeAt(0))>>>0;return HPAL[h%HPAL.length]}
const banks=()=>live().filter(a=>a.type==='bank');
const accName=id=>{const a=S.assets.find(x=>x.id===id);return a?a.name:'(tài khoản đã xoá)'};
function cfFiltered(m){const l=S.cashflows.filter(x=>ym(x.day)===m);return l}
const cfSum=(l,k)=>l.filter(x=>x.kind===k).reduce((s,x)=>s+(+x.amount||0),0);

const cfSwitch=()=>`<div class="chips" role="tablist" aria-label="Chế độ xem">${[['month','Theo tháng'],['year','Tổng hợp năm']].map(([k,l])=>`<button type="button" data-cfview="${k}" aria-pressed="${S.cfView===k}">${l}</button>`).join('')}</div>`;
function viewCashflow(){
  if(S.cfView==='year')return viewCfYear();
  if(!S.cfMonth)S.cfMonth=cfDefaultMonth();
  const m=S.cfMonth,start=cfStart(),list=cfFiltered(m),prev=cfFiltered(addMonth(m,-1));
  const inc=cfSum(list,'income'),exp=cfSum(list,'expense'),pexp=cfSum(prev,'expense'),pinc=cfSum(prev,'income');
  const dim=new Date(+m.slice(0,4),+m.slice(5),0).getDate();
  const elapsed=ym(today())===m?new Date().getDate():(ym(today())>m?dim:0);
  const canPrev=addMonth(m,-1)>=ym(start);
  const vs=(a,b)=>b?`${a>=b?'+':'−'}${nf2.format(Math.abs((a-b)/b*100))}% so với tháng trước`:'';
  const kp=kpi('Thu trong tháng',esc(vnd(inc)),esc(vs(inc,pinc)),inc?'up':'')+kpi('Chi trong tháng',esc(vnd(exp)),esc(vs(exp,pexp)),exp?'down':'')+
    kpi('Còn lại (thu − chi)',esc(sgn(inc-exp)),inc?esc(nf.format(Math.max(0,(inc-exp)/inc*100)))+'% thu nhập giữ lại':'',cls(inc-exp))+
    kpi('Chi trung bình/ngày',esc(vnd(elapsed?exp/elapsed:0)),elapsed?elapsed+' ngày':'chưa tới tháng này');
  // category breakdown
  const byCat={};for(const x of list.filter(x=>x.kind==='expense'))byCat[x.category||'Khác']=(byCat[x.category||'Khác']||0)+(+x.amount||0);
  const items=Object.entries(byCat).map(([k,v])=>({k,label:k,v,c:catColor('expense',k)})).sort((a,b)=>b.v-a.v);
  const legend=items.map(x=>`<li data-k="${esc(x.k)}"><i style="background:${x.c}"></i><span>${esc(x.label)}</span><b class="num">${nf2.format(x.v/exp*100)}%</b><span class="num amt">${esc(vnd(x.v))}</span></li>`).join('');
  // grouped list
  const byDay={};for(const x of list)(byDay[x.day]=byDay[x.day]||[]).push(x);
  const days=Object.keys(byDay).sort().reverse();
  const rows=days.map(d=>{const l=byDay[d].sort((a,b)=>(b.created_at||'')<(a.created_at||'')?-1:1);const de=cfSum(l,'expense'),di=cfSum(l,'income');
    return `<div class="cfday"><div class="cfdh"><b>${esc(dParse(d).toLocaleDateString('vi-VN',{weekday:'long',day:'2-digit',month:'2-digit'}))}</b><span class="num">${di?`<span class="up">+${esc(vnd(di))}</span>`:''}${de?`<span class="down">−${esc(vnd(de))}</span>`:''}</span></div>
      ${l.map(x=>{const c=x.kind==='transfer'?'var(--slate)':catColor(x.kind,x.category);
        return `<button type="button" class="cfrow" data-cfedit="${x.id}"><span class="cfic" style="background:${c}">${icon(x.kind==='transfer'?'trades':x.kind==='income'?'stock':'cashflow')}</span>
          <span class="cfmid"><b>${esc(x.kind==='transfer'?'Chuyển khoản':(x.category||'Khác'))}</b><small>${esc(x.kind==='transfer'?accName(x.account_id)+' → '+accName(x.to_account_id):accName(x.account_id))}${x.note?' · '+esc(x.note):''}</small></span>
          <span class="num cfamt ${x.kind==='income'?'up':x.kind==='expense'?'down':'mute'}">${x.kind==='income'?'+':x.kind==='expense'?'−':''}${esc(vnd(+x.amount))}</span></button>`}).join('')}</div>`}).join('');
  const bal=banks().map(a=>`<div class="cfacc">${bankBadge(a)}<span><small>${esc(a.name)}</small><b class="num">${esc(vnd(+a.amount||0))}</b></span></div>`).join('');
  const before=m<ym(start);
  return `<div class="vhead cfhead"><h2>Thu chi</h2>
    <div class="mnav"><button class="iconbtn" type="button" data-cfmonth="-1" aria-label="Tháng trước" ${canPrev?'':'disabled'}>‹</button><b>${esc(monthName(m))}</b><button class="iconbtn" type="button" data-cfmonth="1" aria-label="Tháng sau">›</button></div>
    <button class="btn" type="button" id="btnReconcile">${icon('check')}Đối soát số dư</button><button class="btn dark hide-m" type="button" data-cf="expense">${icon('plus')}Ghi thu/chi</button></div>
  ${cfSwitch()}
  ${m>=ym(start)?`<form class="cfquick" id="cfQuickForm" autocomplete="off"><span class="qic">${icon('plus')}</span><input id="cfQuick" type="text" enterkeyhint="done" placeholder="Nhập nhanh: ăn trưa 50k hôm qua tiền mặt · lương 45tr vcb · rút 2tr vcb" aria-label="Nhập nhanh một khoản thu chi"><button class="btn dark" type="submit" id="btnQuickGo">Ghi</button></form><div class="cfqprev" id="cfQuickPrev" hidden></div>`:''}
  ${ym(today())<ym(start)&&m===ym(start)?`<div class="note">Sổ thu chi bắt đầu từ <b>${esc(dFmt(start))}</b>. Trước ngày đó, bấm <b>Đối soát số dư</b> để số dư các tài khoản khớp với số thật trong ngân hàng. Từ ${esc(dFmt(start))}, mỗi khoản thu/chi bạn ghi sẽ tự cộng/trừ vào đúng tài khoản.</div>`:''}
  <div class="kpis">${kp}</div>
  ${cfPlanHTML(m)}
  <div class="duo"><div class="card pc"><div class="dhead"><span class="ic">${icon('activity')}</span><span class="lbl">${esc(CF_BAR[cfBar()][1])} · ${esc(monthName(m))}</span><div class="chips cfbarsw" role="tablist" aria-label="Kiểu biểu đồ">${Object.entries(CF_BAR).map(([k,v])=>`<button type="button" data-cfbar="${k}" aria-pressed="${cfBar()===k}">${v[0]}</button>`).join('')}</div></div><div class="cwrap"><svg class="schart" id="cfbars" role="img" aria-label="Biểu đồ thu chi theo ngày"></svg><div class="ctip" hidden></div></div></div>
    <div class="card pc donut"><div class="dhead"><span class="ic">${icon('pie')}</span><span class="lbl">Chi theo danh mục</span></div>${exp?`<div class="dwrap">${donutSVG(items,'Tổng chi')}</div><ul class="legend">${legend}</ul>`:'<p class="hint">Chưa có khoản chi nào trong tháng.</p>'}</div></div>
  <h3 class="sec">Số dư tài khoản</h3><div class="cfaccs">${bal}</div>
  <h3 class="sec">Các khoản trong tháng</h3>
  ${rows||`<p class="empty">${before?'Tháng này nằm trước ngày bắt đầu sổ thu chi.':'Chưa có khoản nào. Bấm “Ghi thu/chi” để thêm.'}</p>`}
  <button class="fab" type="button" data-cf="expense" aria-label="Ghi thu chi">${icon('plus')}</button>`;
}

function cfYearData(y){
  const ms=Array.from({length:12},(_,i)=>y+'-'+String(i+1).padStart(2,'0'));
  return ms.map(m=>{const l=cfFiltered(m),inc=cfSum(l,'income'),exp=cfSum(l,'expense');const bc={};for(const x of l.filter(x=>x.kind==='expense'))bc[x.category||'Khác']=(bc[x.category||'Khác']||0)+(+x.amount||0);
    const top=Object.entries(bc).sort((a,b)=>b[1]-a[1])[0];return {m,inc,exp,net:inc-exp,n:l.length,top}})}
function viewCfYear(){
  const start=cfStart();if(!S.cfYear)S.cfYear=+cfDefaultMonth().slice(0,4);const y=S.cfYear;
  const data=cfYearData(y),inc=data.reduce((s,d)=>s+d.inc,0),exp=data.reduce((s,d)=>s+d.exp,0),net=inc-exp;
  const cur=ym(today()),active=data.filter(d=>d.m>=ym(start)&&d.m<=cur&&d.m.slice(0,4)==String(y));
  const nm=Math.max(active.length,data.filter(d=>d.n).length),withExp=data.filter(d=>d.exp);
  const maxM=withExp.slice().sort((a,b)=>b.exp-a.exp)[0];
  const kp=kpi('Tổng thu năm',esc(vnd(inc)),'',inc?'up':'')+kpi('Tổng chi năm',esc(vnd(exp)),maxM?'Nhiều nhất: tháng '+(+maxM.m.slice(5)):'',exp?'down':'')+
    kpi('Tích luỹ (thu − chi)',esc(sgn(net)),inc?esc(nf.format(Math.max(0,net/inc*100)))+'% thu nhập giữ lại':'',cls(net))+
    kpi('Chi trung bình/tháng',esc(vnd(nm?exp/nm:0)),nm?'tính trên '+nm+' tháng':'chưa có dữ liệu');
  const byCat={};for(const d of data)for(const x of cfFiltered(d.m).filter(x=>x.kind==='expense'))byCat[x.category||'Khác']=(byCat[x.category||'Khác']||0)+(+x.amount||0);
  const items=Object.entries(byCat).map(([k,v])=>({k,label:k,v,c:catColor('expense',k)})).sort((a,b)=>b.v-a.v);
  const legend=items.map(x=>`<li data-k="${esc(x.k)}"><i style="background:${x.c}"></i><span>${esc(x.label)}</span><b class="num">${nf2.format(x.v/exp*100)}%</b><span class="num amt">${esc(vnd(x.v))}</span></li>`).join('');
  const rows=data.map(d=>{const off=d.m<ym(start)||d.m>cur;const rate=d.inc?Math.round(Math.max(0,d.net/d.inc*100))+'%':'—';
    return `<button type="button" class="ymrow${off&&!d.n?' off':''}" data-cfgo="${d.m}"><span class="ymm">Tháng ${+d.m.slice(5)}</span>
      <span class="num up" data-l="Thu">${d.inc?esc(vnd(d.inc)):'—'}</span><span class="num down" data-l="Chi">${d.exp?esc(vnd(d.exp)):'—'}</span>
      <span class="num ${d.n?cls(d.net):'mute'}" data-l="Còn lại">${d.n?esc(sgn(d.net)):'—'}</span><span class="num mute" data-l="Giữ lại">${rate}</span>
      <span class="ymtop" data-l="Chi nhiều nhất">${d.top?`<i style="background:${catColor('expense',d.top[0])}"></i>${esc(d.top[0])}`:'—'}</span></button>`}).join('');
  const minY=+ym(start).slice(0,4);
  return `<div class="vhead cfhead"><h2>Thu chi</h2>
    <div class="mnav"><button class="iconbtn" type="button" data-cfyear="-1" aria-label="Năm trước" ${y>minY?'':'disabled'}>‹</button><b>Năm ${y}</b><button class="iconbtn" type="button" data-cfyear="1" aria-label="Năm sau">›</button></div>
    <button class="btn" type="button" id="btnReconcile">${icon('check')}Đối soát số dư</button><button class="btn dark hide-m" type="button" data-cf="expense">${icon('plus')}Ghi thu/chi</button></div>
  ${cfSwitch()}
  <div class="kpis">${kp}</div>
  <div class="duo"><div class="card pc"><div class="dhead"><span class="ic">${icon('activity')}</span><span class="lbl">Thu & chi theo tháng · ${y}</span><span class="lg"><i style="background:var(--up)"></i>Thu<i style="background:var(--down)"></i>Chi</span></div><div class="cwrap"><svg class="schart" id="cfybars" role="img" aria-label="Biểu đồ thu chi 12 tháng"></svg><div class="ctip" hidden></div></div></div>
    <div class="card pc donut"><div class="dhead"><span class="ic">${icon('pie')}</span><span class="lbl">Chi theo danh mục · cả năm</span></div>${exp?`<div class="dwrap">${donutSVG(items,'Tổng chi')}</div><ul class="legend">${legend}</ul>`:'<p class="hint">Chưa có khoản chi nào trong năm.</p>'}</div></div>
  <h3 class="sec">Từng tháng</h3>
  <div class="card ymtbl"><div class="ymrow ymh"><span>Tháng</span><span>Thu</span><span>Chi</span><span>Còn lại</span><span>Giữ lại</span><span>Chi nhiều nhất</span></div>${rows}
    <div class="ymrow ymt"><span class="ymm">Cả năm</span><span class="num up" data-l="Thu">${esc(vnd(inc))}</span><span class="num down" data-l="Chi">${esc(vnd(exp))}</span><span class="num ${cls(net)}" data-l="Còn lại">${esc(sgn(net))}</span><span class="num mute" data-l="Giữ lại">${inc?Math.round(Math.max(0,net/inc*100))+'%':'—'}</span><span class="ymtop" data-l="Chi nhiều nhất">${items[0]?`<i style="background:${items[0].c}"></i>${esc(items[0].label)}`:'—'}</span></div></div>
  <p class="hint">Bấm vào một tháng để xem chi tiết từng khoản.</p>
  <button class="fab" type="button" data-cf="expense" aria-label="Ghi thu chi">${icon('plus')}</button>`;
}
function drawCfYear(){
  const svg=$('#cfybars');if(!svg)return;const W=svg.clientWidth||600,H=svg.clientHeight||220;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const data=cfYearData(S.cfYear),has=data.some(d=>d.inc||d.exp),mx=Math.max(1,...data.map(d=>Math.max(d.inc,d.exp))),pt=22,pb=22,bw=(W-8)/12,cur=ym(today());
  let g='';for(let j=0;j<=2;j++){const y=pt+(1-j/2)*(H-pt-pb);g+=`<line x1="4" x2="${W-4}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".1"/>`;if(j&&has)g+=`<text x="${W-6}" y="${y-6}" text-anchor="end" font-size="11" fill="currentColor" opacity=".8" paint-order="stroke" stroke="var(--card)" stroke-width="3">${esc(vnd(mx*j/2))}</text>`}
  data.forEach((d,i)=>{const x=4+i*bw,w=Math.max(2,bw*.3),hI=d.inc/mx*(H-pt-pb),hE=d.exp/mx*(H-pt-pb);
    g+=`<rect x="${(x+bw*.18).toFixed(1)}" y="${(H-pb-hI).toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(d.inc?2:0,hI).toFixed(1)}" rx="2" fill="var(--up)" opacity=".9"/>`;
    g+=`<rect x="${(x+bw*.18+w+2).toFixed(1)}" y="${(H-pb-hE).toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(d.exp?2:0,hE).toFixed(1)}" rx="2" fill="var(--down)" opacity=".9"/>`;
    g+=`<text x="${(x+bw/2).toFixed(1)}" y="${H-6}" font-size="11" fill="currentColor" opacity="${d.m===cur?1:.6}" font-weight="${d.m===cur?700:400}" text-anchor="middle">T${i+1}</text>`});
  svg.innerHTML=g+`<rect class="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;
  const tip=svg.parentElement.querySelector('.ctip');
  const mv=e=>{const b=svg.getBoundingClientRect();const x=((e.touches?e.touches[0].clientX:e.clientX)-b.left)*(W/b.width);const i=Math.max(0,Math.min(11,Math.floor((x-4)/bw)));const d=data[i];
    tip.innerHTML=`<div class="tt">${esc(monthName(d.m))}</div><div class="tr"><i style="background:var(--up)"></i><span>Thu</span><b class="num">${esc(vnd(d.inc))}</b></div><div class="tr"><i style="background:var(--down)"></i><span>Chi</span><b class="num">${esc(vnd(d.exp))}</b></div><div class="tr"><i style="background:var(--mute)"></i><span>Còn lại</span><b class="num">${esc(sgn(d.net))}</b></div>`;
    tip.hidden=false;const host=tip.parentElement.getBoundingClientRect();const px=b.left-host.left+(4+i*bw+bw/2)*(b.width/W);const tw=tip.offsetWidth;let left=px+12;if(left+tw>host.width-8)left=px-tw-12;tip.style.transform=`translate(${Math.max(8,left)}px,8px)`};
  const hit=svg.querySelector('.hit');hit.addEventListener('mousemove',mv);hit.addEventListener('mouseleave',()=>tip.hidden=true);hit.addEventListener('touchstart',mv,{passive:true});hit.addEventListener('touchmove',mv,{passive:true});
  hit.addEventListener('click',e=>{const b=svg.getBoundingClientRect();const i=Math.max(0,Math.min(11,Math.floor(((e.clientX-b.left)*(W/b.width)-4)/bw)));if(e.pointerType==='mouse'||!e.pointerType){S.cfMonth=data[i].m;S.cfView='month';S.animTab=null;renderView()}});
}
const CF_BAR={both:['Thu & chi','Thu & chi cộng dồn'],expense:['Chi','Chi theo ngày'],income:['Thu','Thu theo ngày']};
const cfBar=()=>CF_BAR[S.cfBar]?S.cfBar:'both';
const CF_COL={income:'#3ECF8E',expense:'#F87171'};
function drawCfBars(){
  const svg=$('#cfbars');if(!svg)return;const W=svg.clientWidth||600,H=svg.clientHeight||220;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const mode=cfBar(),m=S.cfMonth,dim=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),all=cfFiltered(m);
  let ci=0,ce=0;const td=today();
  const per=Array.from({length:dim},(_,i)=>{const d=m+'-'+String(i+1).padStart(2,'0');const l=all.filter(x=>x.day===d);
    const inc=cfSum(l,'income'),exp=cfSum(l,'expense');ci+=inc;ce+=exp;return {d,inc,exp,ci,ce,l}});
  // stop cumulative lines at today if this month is the current month
  const last=ym(td)===m?Math.max(0,+td.slice(8)-1):dim-1;
  const pt=22,pb=22,bw=(W-8)/dim,ph=H-pt-pb;
  const val=p=>mode==='income'?p.inc:mode==='expense'?p.exp:Math.max(p.ci,p.ce);
  const niceUp=v=>{const e=10**Math.floor(Math.log10(v));return [1,1.2,1.5,2,2.5,3,4,5,6,8,10].map(k=>k*e).find(k=>k>=v)};
  const mx=mode==='both'?niceUp(Math.max(1,...per.map(val))*1.1):Math.max(1,...per.map(val));const has=per.some(p=>val(p)>0);
  let g='',lab='';for(let j=0;j<=2;j++){const v=mx*j/2,y=pt+(1-j/2)*ph;g+=`<line x1="4" x2="${W-4}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".1"/>`;if(j&&has)lab+=`<text x="${W-6}" y="${y-6}" text-anchor="end" font-size="11" fill="currentColor" opacity=".8" paint-order="stroke" stroke="var(--card)" stroke-width="3">${esc(vnd(v))}</text>`}
  const X=i=>4+i*bw+bw/2,Y=v=>pt+(1-v/mx)*ph;
  if(mode==='both'){
    const pts=k=>per.slice(0,last+1).map((p,i)=>`${X(i).toFixed(1)},${Y(p[k]).toFixed(1)}`);
    const area=k=>{const a=pts(k);return a.length?`M${X(0).toFixed(1)},${Y(0)} L${a.join(' L')} L${X(last).toFixed(1)},${Y(0)} Z`:''};
    g+=`<path d="${area('ci')}" fill="${CF_COL.income}" opacity=".10"/><path d="${area('ce')}" fill="${CF_COL.expense}" opacity=".10"/>`;
    g+=`<polyline points="${pts('ci').join(' ')}" fill="none" stroke="${CF_COL.income}" stroke-width="2.25" stroke-linejoin="round"/>`;
    g+=`<polyline points="${pts('ce').join(' ')}" fill="none" stroke="${CF_COL.expense}" stroke-width="2.25" stroke-linejoin="round"/>`;
    const e=per[last];if(has){
      const yi=Y(e.ci),ye=Y(e.ce);let ly1=yi-8,ly2=ye-8;if(Math.abs(ly1-ly2)<16){if(ly1<=ly2)ly2=ly1+16;else ly1=ly2+16}
      const ax=X(last);const anc=X(last)>W*.4?'end':'start';const dx=anc==='end'?-10:10;
      g+=`<circle cx="${X(last)}" cy="${yi}" r="3.5" fill="${CF_COL.income}"/><circle cx="${X(last)}" cy="${ye}" r="3.5" fill="${CF_COL.expense}"/>`;
      lab+=`<text x="${ax+dx}" y="${ly1}" text-anchor="${anc}" font-size="11.5" font-weight="600" fill="${CF_COL.income}" paint-order="stroke" stroke="var(--card)" stroke-width="3">Thu ${esc(vnd(e.ci))}</text><text x="${ax+dx}" y="${ly2+(ly2>ye?14:0)}" text-anchor="${anc}" font-size="11.5" font-weight="600" fill="${CF_COL.expense}" paint-order="stroke" stroke="var(--card)" stroke-width="3">Chi ${esc(vnd(e.ce))}</text>`}
  }else{
    const col=CF_COL[mode];
    per.forEach((p,i)=>{const v=mode==='income'?p.inc:p.exp,h=v/mx*ph,x=4+i*bw;g+=`<rect class="bar-d" x="${(x+bw*.18).toFixed(1)}" y="${(H-pb-h).toFixed(1)}" width="${Math.max(1,bw*.64).toFixed(1)}" height="${Math.max(v?2:0,h).toFixed(1)}" rx="2" fill="${p.d===td?'var(--pri)':col}" opacity="${v?.9:0}"/>`});
  }
  per.forEach((p,i)=>{if(i===0||(i+1)%5===0)g+=`<text x="${X(i).toFixed(1)}" y="${H-6}" font-size="11" fill="currentColor" opacity=".6" text-anchor="middle">${i+1}</text>`});
  svg.innerHTML=g+lab+`<line class="cfcur" x1="0" x2="0" y1="${pt}" y2="${H-pb}" stroke="currentColor" opacity="0" stroke-dasharray="3 3"/><rect class="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;
  const tip=svg.parentElement.querySelector('.ctip'),cur=svg.querySelector('.cfcur');
  const row=(c,l,v,sub)=>`<div class="tr${sub?' sub':''}"><i style="background:${c}"></i><span>${esc(l)}</span><b class="num">${esc(v)}</b></div>`;
  const mv=e=>{const b=svg.getBoundingClientRect();const x=((e.touches?e.touches[0].clientX:e.clientX)-b.left)*(W/b.width);const i=Math.max(0,Math.min(dim-1,Math.floor((x-4)/bw)));const p=per[i];
    const kinds=mode==='both'?['income','expense']:[mode];let h=`<div class="tt">${esc(dParse(p.d).toLocaleDateString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit'}))}</div>`;
    for(const k of kinds){const cats={};for(const t of p.l.filter(t=>t.kind===k))cats[t.category||'Khác']=(cats[t.category||'Khác']||0)+(+t.amount||0);
      h+=row(CF_COL[k],(k==='income'?'Thu':'Chi')+' trong ngày',vnd(k==='income'?p.inc:p.exp));
      if(mode!=='both')h+=Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([c,v])=>row(catColor(k,c),c,vnd(v),1)).join('')}
    if(mode==='both'&&i<=last)h+=`<div style="border-top:1px solid var(--line);margin:6px 0 4px"></div>`+row(CF_COL.income,'Thu cộng dồn',vnd(p.ci))+row(CF_COL.expense,'Chi cộng dồn',vnd(p.ce))+row('var(--mute)','Còn lại',(p.ci-p.ce<0?'−':'+')+vnd(Math.abs(p.ci-p.ce)));
    tip.innerHTML=h;cur.setAttribute('x1',X(i));cur.setAttribute('x2',X(i));cur.setAttribute('opacity',mode==='both'?'.35':'0');
    tip.hidden=false;const host=tip.parentElement.getBoundingClientRect();const px=b.left-host.left+X(i)*(b.width/W);const tw=tip.offsetWidth;let left=px+12;if(left+tw>host.width-8)left=px-tw-12;tip.style.transform=`translate(${Math.max(8,left)}px,8px)`};
  const hit=svg.querySelector('.hit');hit.addEventListener('mousemove',mv);hit.addEventListener('mouseleave',()=>{tip.hidden=true;cur.setAttribute('opacity','0')});hit.addEventListener('touchstart',mv,{passive:true});hit.addEventListener('touchmove',mv,{passive:true});
}

/* ================= VÀNG ================= */
const GOLD_PRODUCTS=[['N24K','Vàng nhẫn PNJ 9999'],['SJC','Vàng miếng SJC'],['SJC_RING','Vàng nhẫn SJC 9999'],['24K','Nữ trang PNJ 9999'],['BTMC_RING','Vàng nhẫn Bảo Tín Minh Châu'],['DOJI_RING','Vàng nhẫn DOJI Hưng Thịnh Vượng'],['PQ_RING','Vàng nhẫn Phú Quý 9999']];
const goldManualRows=()=>(S.goldManual||[]).map(m=>({id:'M_'+m.id,mid:m.id,name:m.name,brand:'Thủ công',group:'gold',buy:+m.buy,sell:m.sell!=null?+m.sell:null,at:m.updated_at,manual:1}));
const goldRows=()=>Object.values(S.prices.gold||{}).concat(goldManualRows());
const goldPx=k=>goldRows().find(r=>r.id===k)||null; // {buy,sell}
const goldProdName=k=>goldPx(k)?.name||(GOLD_PRODUCTS.find(p=>p[0]===k)||[k,k])[1];
function goldOptions(sel){const rows=goldRows().filter(r=>r.group==='gold');const list=rows.length?rows:GOLD_PRODUCTS.map(([id,name])=>({id,name,brand:''}));
  if(sel&&!list.some(r=>r.id===sel))list.push({id:sel,name:goldProdName(sel),brand:''});
  const by={};for(const r of list)(by[r.brand||'Khác']=by[r.brand||'Khác']||[]).push(r);
  return Object.entries(by).map(([b,l])=>`<optgroup label="${esc(b)}">${l.map(r=>`<option value="${esc(r.id)}" ${r.id===sel?'selected':''}>${esc(r.name)}${r.buy?' · '+esc(vnd(r.buy)):''}</option>`).join('')}</optgroup>`).join('')}
const goldNow=l=>{const p=goldPx(l.product);return p?.buy||+l.buy_price||0};
const goldLive=()=>S.gold.filter(l=>l.status==='holding');
const nfQ=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:3});
const chi=q=>nfQ.format(+q||0)+' chỉ';
function goldSum(list){let q=0,c=0,v=0;for(const l of list){q+=+l.qty;c+=l.qty*l.buy_price;v+=l.qty*goldNow(l)}return {q,c,v,pl:v-c}}
function goldInvestValue(){return goldSum(goldLive().filter(l=>l.purpose==='invest')).v}

const GDB={
  async save(l,old){
    const row={purpose:l.purpose,product:l.product,name:l.name||null,qty:l.qty,buy_price:l.buy_price,buy_day:l.buy_day,shop:l.shop||null,note:l.note||null,status:l.status||'holding',sell_price:l.sell_price??null,sell_day:l.sell_day||null};
    if(S.mode==='cloud'){const q=old?S.sb.from('gold_lots').update(row).eq('id',old.id):S.sb.from('gold_lots').insert({...row,user_id:S.user.id});
      const {data,error}=await q.select().single();if(error)throw error;return data}
    return {...row,id:old?old.id:uid(),created_at:old?.created_at||new Date().toISOString()}},
  async del(id){if(S.mode==='cloud'){const {error}=await S.sb.from('gold_lots').delete().eq('id',id);if(error)throw error}}
};
async function goldAdjustBank(accId,delta,title){
  const a=S.assets.find(x=>x.id===accId);if(!a||!delta)return;
  a.amount=(+a.amount||0)+delta;Object.assign(a,await DB.saveAsset(a));await DB.addLog({asset_id:a.id,action:'update',title,delta});
}

const goldFav=()=>{try{return JSON.parse(localStorage.getItem('sts.goldFav'))||['SJC','N24K','SJC_RING','BTMC_RING']}catch{return ['SJC','N24K']}};
function goldStatsHTML(){
  const sc=S.goldScope||'all';const list=goldLive().filter(l=>sc==='all'||l.purpose===sc);const g=goldSum(list);
  const n=S.gold.filter(l=>sc==='all'||l.purpose===sc).length;const last=S.gold.filter(l=>sc==='all'||l.purpose===sc).map(l=>l.buy_day).sort().pop();
  const pc=g.c?g.pl/g.c*100:0;
  const tile=(ic,l,v,sub)=>`<div class="gtile"><span class="gtl">${icon(ic)}${l}</span><b class="num">${v}</b>${sub?`<small class="num">${sub}</small>`:''}</div>`;
  return `<div class="card pc gstat"><div class="dhead"><span class="ic">${icon('gold')}</span><span class="lbl">Thống kê vàng đang giữ</span>
      <div class="chips gscope">${[['all','Tất cả'],['invest','Đầu tư'],['reserved','Để dành']].map(([k,l])=>`<button type="button" data-goldscope="${k}" aria-pressed="${sc===k}">${l}</button>`).join('')}</div></div>
    <div class="gtiles">${tile('wallet','Tổng chi phí',esc(vnd(g.c)),g.q?'TB/chỉ: '+esc(vnd(g.c/g.q)):'')}${tile('bank','Giá trị hiện tại',esc(vnd(g.v)),g.q?'TB/chỉ: '+esc(vnd(g.v/g.q)):'theo giá tiệm mua lại')}
      ${tile('gold','Tổng số lượng',esc(chi(g.q)),g.q>=10?'= '+esc(nfQ.format(g.q/10))+' lượng':'')}${tile('history','Tích luỹ',n+' lần',last?'gần nhất '+esc(dFmt(last)):'')}
    <div class="gpl gtile ${g.pl>=0?'up':'down'}"><span class="gtl">${g.pl>=0?'↑ Lãi':'↓ Lỗ'}</span><b class="num">${esc(sgn(g.pl))}</b><span class="gpill">${esc((pc>=0?'+':'')+nf2.format(pc))}%</span></div></div>
    ${sc!=='invest'&&goldLive().some(l=>l.purpose==='reserved')?'<p class="hint" style="margin:0">Vàng để dành có trong thống kê này nhưng không cộng vào Tổng tài sản.</p>':''}</div>`;
}
function goldBoardHTML(){
  const tab=S.goldTab||'gold';const fav=goldFav();const rows=goldRows().filter(r=>r.group===tab);
  rows.sort((a,b)=>(fav.includes(b.id)-fav.includes(a.id))||((b.sell||b.buy||0)-(a.sell||a.buy||0)));
  const ats=goldRows().filter(r=>!r.manual).map(r=>r.at).filter(Boolean);
  let body;
  if(tab==='world'){const f=fx();const per=(usd,g)=>usd*f*g/31.1035;
    const sjc=goldPx('SJC');
    body=rows.length?`<table class="gtab"><thead><tr><th>Tên</th><th class="r">USD/ounce</th><th class="r">Quy đổi</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.name)}</td><td class="r num">${esc(nf2.format(r.usd))}</td><td class="r num">${esc(vnd(per(r.usd,r.id==='XAU'?3.75:37.5)))}<small>/${r.id==='XAU'?'chỉ':'lượng'}</small></td></tr>`).join('')}</tbody></table>
      ${sjc&&goldPx('XAU')?(()=>{const w=per(goldPx('XAU').usd,3.75),d=sjc.sell-w;return `<p class="hint">Vàng miếng SJC (bán ra) đang ${d>=0?'cao':'thấp'} hơn giá thế giới quy đổi <b>${esc(vnd(Math.abs(d)))}/chỉ</b> (${esc(nf2.format(Math.abs(d)/w*100))}%). Quy đổi theo tỷ giá ${esc(nf.format(f))} ₫/USD, chưa gồm thuế phí.</p>`})():''}`:'<p class="hint">Chưa lấy được giá thế giới.</p>';
  }else body=rows.length||tab==='gold'?`<div class="gtwrap"><table class="gtab gtab2"><thead><tr><th class="c" aria-label="Yêu thích">★</th><th>Sản phẩm</th><th>Thương hiệu</th><th class="r">Mua vào</th><th class="r">Bán ra</th><th class="r">Chênh lệch</th><th class="r">Thay đổi</th></tr></thead><tbody>${rows.map(r=>`<tr class="${fav.includes(r.id)?'fav':''}"><td class="c"><button type="button" class="gstar" data-goldfav="${esc(r.id)}" aria-pressed="${fav.includes(r.id)}" aria-label="Đánh dấu yêu thích">${fav.includes(r.id)?'★':'☆'}</button></td>
        <td><b>${esc(r.name)}</b>${r.manual?` <button class="linkbtn" type="button" data-gman="${r.mid}">Sửa</button>`:''}</td><td class="mute">${esc(r.brand)}${r.unit?' · '+esc(r.unit):''}${r.manual&&r.at?' · '+esc(dFmt(String(r.at).slice(0,10))):''}</td>
        <td class="r num down">${r.buy?esc(vnd(r.buy)):'—'}</td><td class="r num up">${r.sell?esc(vnd(r.sell)):'—'}</td><td class="r num mute">${r.buy&&r.sell?esc(vnd(r.sell-r.buy)):'—'}</td>
        <td class="r num ${r.chg>0?'up':r.chg<0?'down':'mute'}">${r.chg?(r.chg>0?'▲ ':'▼ ')+esc(vnd(Math.abs(r.chg))):'—'}</td></tr>`).join('')}</tbody></table></div>
        ${tab==='gold'?`<button class="btn sm gaddman" type="button" data-gman="">${icon('plus')}Thêm giá vàng thủ công (tiệm quen)</button>`:''}`:'<p class="hint">Chưa lấy được giá bạc trong nước (nguồn Bảo Tín Minh Châu đang không phản hồi máy chủ). Tạm xem giá bạc thế giới quy đổi ở tab Thế giới.</p>';
  return `<div class="card pc gboard"><div class="dhead"><span class="ic">${icon('stock')}</span><span class="lbl">Bảng giá ${tab==='gold'?'vàng · VND/chỉ':tab==='silver'?'bạc':'thế giới'}${S.prices.at?` <span class="mute">· cập nhật ${esc(new Date(S.prices.at).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}))}</span>`:''}</span>
    <div class="chips gtabs">${[['gold','Giá vàng'],['silver','Giá bạc'],['world','Thế giới']].map(([k,l])=>`<button type="button" data-goldtab="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</div>
</div>
    ${body}<p class="hint" style="margin:0">Mua vào = giá tiệm mua lại của bạn · Bán ra = giá bạn phải trả khi mua. Nguồn: SJC, PNJ, vang.today (DOJI, Phú Quý, Bảo Tín Mạnh Hải), gold-api.</p></div>`;
}
function viewGold(){
  const inv=goldLive().filter(l=>l.purpose==='invest'),res=goldLive().filter(l=>l.purpose==='reserved');
  const closed=S.gold.filter(l=>l.status!=='holding').sort((a,b)=>(b.sell_day||'')<(a.sell_day||'')?-1:1);
  const realized=closed.filter(l=>l.status==='sold').reduce((s,l)=>s+l.qty*((+l.sell_price||0)-l.buy_price),0);
  const plSpan=(pl,c)=>`<span class="${cls(pl)}">${esc(sgn(pl))}${c?` (${esc(pct(pl/c*100))})`:''}</span>`;
  const row=l=>{const now=goldNow(l),c=l.qty*l.buy_price,v=l.qty*now,pl=v-c;
    return `<li class="glot"><span class="gic">${icon('gold')}</span><span class="gmid"><b>${esc(l.name||goldProdName(l.product))}</b><small>${esc(chi(l.qty))} · mua ${esc(vnd(+l.buy_price))}/chỉ · ${esc(dFmt(l.buy_day))}${l.shop?' · '+esc(l.shop):''}</small><small>Tính giá theo: ${esc(goldProdName(l.product))}</small>${l.note?`<small class="gnote">${esc(l.note)}</small>`:''}</span>
      <span class="gval"><b class="num">${esc(vnd(v))}</b><small>${plSpan(pl,c)}</small></span>
      <span class="gact"><button class="btn sm" type="button" data-goldedit="${l.id}">Sửa</button>${l.purpose==='invest'?`<button class="btn sm" type="button" data-goldsell="${l.id}">Bán</button>`:`<button class="btn sm" type="button" data-goldgive="${l.id}">Đã trao</button>`}</span></li>`};
  const sec=(title,sub,list,purpose)=>{const g=goldSum(list);return `<div class="card pc gsec"><div class="dhead"><span class="ic">${icon('gold')}</span><span class="lbl">${title}${g.q?' · '+esc(chi(g.q)):''}</span><span class="mute gsub">${sub}</span></div>
    ${list.length?`<ul class="glist">${list.map(row).join('')}</ul>`:`<p class="hint">${purpose==='invest'?'Chưa có vàng đầu tư. Ghi mỗi lần mua để theo dõi giá vốn và lời/lỗ.':'Chưa có. Vàng mua cho việc riêng (cưới hỏi, quà…) để ở đây: có theo dõi giá trị nhưng không cộng vào tài sản.'}</p>`}
    <button class="linkbtn" type="button" data-goldadd="${purpose}">${icon('plus')}Thêm ${purpose==='invest'?'vàng đầu tư':'vàng để dành'}</button></div>`};
  const hist=closed.length?`<h3 class="sec">Đã bán / đã trao</h3><div class="card pc"><ul class="glist">${closed.map(l=>`<li class="glot off"><span class="gic">${icon('gold')}</span><span class="gmid"><b>${esc(l.name||goldProdName(l.product))}</b><small>${esc(chi(l.qty))} · mua ${esc(vnd(+l.buy_price))}/chỉ · ${l.status==='sold'?'bán '+esc(vnd(+l.sell_price||0))+'/chỉ':'đã trao'} · ${esc(dFmt(l.sell_day||l.buy_day))}</small></span><span class="gval">${l.status==='sold'?`<small>${plSpan(l.qty*((+l.sell_price||0)-l.buy_price),l.qty*l.buy_price)}</small>`:'<small class="mute">Đã trao</small>'}</span><span class="gact"><button class="btn sm" type="button" data-goldedit="${l.id}">Sửa</button></span></li>`).join('')}</ul>${realized?`<p class="hint">Lời/lỗ đã chốt khi bán: ${plSpan(realized,0)}</p>`:''}</div>`:'';
  return `<div class="vhead"><h2>Vàng</h2><button class="btn dark" type="button" data-goldadd="invest">${icon('plus')}Mua vàng</button></div>
    ${goldStatsHTML()}
    ${goldBoardHTML()}
    <div class="duo gduo">${sec('Đầu tư','Tính vào tổng tài sản',inv,'invest')}${sec('Để dành','Chỉ theo dõi',res,'reserved')}</div>${hist}`;
}
/* --- giá vàng thủ công --- */
const GMDB={
  async save(m,old){const row={name:m.name,buy:m.buy,sell:m.sell||null,updated_at:new Date().toISOString()};
    if(S.mode==='cloud'){const q=old?S.sb.from('gold_manual').update(row).eq('id',old.id):S.sb.from('gold_manual').insert({...row,user_id:S.user.id});const {data,error}=await q.select().single();if(error)throw error;return data}
    return {...row,id:old?old.id:uid()}},
  async del(id){if(S.mode==='cloud'){const {error}=await S.sb.from('gold_manual').delete().eq('id',id);if(error)throw error}}
};
function openGman(id){
  const x=id?S.goldManual.find(m=>m.id===id):null;
  $('#frm').innerHTML=`<h3>${x?'Sửa giá thủ công':'Thêm giá vàng thủ công'}</h3><p class="mute" style="margin:0;font-size:14px">Dùng cho tiệm vàng không có trong bảng (VD: tiệm quen ở địa phương). Giá 1 chỉ, cập nhật tay khi cần.</p>
    ${F('name','Tên','text',x?.name||'','required placeholder="VD: Nhẫn 9999 Kim Tài Ngọc" autocomplete="off"')}
    <div class="g2">${F('buy','Giá tiệm mua vào (1 chỉ)','money',x?.buy??'','required')}${F('sell','Giá tiệm bán ra (1 chỉ)','money',x?.sell??'')}</div>
    <p class="hint" id="frmErr"></p>
    <div class="row">${x?'<button class="btn danger" type="button" id="btnGmanDel">Xoá</button>':''}<span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">Lưu</button></div>`;
  Object.assign($('#frm').dataset,{mode:'gman',id:id||''});if(!$('#dlg').open)$('#dlg').showModal();
}
async function submitGman(){
  const f=$('#frm'),fd=new FormData(f),err=$('#frmErr');const old=f.dataset.id?S.goldManual.find(m=>m.id===f.dataset.id):null;
  const m={name:String(fd.get('name')||'').trim(),buy:numIn('buy'),sell:numIn('sell')||null};
  if(!m.name||!(m.buy>0)){err.textContent='Nhập tên và giá mua vào.';return}
  try{const saved=await GMDB.save(m,old);if(old)Object.assign(old,saved);else S.goldManual.push(saved);lsSave();$('#dlg').close();S.animTab=null;render();ok('Đã lưu giá '+m.name+'.')}
  catch(ex){err.textContent='Lỗi: '+(ex.message||ex)}
}
async function gmanDelete(){
  const b=$('#btnGmanDel');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Bấm lần nữa để xoá';return}
  const id=$('#frm').dataset.id;try{await GMDB.del(id);S.goldManual=S.goldManual.filter(m=>m.id!==id);lsSave();$('#dlg').close();S.animTab=null;render();ok('Đã xoá giá thủ công.')}catch(ex){$('#frmErr').textContent='Lỗi: '+(ex.message||ex)}
}

function openGold(id,purpose){
  const x=id?S.gold.find(l=>l.id===id):null;const p=x?x.purpose:(purpose||'invest');const prod=x?.product||'N24K';
  const px=goldPx(prod);const bl=banks();
  $('#frm').innerHTML=`<h3>${x?'Sửa vàng':'Ghi mua vàng'}</h3>
    <div class="seg" role="radiogroup" aria-label="Mục đích">${[['invest','Đầu tư · tính vào tài sản'],['reserved','Để dành · chỉ theo dõi']].map(([k,l])=>`<label><input type="radio" name="purpose" value="${k}" ${k===p?'checked':''}><span>${l}</span></label>`).join('')}</div>
    <div class="g2"><label class="field">Tính giá theo<select name="product" id="f_product">${goldOptions(prod)}</select></label>
      ${F('name','Tên (tuỳ chọn)','text',x?.name||'','placeholder="VD: Nhẫn trơn 1 chỉ x2" autocomplete="off"')}</div>
    <div class="g2">${F('qty','Khối lượng (chỉ)','decimal',x?.qty??'','required')}${F('buy_price','Giá mua 1 chỉ','money',x?.buy_price??(px?.sell||''),'required')}</div>
    <div class="g2">${F('buy_day','Ngày mua','date',x?.buy_day||today(),'required')}${F('shop','Tiệm vàng (tuỳ chọn)','text',x?.shop||'','autocomplete="off"')}</div>
    ${F('note','Ghi chú (tuỳ chọn)','text',x?.note||'','placeholder="VD: vàng cưới, ba mẹ trao" autocomplete="off"')}
    ${x?'':`<label class="field">Trừ tiền từ tài khoản<select name="pay_acc"><option value="">Không trừ (đã trả trước đó / đã đối soát)</option>${bl.map(b=>`<option value="${esc(b.id)}">${esc(b.name)} · ${esc(vnd(+b.amount||0))}</option>`).join('')}</select></label>`}
    <p class="hint" id="goldCalc"></p><p class="hint" id="frmErr"></p>
    <div class="row">${x?`<button class="btn danger" type="button" id="btnGoldDel">Xoá</button>`:''}<span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">${x?'Lưu':'Ghi'}</button></div>`;
  Object.assign($('#frm').dataset,{mode:'gold',id:id||''});goldCalc();
  if(!$('#dlg').open)$('#dlg').showModal();setTimeout(()=>$('#f_qty')?.focus(),40);
}
function goldCalc(){
  const el=$('#goldCalc');if(!el)return;const f=$('#frm');
  if(f.dataset.mode==='gold'){const q=numIn('qty'),p=numIn('buy_price'),px=goldPx(new FormData(f).get('product'));
    el.innerHTML=q&&p?`Tổng tiền: <b>${esc(vnd(q*p))}</b>${px?` · Nếu bán lại hôm nay: ${esc(vnd(q*px.buy))} (<span class="${cls(q*px.buy-q*p)}">${esc(sgn(q*px.buy-q*p))}</span>)`:''}`:'';}
  if(f.dataset.mode==='goldsell'){const q=numIn('qty'),p=numIn('sell_price');const l=S.gold.find(x=>x.id===f.dataset.id);
    el.innerHTML=q&&p&&l?`Nhận về: <b>${esc(vnd(q*p))}</b> · Lời/lỗ: <span class="${cls(q*(p-l.buy_price))}">${esc(sgn(q*(p-l.buy_price)))}</span>`:''}
}
async function submitGold(){
  const f=$('#frm'),fd=new FormData(f),err=$('#frmErr');const old=f.dataset.id?S.gold.find(l=>l.id===f.dataset.id):null;
  const l={purpose:fd.get('purpose'),product:fd.get('product'),name:String(fd.get('name')||'').trim(),qty:numIn('qty'),buy_price:numIn('buy_price'),buy_day:fd.get('buy_day'),shop:String(fd.get('shop')||'').trim(),note:String(fd.get('note')||'').trim(),status:old?.status||'holding',sell_price:old?.sell_price??null,sell_day:old?.sell_day||null};
  if(!(l.qty>0)){err.textContent='Nhập khối lượng (chỉ) lớn hơn 0.';return}
  if(!(l.buy_price>0)){err.textContent='Nhập giá mua 1 chỉ.';return}
  try{const saved=await GDB.save(l,old);if(old)Object.assign(old,saved);else S.gold.push(saved);
    const pay=fd.get('pay_acc');if(!old&&pay)await goldAdjustBank(pay,-l.qty*l.buy_price,'Mua vàng · '+(l.name||goldProdName(l.product))+' · '+chi(l.qty));
    await DB.addLog({asset_id:null,action:old?'update':'create',title:(old?'Sửa vàng · ':'Mua vàng · ')+(l.name||goldProdName(l.product))+' · '+chi(l.qty)+(l.purpose==='reserved'?' (để dành)':''),delta:l.purpose==='invest'&&!old?l.qty*l.buy_price:0});
    lsSave();$('#dlg').close();S.animTab=null;render();ok((old?'Đã cập nhật ':'Đã ghi ')+chi(l.qty)+' '+(l.name||goldProdName(l.product))+'.')}
  catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}
async function goldDelete(){
  const b=$('#btnGoldDel');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Bấm lần nữa để xoá';return}
  const id=$('#frm').dataset.id;try{await GDB.del(id);S.gold=S.gold.filter(l=>l.id!==id);lsSave();$('#dlg').close();S.animTab=null;render();ok('Đã xoá.')}
  catch(ex){$('#frmErr').textContent='Lỗi khi xoá: '+(ex.message||ex)}
}
function openGoldClose(id,mode){ // mode: sell | give
  const l=S.gold.find(x=>x.id===id);if(!l)return;const px=goldPx(l.product);const bl=banks();const sell=mode==='sell';
  $('#frm').innerHTML=`<h3>${sell?'Bán vàng':'Đánh dấu đã trao'}</h3><p class="mute" style="margin:0;font-size:14px">${esc(l.name||goldProdName(l.product))} · đang giữ ${esc(chi(l.qty))}</p>
    <div class="g2">${F('qty',sell?'Số chỉ bán':'Số chỉ đã trao','decimal',l.qty,'required')}${sell?F('sell_price','Giá bán 1 chỉ','money',px?.buy||'','required'):F('sell_day','Ngày trao','date',today(),'required')}</div>
    ${sell?`<div class="g2">${F('sell_day','Ngày bán','date',today(),'required')}<label class="field">Cộng tiền vào tài khoản<select name="to_acc"><option value="">Không cộng</option>${bl.map(b=>`<option value="${esc(b.id)}">${esc(b.name)}</option>`).join('')}</select></label></div>`:''}
    <p class="hint" id="goldCalc"></p><p class="hint" id="frmErr"></p>
    <div class="row"><span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">${sell?'Ghi bán':'Xác nhận'}</button></div>`;
  Object.assign($('#frm').dataset,{mode:'goldsell',id,act:mode});goldCalc();
  if(!$('#dlg').open)$('#dlg').showModal();
}
async function submitGoldClose(){
  const f=$('#frm'),fd=new FormData(f),err=$('#frmErr');const l=S.gold.find(x=>x.id===f.dataset.id);if(!l)return;const sell=f.dataset.act==='sell';
  const q=numIn('qty'),price=sell?numIn('sell_price'):null,day=fd.get('sell_day');
  if(!(q>0)||q>+l.qty+1e-9){err.textContent='Số chỉ phải lớn hơn 0 và không quá '+chi(l.qty)+'.';return}
  if(sell&&!(price>0)){err.textContent='Nhập giá bán 1 chỉ.';return}
  try{const st=sell?'sold':'given';
    if(q<+l.qty-1e-9){ // tách lô
      const part=await GDB.save({...l,qty:q,status:st,sell_price:price,sell_day:day},null);S.gold.push(part);
      Object.assign(l,await GDB.save({...l,qty:+l.qty-q},l));
    }else Object.assign(l,await GDB.save({...l,status:st,sell_price:price,sell_day:day},l));
    const acc=fd.get('to_acc');if(sell&&acc)await goldAdjustBank(acc,q*price,'Bán vàng · '+(l.name||goldProdName(l.product))+' · '+chi(q));
    await DB.addLog({asset_id:null,action:'update',title:(sell?'Bán vàng · ':'Đã trao vàng · ')+(l.name||goldProdName(l.product))+' · '+chi(q),delta:sell&&l.purpose==='invest'?-q*l.buy_price:0});
    lsSave();$('#dlg').close();S.animTab=null;render();ok(sell?'Đã ghi bán '+chi(q)+', lời/lỗ '+sgn(q*(price-l.buy_price))+'.':'Đã đánh dấu trao '+chi(q)+'.')}
  catch(ex){err.textContent='Lỗi: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}

/* ================= NHẬP NHANH · ĐỊNH KỲ · NGÂN SÁCH ================= */
const vnNorm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
const CF_KW={
  expense:{
    'Ăn uống':['an sang','an trua','an toi','an vat','an uong','an com','com','pho','bun','hu tieu','mi quang','banh mi','banh','cafe','ca phe','cf','tra sua','tra da','nuoc uong','nhau','bia','di cho','cho','sieu thi','do an','grabfood','shopeefood','lau','nuong','an'],
    'Đi lại & xăng xe':['xang','do xang','grab','be','xanh sm','taxi','xe om','gui xe','ve xe','sua xe','rua xe','bao duong','thay nhot','phi duong','cau duong','ve tau','xe buyt'],
    'Nhà cửa & hoá đơn':['tien nha','thue nha','tien dien','dien','tien nuoc','internet','wifi','mang','cap quang','gas','tien rac','phi dich vu','chung cu','cuoc dien thoai','4g','dien thoai'],
    'Con cái':['con','hoc phi','sua bot','sua cho con','bim','ta','do choi','nha tre','mau giao'],
    'Gia đình':['bo me','ba me','gui me','gui bo','gia dinh','ong ba','bieu','vo'],
    'Mua sắm':['mua','shopee','lazada','tiki','tiktok shop','quan ao','ao','quan','giay','dep','my pham','do gia dung'],
    'Sức khoẻ':['thuoc','kham','benh vien','nha khoa','rang','vitamin','gym','yoga','bao hiem y te'],
    'Học tập & phát triển':['sach','khoa hoc','hoc','course','udemy','hoc tieng'],
    'Giải trí & du lịch':['phim','xem phim','du lich','karaoke','game','netflix','spotify','youtube premium','khach san','ve may bay','di choi','choi'],
    'Hiếu hỉ & quà':['dam cuoi','dam ma','dam gio','dam hoi','sinh nhat','qua','li xi','lixi','mung','phong bi','tham benh'],
    'Công việc & kinh doanh':['hosting','domain','ten mien','phan mem','ads','quang cao','nhap hang','nguyen lieu','van phong','vps','server','cong cu']},
  income:{
    'Thu nhập công việc':['luong','thu nhap','tien cong','phi dich vu seo','khach tra'],
    'Lợi nhuận kinh doanh':['loi nhuan','doanh thu','ban hang','ban duoc','quan','lai quan'],
    'Lãi cho vay':['lai vay','lai cho vay','tien lai','lai'],
    'Affiliate & MMO':['affiliate','aff','hoa hong','mmo','adsense'],
    'Thưởng & quà':['thuong','li xi','lixi','qua','duoc cho','tang']}};
const CF_INCOME_KW=['luong','thu nhap','thuong','nhan tien','nhan duoc','hoa hong','affiliate','aff','adsense','loi nhuan','doanh thu','ban hang','ban duoc','tien lai','lai vay','lai cho vay','duoc cho','tien ve','khach tra','thu '];
const kwHit=(s,k)=>new RegExp('(^|[^a-z0-9])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^a-z0-9])').test(s);
function cfAccMatch(s){
  const out=[];for(const b of banks()){const n=vnNorm(b.name);const keys=new Set();
    if(/mat|cash/.test(n)){keys.add('tien mat');keys.add('tm');keys.add('cash');keys.add('mat')}
    for(const p of n.match(/\(([^)]+)\)/g)||[])keys.add(p.replace(/[()]/g,'').trim());
    const base=n.replace(/\(.*?\)/g,'').trim();if(base.length>=3)keys.add(base);base.split(/\s+/).filter(w=>w.length>=3&&!/^(bank|ngan|hang|tien)$/.test(w)).forEach(w=>keys.add(w));
    let best=null;for(const k of keys){const m=s.match(new RegExp('(^|[^a-z0-9])('+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^a-z0-9])'));if(m&&(!best||k.length>best.k.length))best={k,i:m.index+m[1].length}}
    if(best)out.push({id:b.id,i:best.i,k:best.k})}
  return out.sort((a,b)=>a.i-b.i)}
function cfQuickParse(text){
  const raw=String(text||'').trim();if(!raw)return null;
  const r={kind:'expense',amount:0,category:'',day:null,daySrc:'',account_id:null,to_account_id:null,note:''};
  const dd=cfParseDay(raw);let rest=raw;if(dd){r.day=dd.day;r.daySrc=dd.src;rest=rest.replace(dd.src,' ')}
  let s=' '+vnNorm(rest)+' ';
  // số tiền: 50k, 1tr5, 2tr500, 1.5tr, 1 triệu, 300 nghìn, 1.500.000, 2 củ, 30 (=30k)
  const am=s.match(/(?:^|[^\d\/])(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?)\s*(k|nghin|ngan|tr|trieu|cu|m|d|dong|vnd)?\s*(\d{1,3})?(?![\d\/])/);
  if(am){let n=parseFloat(am[1].replace(/[.,](?=\d{3}(\D|$))/g,'').replace(',','.'));const u=am[2]||'';
    if(/^(tr|trieu|cu|m)$/.test(u)){n*=1e6;if(am[3])n+=+am[3]*10**(6-am[3].length)}
    else if(/^(k|nghin|ngan)$/.test(u))n*=1e3;
    else if(!u&&n<1000)n*=1e3;
    r.amount=Math.round(n);s=s.replace(am[0],am[0].match(/^[^\d]?/)[0]+' ')}
  const accs=cfAccMatch(s);
  for(const a of accs)s=s.replace(new RegExp('(^|[^a-z0-9])'+a.k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=$|[^a-z0-9])'),'$1 ');
  const isT=/(^|[^a-z])(rut tien|rut|chuyen khoan|chuyen tien|chuyen|nap tien)(?=$|[^a-z])/.test(s);
  const cash=banks().find(b=>/mat|cash/.test(vnNorm(b.name)));
  if(isT&&(accs.length>=2||(/rut/.test(s)&&cash))){r.kind='transfer';r.account_id=accs[0]?.id||null;r.to_account_id=accs[1]?.id||(/rut/.test(s)?cash?.id:null);if(r.to_account_id===r.account_id)r.to_account_id=null}
  else{r.account_id=accs[0]?.id||null;if(CF_INCOME_KW.some(k=>kwHit(s,k.trim())))r.kind='income'}
  // ghi chú = phần còn lại, giữ chữ có dấu từ câu gốc
  let note=rest;if(am){const amRe=new RegExp(am[1].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*[^\\s\\d]{0,5}\\d{0,3}','i');note=note.replace(amRe,' ')}
  for(const a of accs){const w=a.k.split(' ').length;const toks=note.split(/\s+/);for(let i=0;i+w<=toks.length;i++)if(vnNorm(toks.slice(i,i+w).join(' ')).replace(/[^a-z0-9 ]/g,'')===a.k){toks.splice(i,w);break}note=toks.join(' ')}
  note=note.replace(/\b(bằng|bang|từ|tu|qua|vào|vao|sang)\s*$/i,'').replace(/^\s*(chi|tiêu|tieu)\s+/i,'').replace(/\s{2,}/g,' ').trim();
  r.note=note?note[0].toUpperCase()+note.slice(1):'';
  if(r.kind!=='transfer'){
    const nn=vnNorm(r.note);
    const hist=S.cashflows.filter(t=>t.kind===r.kind&&t.note&&vnNorm(t.note.replace(/^\[DEMO\]\s*/,''))===nn).sort((a,b)=>(b.day||'')<(a.day||'')?-1:1)[0];
    const own=Object.keys(Object.fromEntries((CF_CATS[r.kind]||[]))).concat([...new Set(S.cashflows.filter(t=>t.kind===r.kind).map(t=>t.category).filter(Boolean))]);
    const named=own.find(c=>nn&&kwHit(' '+vnNorm(raw)+' ',vnNorm(c)));
    if(named)r.category=named;else if(hist)r.category=hist.category;
    else{let best=null;for(const [c,ks] of Object.entries(CF_KW[r.kind]||{}))for(const k of ks)if(kwHit(' '+nn+' ',k)&&(!best||k.length>best.l))best={c,l:k.length};r.category=best?best.c:''}
    if(!r.account_id&&hist)r.account_id=hist.account_id}
  return r}
function cfQuickPreview(){
  const box=$('#cfQuickPrev'),inp=$('#cfQuick');if(!box||!inp)return;const r=cfQuickParse(inp.value);
  if(!r){box.innerHTML='';box.hidden=true;return}box.hidden=false;
  const defAcc=r.account_id||(r.kind==='expense'&&banks().find(b=>/mặt|cash/i.test(b.name))?.id)||banks()[0]?.id;
  const day=r.day||(today()<cfStart()?cfStart():today());
  const chip=(t,c='')=>`<span class="qchip ${c}">${t}</span>`;
  box.innerHTML=chip(esc(CF_KIND[r.kind]),r.kind==='income'?'up':r.kind==='expense'?'down':'')+
    (r.amount?chip('<b>'+esc(vnd(r.amount))+'</b>'):chip('Chưa thấy số tiền','warn'))+
    (r.kind!=='transfer'?chip(r.category?`<i style="background:${catColor(r.kind,r.category)}"></i>${esc(r.category)}`:'Danh mục: Khác','mute'):'')+
    chip(esc(dParse(day).toLocaleDateString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit'}))+(r.day?'':' (hôm nay)'))+
    chip(r.kind==='transfer'?esc(accName(r.account_id))+' → '+esc(r.to_account_id?accName(r.to_account_id):'?'):esc(defAcc?accName(defAcc):'Chưa có tài khoản'))+
    (r.note?chip('“'+esc(r.note)+'”','mute'):'')+
    `<button type="button" class="linkbtn" id="btnQuickEdit">Mở form để chỉnh</button>`;
}
function cfQuickKeep(r){
  const defAcc=r.account_id||(r.kind==='expense'&&banks().find(b=>/mặt|cash/i.test(b.name))?.id)||banks()[0]?.id;
  return {kind:r.kind,amount:r.amount?fmtMoney(r.amount):'',day:r.day||(today()<cfStart()?cfStart():today()),account_id:defAcc,to_account_id:r.to_account_id||'',category:r.category||'',note:r.note||'',fromQuick:1,dayFixed:!!r.day}}
async function cfQuickGo(edit){
  const inp=$('#cfQuick');if(!inp)return;const r=cfQuickParse(inp.value);if(!r)return;const k=cfQuickKeep(r);
  const okT=r.kind!=='transfer'||(k.account_id&&k.to_account_id&&k.account_id!==k.to_account_id);
  if(edit||!r.amount||!k.account_id||k.day<cfStart()||!okT){openCf(r.kind,null,k);return}
  const t={day:k.day,kind:r.kind,amount:r.amount,category:r.kind==='transfer'?null:(r.category||'Khác'),account_id:k.account_id,to_account_id:r.kind==='transfer'?k.to_account_id:null,scope:'personal',note:r.note||null,recurring_id:null};
  const btn=$('#btnQuickGo');if(btn)btn.disabled=true;
  try{const saved=await CFDB.save(t,null);S.cashflows.push(saved);
    await DB.addLog({asset_id:t.account_id,action:'create',title:CF_KIND[t.kind]+' · '+(t.category||accName(t.account_id)+' → '+accName(t.to_account_id))+(t.note?' · '+t.note:''),delta:t.kind==='income'?t.amount:t.kind==='expense'?-t.amount:0});
    lsSave();S.cfMonth=ym(t.day);S.animTab=null;render();setTimeout(()=>$('#cfQuick')?.focus(),30);
    toast(`<span>Đã ghi ${esc(CF_KIND[t.kind].toLowerCase())} <b>${esc(vnd(t.amount))}</b>${t.category?' · '+esc(t.category):''} · ${esc(dFmt(t.day))}</span><button class="btn sm" type="button" data-undocf="${saved.id}">Hoàn tác</button>`);
    clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').hidden=true,8000)}
  catch(e){fail('Chưa ghi được: '+(e.message||e));if(btn)btn.disabled=false}
}

/* --- dữ liệu định kỳ & ngân sách --- */
const PDB={
  async saveRule(r,old){
    const row={kind:r.kind,amount:r.amount,category:r.category||null,account_id:r.account_id||null,dom:r.dom,note:r.note||null,active:r.active!==false};
    if(S.mode==='cloud'){const q=old?S.sb.from('cf_recurring').update(row).eq('id',old.id):S.sb.from('cf_recurring').insert({...row,user_id:S.user.id});
      const {data,error}=await q.select().single();if(error)throw error;return data}
    return {...row,id:old?old.id:uid(),created_at:old?.created_at||new Date().toISOString()}},
  async delRule(id){if(S.mode==='cloud'){const {error}=await S.sb.from('cf_recurring').delete().eq('id',id);if(error)throw error}},
  async setBudgets(list){ // list: [{category,amount}] — amount 0 = xoá
    if(S.mode==='cloud'){
      const up=list.filter(b=>b.amount>0).map(b=>({user_id:S.user.id,category:b.category,amount:b.amount,updated_at:new Date().toISOString()}));
      const del=list.filter(b=>!(b.amount>0)).map(b=>b.category);
      if(up.length){const {error}=await S.sb.from('cf_budgets').upsert(up,{onConflict:'user_id,category'});if(error)throw error}
      if(del.length){const {error}=await S.sb.from('cf_budgets').delete().in('category',del);if(error)throw error}}
    for(const b of list){S.budgets=S.budgets.filter(x=>x.category!==b.category);if(b.amount>0)S.budgets.push({category:b.category,amount:b.amount})}}
};
const recDay=(r,m)=>{const dim=new Date(+m.slice(0,4),+m.slice(5),0).getDate();const d=m+'-'+String(Math.min(r.dom,dim)).padStart(2,'0');return d<cfStart()?cfStart():d};
const recDone=(r,m)=>S.cashflows.find(t=>t.recurring_id===r.id&&ym(t.day)===m);
const recLabel=r=>(r.note||r.category||(r.kind==='income'?'Khoản thu':'Khoản chi'));

function cfPlanHTML(m){
  const start=cfStart();if(m<ym(start))return '';
  const list=cfFiltered(m).filter(x=>x.kind==='expense');
  const dim=new Date(+m.slice(0,4),+m.slice(5),0).getDate();const cur=ym(today())===m;const pace=cur?new Date().getDate()/dim:null;
  // ngân sách
  const bud=S.budgets.slice().sort((a,b)=>b.amount-a.amount);
  const spent=c=>list.filter(x=>(x.category||'Khác')===c).reduce((s,x)=>s+(+x.amount||0),0);
  const bar=(v,lim)=>{const p=lim?v/lim:0;const st=p>1?'over':p>=.8?'warn':'ok';
    return `<div class="bbar ${st}"><i style="width:${Math.min(100,p*100).toFixed(1)}%"></i>${pace!=null?`<u style="left:${(pace*100).toFixed(1)}%" title="Mức nên chi tới hôm nay"></u>`:''}</div>`};
  const left=(v,lim)=>v>lim?`<span class="down">Vượt ${esc(vnd(v-lim))}</span>`:`<span class="mute">Còn ${esc(vnd(lim-v))}</span>`;
  let budHTML;
  if(bud.length){
    const tl=bud.reduce((s,b)=>s+ +b.amount,0),ts=bud.reduce((s,b)=>s+spent(b.category),0);
    budHTML=`<div class="btot"><div class="bline"><b>Tổng ngân sách</b><span class="num"><b>${esc(vnd(ts))}</b> <span class="mute">/ ${esc(vnd(tl))}</span></span></div>${bar(ts,tl)}<div class="bsub">${left(ts,tl)}<span class="mute">${esc(nf.format(tl?ts/tl*100:0))}% đã dùng</span></div></div>
      <ul class="blist">${bud.map(b=>{const v=spent(b.category);return `<li><div class="bline"><span class="bname"><i style="background:${catColor('expense',b.category)}"></i>${esc(b.category)}</span><span class="num">${esc(vnd(v))} <span class="mute">/ ${esc(vnd(+b.amount))}</span></span></div>${bar(v,+b.amount)}<div class="bsub">${left(v,+b.amount)}</div></li>`}).join('')}</ul>
      ${pace!=null?`<p class="hint bhint"><u class="paceic"></u>Vạch dọc: mức nên chi tới hôm nay nếu chia đều cả tháng.</p>`:''}`;
  }else budHTML=`<p class="hint">Chưa đặt ngân sách. Đặt hạn mức cho từng danh mục (VD: Ăn uống 6 triệu/tháng) để biết còn được chi bao nhiêu.</p><button class="btn" type="button" id="btnBudget">${icon('plus')}Đặt ngân sách</button>`;
  // định kỳ
  const rules=S.recurring.filter(r=>r.active!==false).sort((a,b)=>a.dom-b.dom);
  let recHTML;
  if(rules.length){
    const due=rules.filter(r=>!recDone(r,m)),done=rules.length-due.length;
    recHTML=`<div class="rsum"><span class="mute">Đã ghi ${done}/${rules.length} khoản</span>${due.length>1?`<button class="btn sm dark" type="button" id="btnRecAll">Ghi tất cả (${due.length})</button>`:''}</div>
      <ul class="rlist">${rules.map(r=>{const d=recDone(r,m);return `<li class="${d?'done':''}"><span class="rdot" style="background:${catColor(r.kind,r.category)}"></span><span class="rmid"><b>${esc(recLabel(r))}</b><small>Ngày ${r.dom} · ${esc(r.account_id?accName(r.account_id):'chưa chọn tài khoản')}${r.note&&r.category?' · '+esc(r.category):''}</small></span><span class="num ${r.kind==='income'?'up':'down'}">${r.kind==='income'?'+':'−'}${esc(vnd(+r.amount))}</span>${d?`<span class="rok">${icon('check')}Đã ghi</span>`:`<button class="btn sm" type="button" data-recgo="${r.id}">Ghi</button>`}</li>`}).join('')}</ul>`;
  }else recHTML=`<p class="hint">Chưa có khoản định kỳ. Thêm tiền nhà, điện nước, học phí, lương… một lần, mỗi tháng chỉ cần bấm xác nhận.</p><button class="btn" type="button" data-recedit="">${icon('plus')}Thêm khoản định kỳ</button>`;
  return `<div class="duo cfplan">
    <div class="card pc"><div class="dhead"><span class="ic">${icon('pie')}</span><span class="lbl">Ngân sách · ${esc(monthName(m))}</span>${bud.length?`<button class="linkbtn mla" type="button" id="btnBudget">Chỉnh</button>`:''}</div>${budHTML}</div>
    <div class="card pc"><div class="dhead"><span class="ic">${icon('calendar')}</span><span class="lbl">Khoản định kỳ · ${esc(monthName(m))}</span>${rules.length||S.recurring.length?`<button class="linkbtn mla" type="button" id="btnRecMgr">Quản lý</button>`:''}</div>${recHTML}</div></div>`;
}

/* --- form ngân sách --- */
function openBudget(){
  const cats=[...new Set(CF_CATS.expense.map(c=>c[0]).concat(S.budgets.map(b=>b.category)).concat(S.cashflows.filter(t=>t.kind==='expense').map(t=>t.category).filter(Boolean)))];
  const get=c=>S.budgets.find(b=>b.category===c)?.amount;
  const m=S.cfMonth||cfDefaultMonth();const pm=addMonth(m,-1);
  const last=c=>cfFiltered(pm).filter(x=>x.kind==='expense'&&(x.category||'Khác')===c).reduce((s,x)=>s+(+x.amount||0),0);
  $('#frm').innerHTML=`<h3>Ngân sách hằng tháng</h3><p class="mute" style="margin:0;font-size:14px">Hạn mức chi cho mỗi danh mục, áp dụng cho mọi tháng. Để trống = không đặt.</p>
    <div class="recs">${cats.map(c=>`<label class="rec"><span class="rdot" style="background:${catColor('expense',c)}"></span><span class="rn"><b>${esc(c)}</b>${last(c)?`<small>Tháng trước chi ${esc(vnd(last(c)))}</small>`:''}</span><input type="text" class="money" inputmode="numeric" name="b_${esc(c)}" data-cat="${esc(c)}" value="${esc(get(c)?fmtMoney(get(c)):'')}" placeholder="—" aria-label="Ngân sách ${esc(c)}"></label>`).join('')}</div>
    <p class="hint" id="budTotal"></p><p class="hint" id="frmErr"></p>
    <div class="row"><span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">Lưu ngân sách</button></div>`;
  Object.assign($('#frm').dataset,{mode:'bud',id:''});budCalc();
  if(!$('#dlg').open)$('#dlg').showModal();
}
function budCalc(){const el=$('#budTotal');if(!el||$('#frm').dataset.mode!=='bud')return;let t=0;$('#frm').querySelectorAll('[data-cat]').forEach(i=>{const v=parseMoney(i.value);if(v>0)t+=v});el.innerHTML=t?`Tổng ngân sách: <b>${esc(vnd(t))}</b>/tháng`:''}
async function submitBudget(){
  const list=[];$('#frm').querySelectorAll('[data-cat]').forEach(i=>{const c=i.dataset.cat,v=parseMoney(i.value)||0;const old=+(S.budgets.find(b=>b.category===c)?.amount||0);if(Math.round(v)!==Math.round(old))list.push({category:c,amount:v>0?v:0})});
  if(!list.length){$('#dlg').close();return}
  try{await PDB.setBudgets(list);lsSave();$('#dlg').close();S.animTab=null;render();ok('Đã lưu ngân sách.')}
  catch(ex){$('#frmErr').textContent='Lỗi: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}

/* --- form khoản định kỳ --- */
function openRule(id,keep){
  const x=id?S.recurring.find(r=>r.id===id):null;const k=keep||{};const kind=k.kind||(x?x.kind:'expense');const bl=banks();
  const acc=k.account_id||(x?x.account_id:bl[0]?.id);const cat=k.category??(x?x.category:'');const cats=CF_CATS[kind]||[];
  $('#frm').innerHTML=`<h3>${x?'Sửa khoản định kỳ':'Thêm khoản định kỳ'}</h3>
    <div class="seg" role="radiogroup" aria-label="Loại">${['expense','income'].map(kd=>`<label><input type="radio" name="kind" value="${kd}" ${kd===kind?'checked':''}><span>${CF_KIND[kd]}</span></label>`).join('')}</div>
    ${F('note','Tên khoản','text',k.note??(x?x.note:''),'required placeholder="VD: Tiền nhà, Học phí, Lương agency…" autocomplete="off"')}
    <label class="field big-amt">Số tiền mỗi tháng<input id="f_amount" name="amount" type="text" class="money" inputmode="numeric" autocomplete="off" required value="${esc(k.amount??(x?fmtMoney(x.amount):''))}" placeholder="0"></label>
    <div class="field"><span>Danh mục</span><div class="catchips">${cats.map(([n,c])=>`<button type="button" class="catchip" data-cfcat="${esc(n)}" aria-pressed="${n===cat}"><i style="background:${c}"></i>${esc(n)}</button>`).join('')}</div>
      <input id="f_category" name="category" type="text" value="${esc(cat)}" placeholder="Hoặc gõ danh mục khác" autocomplete="off"></div>
    <div class="g2"><label class="field">${kind==='income'?'Nhận vào tài khoản':'Chi từ tài khoản'}<select name="account_id" id="f_account_id">${bl.map(b=>`<option value="${esc(b.id)}" ${b.id===acc?'selected':''}>${esc(b.name)}</option>`).join('')}</select></label>
      ${F('dom','Ngày trong tháng','number',k.dom??(x?x.dom:1),'min="1" max="31" required')}</div>
    <label class="check"><input type="checkbox" name="active" ${(k.active??(x?x.active!==false:true))?'checked':''}> Đang dùng</label>
    <p class="hint">Mỗi tháng khoản này hiện trong mục “Khoản định kỳ” để bạn bấm Ghi. Tháng nào ngắn hơn thì lấy ngày cuối tháng.</p><p class="hint" id="frmErr"></p>
    <div class="row">${x?`<button class="btn danger" type="button" id="btnRuleDel">Xoá</button>`:''}<span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">${x?'Lưu':'Thêm'}</button></div>`;
  Object.assign($('#frm').dataset,{mode:'rule',id:id||''});
  if(!$('#dlg').open)$('#dlg').showModal();if(!keep)setTimeout(()=>$('#f_note')?.focus(),40);
}
const ruleKeep=()=>{const fd=new FormData($('#frm'));return {note:fd.get('note'),amount:$('#f_amount')?.value,category:fd.get('category')??'',account_id:fd.get('account_id'),dom:fd.get('dom'),active:!!fd.get('active')}};
async function submitRule(){
  const f=$('#frm'),fd=new FormData(f),err=$('#frmErr');const old=f.dataset.id?S.recurring.find(r=>r.id===f.dataset.id):null;
  const r={kind:fd.get('kind'),amount:numIn('amount'),category:String(fd.get('category')||'').trim()||'Khác',account_id:fd.get('account_id')||null,dom:Math.max(1,Math.min(31,parseInt(fd.get('dom'))||1)),note:String(fd.get('note')||'').trim()||null,active:!!fd.get('active')};
  if(!(r.amount>0)){err.textContent='Nhập số tiền lớn hơn 0.';return}
  if(!r.note){err.textContent='Đặt tên cho khoản định kỳ.';return}
  try{const saved=await PDB.saveRule(r,old);if(old)Object.assign(old,saved);else S.recurring.push(saved);lsSave();$('#dlg').close();S.animTab=null;render();ok((old?'Đã cập nhật ':'Đã thêm ')+'khoản định kỳ “'+r.note+'”.')}
  catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}
async function ruleDelete(){
  const b=$('#btnRuleDel');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Bấm lần nữa để xoá';return}
  const id=$('#frm').dataset.id;
  try{await PDB.delRule(id);S.recurring=S.recurring.filter(r=>r.id!==id);S.cashflows.forEach(t=>{if(t.recurring_id===id)t.recurring_id=null});lsSave();$('#dlg').close();S.animTab=null;render();ok('Đã xoá khoản định kỳ. Các khoản đã ghi trước đó vẫn giữ nguyên.')}
  catch(ex){$('#frmErr').textContent='Lỗi khi xoá: '+(ex.message||ex)}
}
function openRuleMgr(){
  const rules=S.recurring.slice().sort((a,b)=>a.dom-b.dom);
  const tot=k=>rules.filter(r=>r.active!==false&&r.kind===k).reduce((s,r)=>s+ +r.amount,0);
  $('#frm').innerHTML=`<h3>Khoản định kỳ</h3>
    ${rules.length?`<p class="mute" style="margin:0;font-size:14px">Mỗi tháng: thu <b class="up">${esc(vnd(tot('income')))}</b> · chi <b class="down">${esc(vnd(tot('expense')))}</b></p>
    <ul class="rlist mgr">${rules.map(r=>`<li class="${r.active===false?'off':''}"><span class="rdot" style="background:${catColor(r.kind,r.category)}"></span><span class="rmid"><b>${esc(recLabel(r))}</b><small>Ngày ${r.dom} · ${esc(r.category||'')} · ${esc(r.account_id?accName(r.account_id):'—')}${r.active===false?' · đang tắt':''}</small></span><span class="num ${r.kind==='income'?'up':'down'}">${r.kind==='income'?'+':'−'}${esc(vnd(+r.amount))}</span><button class="btn sm" type="button" data-recedit="${r.id}">Sửa</button></li>`).join('')}</ul>`
    :'<p class="hint">Chưa có khoản nào.</p>'}
    <div class="row"><button class="btn" type="button" data-recedit="">${icon('plus')}Thêm khoản</button><span class="sp"></span><button class="btn dark" type="button" id="btnCancel">Xong</button></div>`;
  Object.assign($('#frm').dataset,{mode:'rules',id:''});
  if(!$('#dlg').open)$('#dlg').showModal();
}
function recGo(id){
  const r=S.recurring.find(x=>x.id===id);if(!r)return;const m=S.cfMonth||cfDefaultMonth();
  openCf(r.kind,null,{kind:r.kind,amount:fmtMoney(r.amount),day:recDay(r,m),account_id:r.account_id||banks()[0]?.id,category:r.category||'',note:r.note||'',recurring_id:r.id});
}
async function recAll(btn){
  if(btn.dataset.sure!=='1'){btn.dataset.sure='1';btn.textContent='Bấm lần nữa để ghi';return}
  btn.disabled=true;const m=S.cfMonth||cfDefaultMonth();const due=S.recurring.filter(r=>r.active!==false&&!recDone(r,m)&&r.account_id);let n=0;
  try{for(const r of due){const t={day:recDay(r,m),kind:r.kind,amount:+r.amount,category:r.category||'Khác',account_id:r.account_id,to_account_id:null,scope:'personal',note:r.note||null,recurring_id:r.id};
      const saved=await CFDB.save(t,null);S.cashflows.push(saved);n++;
      await DB.addLog({asset_id:t.account_id,action:'create',title:CF_KIND[t.kind]+' · '+t.category+(t.note?' · '+t.note:'')+' (định kỳ)',delta:t.kind==='income'?t.amount:-t.amount})}
    lsSave();S.animTab=null;render();ok('Đã ghi '+n+' khoản định kỳ của '+monthName(m).toLowerCase()+'.')}
  catch(e){lsSave();render();fail('Ghi được '+n+' khoản, lỗi: '+(e.message||e))}
}

/* --- form --- */
function openCf(kind,id,keep){
  const x=id?S.cashflows.find(t=>t.id===id):null;const k=keep||{};kind=k.kind||(x?x.kind:(kind||'expense'));
  const bl=banks();
  const day=k.day||(x?x.day:(today()<cfStart()?cfStart():today()));
  const acc=k.account_id||(x?x.account_id:(bl.find(b=>/mặt|cash/i.test(b.name))&&kind==='expense'?bl.find(b=>/mặt|cash/i.test(b.name)).id:bl[0]?.id));
  const cat=k.category??(x?x.category:'');const scope=k.scope||(x?x.scope:'personal');
  const opts=(sel,ex)=>bl.filter(b=>b.id!==ex).map(b=>`<option value="${esc(b.id)}" ${b.id===sel?'selected':''}>${esc(b.name)} · ${esc(vnd(+b.amount||0))}</option>`).join('');
  const cats=CF_CATS[kind]||[];
  $('#frm').innerHTML=`<h3>${x?'Sửa khoản':'Ghi thu/chi'}</h3>
    <div class="seg seg3" role="radiogroup" aria-label="Loại">${['expense','income','transfer'].map(kd=>`<label><input type="radio" name="kind" value="${kd}" ${kd===kind?'checked':''}><span>${CF_KIND[kd]}</span></label>`).join('')}</div>
    <label class="field big-amt">Số tiền<input id="f_amount" name="amount" type="text" class="money" inputmode="numeric" autocomplete="off" required value="${esc(k.amount??(x?fmtMoney(x.amount):''))}" placeholder="0"></label>
    ${kind!=='transfer'?`<div class="field"><span>Danh mục</span><div class="catchips">${cats.map(([n,c])=>`<button type="button" class="catchip" data-cfcat="${esc(n)}" aria-pressed="${n===cat}"><i style="background:${c}"></i>${esc(n)}</button>`).join('')}</div>
      <input id="f_category" name="category" type="text" value="${esc(cat)}" placeholder="Hoặc gõ danh mục khác" list="cfcatlist" autocomplete="off"><datalist id="cfcatlist">${[...new Set(S.cashflows.filter(t=>t.kind===kind).map(t=>t.category).filter(Boolean))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>`:''}
    ${kind==='transfer'?`<div class="g2"><label class="field">Từ tài khoản<select name="account_id" id="f_account_id">${opts(acc)}</select></label><label class="field">Đến tài khoản<select name="to_account_id" id="f_to_account_id">${opts(k.to_account_id||(x?x.to_account_id:''),acc)}</select></label></div>`
      :`<label class="field">${kind==='income'?'Nhận vào tài khoản':'Chi từ tài khoản'}<select name="account_id" id="f_account_id">${opts(acc)}</select></label>`}
    ${F('note','Ghi chú (tuỳ chọn)','text',k.note??(x?x.note:''),'placeholder="VD: đổ xăng hôm qua, học phí 15/1…" autocomplete="off"')}
    ${F('day','Ngày','date',day,`required min="${cfStart()}"`)}
    <p class="cfdayhint" id="cfDayHint">Mẹo: gõ “hôm qua”, “15/1”, “thứ 2”… trong ghi chú để tự điền ngày.</p>
    <p class="hint" id="tradeCalc"></p><p class="hint" id="frmErr"></p>
    <div class="row">${x?`<button class="btn danger" type="button" id="btnCfDel">Xoá</button>`:''}<span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">${x?'Lưu':'Ghi'}</button></div>`;
  Object.assign($('#frm').dataset,{mode:'cf',id:id||'',rec:k.recurring_id||(x?.recurring_id)||''});if(!keep||k.fromQuick||k.recurring_id){delete $('#frm').dataset.dayManual;delete $('#frm').dataset.dayAuto}if(k.dayFixed||k.recurring_id)$('#frm').dataset.dayManual='1';
  if(keep&&$('#frm').dataset.dayManual!=='1'&&k.note)cfDetectDay();
  if(!$('#dlg').open)$('#dlg').showModal();
  cfCalc();if(!keep)setTimeout(()=>$('#f_amount')?.focus(),40);
}
function cfKeep(){const f=$('#frm'),fd=new FormData(f);return {amount:$('#f_amount')?.value,day:fd.get('day'),account_id:fd.get('account_id'),to_account_id:fd.get('to_account_id'),category:fd.get('category')??'',scope:fd.get('scope'),note:fd.get('note'),recurring_id:f.dataset.rec||''}}
function cfCalc(){
  const f=$('#frm');if(f.dataset.mode!=='cf')return;const fd=new FormData(f);const kind=fd.get('kind'),amt=numIn('amount');
  const a=S.assets.find(b=>b.id===fd.get('account_id')),b=S.assets.find(b=>b.id===fd.get('to_account_id'));
  const old=f.dataset.id?S.cashflows.find(t=>t.id===f.dataset.id):null;
  const eff=(acc)=>{if(!acc)return 0;let d=0;const ap=(t,s)=>{if(t.kind==='expense'&&t.account_id===acc.id)d-=s*t.amount;if(t.kind==='income'&&t.account_id===acc.id)d+=s*t.amount;if(t.kind==='transfer'){if(t.account_id===acc.id)d-=s*t.amount;if(t.to_account_id===acc.id)d+=s*t.amount}};
    if(old)ap(old,-1);ap({kind,amount:amt,account_id:fd.get('account_id'),to_account_id:fd.get('to_account_id')},1);return d};
  const line=acc=>acc?`${acc.name}: ${vnd(+acc.amount||0)} → ${vnd((+acc.amount||0)+eff(acc))}`:'';
  const txt=[line(a),kind==='transfer'?line(b):''].filter(Boolean).join(' · ');
  const neg=[a,kind==='transfer'?b:null].some(acc=>acc&&(+acc.amount||0)+eff(acc)<0);
  $('#tradeCalc').innerHTML=esc(txt)+(neg?' <span class="down">· số dư sẽ âm, kiểm tra lại hoặc đối soát</span>':'');
}
async function cfApplyLocal(t,sign){
  const adj=(id,d)=>{const a=S.assets.find(x=>x.id===id);if(a)a.amount=(+a.amount||0)+d};
  if(t.kind==='expense')adj(t.account_id,-sign*t.amount);else if(t.kind==='income')adj(t.account_id,sign*t.amount);else{adj(t.account_id,-sign*t.amount);adj(t.to_account_id,sign*t.amount)}
}
async function cfRefreshAccounts(ids){
  ids=[...new Set(ids.filter(Boolean))];if(!ids.length)return;
  if(S.mode==='cloud'){const {data,error}=await S.sb.from('assets').select('*').in('id',ids);if(error)throw error;for(const r of data){const a=S.assets.find(x=>x.id===r.id);if(a)Object.assign(a,r)}}
}
const CFDB={
  async save(t,old){
    if(S.mode==='cloud'){
      const row={...t};delete row.created_at;delete row.updated_at;
      const q=old?S.sb.from('cashflows').update(row).eq('id',old.id):S.sb.from('cashflows').insert({...row,user_id:S.user.id});
      const {data,error}=await q.select().single();if(error)throw error;
      await cfRefreshAccounts([t.account_id,t.to_account_id,old?.account_id,old?.to_account_id]);return data}
    if(old)cfApplyLocal(old,-1);cfApplyLocal(t,1);
    return {...t,id:old?old.id:uid(),created_at:old?.created_at||new Date().toISOString()}},
  async del(t){
    if(S.mode==='cloud'){const {error}=await S.sb.from('cashflows').delete().eq('id',t.id);if(error)throw error;await cfRefreshAccounts([t.account_id,t.to_account_id]);return}
    cfApplyLocal(t,-1)}
};
async function submitCf(){
  const f=$('#frm'),fd=new FormData(f),err=$('#frmErr');const kind=fd.get('kind'),amt=numIn('amount'),day=fd.get('day');
  const old=f.dataset.id?S.cashflows.find(t=>t.id===f.dataset.id):null;
  if(!(amt>0)){err.textContent='Nhập số tiền lớn hơn 0.';return}
  if(!day||day<cfStart()){err.textContent='Sổ thu chi bắt đầu từ '+dFmt(cfStart())+'. Chọn ngày từ đó trở đi (đổi ngày bắt đầu trong Cài đặt nếu cần).';return}
  if(!fd.get('account_id')){err.textContent='Chưa có tài khoản ngân hàng. Thêm ở tab Ngân hàng trước.';return}
  if(kind==='transfer'&&(!fd.get('to_account_id')||fd.get('to_account_id')===fd.get('account_id'))){err.textContent='Chọn tài khoản nhận khác tài khoản chuyển.';return}
  const t={day,kind,amount:amt,category:kind==='transfer'?null:(String(fd.get('category')||'').trim()||'Khác'),account_id:fd.get('account_id'),to_account_id:kind==='transfer'?fd.get('to_account_id'):null,scope:'personal',note:String(fd.get('note')||'').trim()||null,recurring_id:f.dataset.rec||null};
  try{
    f.querySelector('button[type=submit]').disabled=true;
    const saved=await CFDB.save(t,old);
    if(old)Object.assign(old,saved);else S.cashflows.push(saved);
    await DB.addLog({asset_id:t.account_id,action:old?'update':'create',title:(old?'Sửa ':'')+CF_KIND[kind]+' · '+(t.category||accName(t.account_id)+' → '+accName(t.to_account_id))+(t.note?' · '+t.note:''),delta:kind==='income'?amt:kind==='expense'?-amt:0});
    lsSave();$('#dlg').close();S.cfMonth=ym(day);render();
    const a=S.assets.find(x=>x.id===t.account_id);
    ok((old?'Đã cập nhật ':'Đã ghi ')+CF_KIND[kind].toLowerCase()+' '+vnd(amt)+(a?' · '+a.name+' còn '+vnd(+a.amount||0):'')+'.');
  }catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex));const b=f.querySelector('button[type=submit]');if(b)b.disabled=false}
}
async function cfDelete(){
  const b=$('#btnCfDel');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Bấm lần nữa để xoá';return}
  const t=S.cashflows.find(x=>x.id===$('#frm').dataset.id);if(!t)return;
  try{await CFDB.del(t);S.cashflows=S.cashflows.filter(x=>x.id!==t.id);
    await DB.addLog({asset_id:t.account_id,action:'delete',title:CF_KIND[t.kind]+' · '+(t.category||'chuyển khoản'),delta:t.kind==='income'?-t.amount:t.kind==='expense'?+t.amount:0});
    lsSave();$('#dlg').close();render();ok('Đã xoá khoản '+CF_KIND[t.kind].toLowerCase()+' '+vnd(+t.amount)+', số dư đã hoàn lại.')}
  catch(ex){$('#frmErr').textContent='Lỗi khi xoá: '+(ex.message||ex);fail('Chưa xoá được: '+(ex.message||ex))}
}

/* --- đối soát số dư --- */
function openReconcile(){
  const bl=banks();
  $('#frm').innerHTML=`<h3>Đối soát số dư</h3><p class="mute" style="margin:0;font-size:14px">Nhập số dư thật đang có trong từng tài khoản (xem trong app ngân hàng). Phần chênh lệch được điều chỉnh, không tính vào báo cáo thu chi.</p>
    <div class="recs">${bl.map(b=>`<label class="rec">${bankBadge(b)}<span class="rn"><b>${esc(b.name)}</b><small>Trong app: ${esc(vnd(+b.amount||0))}</small></span><input type="text" class="money" inputmode="numeric" name="r_${esc(b.id)}" value="${esc(fmtMoney(+b.amount||0))}" aria-label="Số dư thật ${esc(b.name)}"></label>`).join('')}</div>
    <p class="hint" id="frmErr"></p>
    <div class="row"><span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">Cập nhật số dư</button></div>`;
  Object.assign($('#frm').dataset,{mode:'rec',id:''});
  if(!$('#dlg').open)$('#dlg').showModal();
}
async function submitReconcile(){
  const f=$('#frm');const changes=[];
  for(const b of banks()){const el=f.querySelector(`[name="r_${CSS.escape(b.id)}"]`);if(!el)continue;const v=parseMoney(el.value);if(isNaN(v))continue;const d=v-(+b.amount||0);if(Math.abs(d)>=1)changes.push([b,v,d])}
  if(!changes.length){$('#dlg').close();ok('Số dư đã khớp, không cần điều chỉnh.');return}
  try{for(const [b,v,d] of changes){b.amount=v;Object.assign(b,await DB.saveAsset(b));await DB.addLog({asset_id:b.id,action:'update',title:'Đối soát số dư · '+b.name,delta:d})}
    lsSave();$('#dlg').close();render();ok('Đã đối soát '+changes.length+' tài khoản: '+changes.map(([b,,d])=>b.name.replace(/\s*\(.*\)/,'')+' '+sgn(d)).join(', ')+'.')}
  catch(ex){$('#frmErr').textContent='Lỗi: '+(ex.message||ex);fail('Chưa cập nhật được: '+(ex.message||ex))}
}

/* ---------- settings ---------- */
/* ================= MỤC TIÊU NĂM ================= */
/* Mỗi mục tiêu là một con số + hạn. Tiến độ tự tính từ số liệu trong app, chỉ 'custom' nhập tay. */
const GOAL_KINDS={
  net:{label:'Tổng tài sản',ic:'wallet',c:'#3ECF8E',tl:'Tổng tài sản muốn đạt',desc:'Tài sản thực cuối năm đạt mức bạn đặt. Tính từ mốc đầu năm.'},
  emergency:{label:'Quỹ dự phòng',ic:'bank',c:'#3B82F6',tl:'Số tiền quỹ cần có',desc:'Tiền để riêng trong ngân hàng, đủ sống 3–6 tháng khi có việc gấp.'},
  save:{label:'Tiền để dành',ic:'cashflow',c:'#FACC15',tl:'Số tiền muốn để dành cả năm',desc:'Tổng thu trừ tổng chi trong năm, lấy từ sổ Thu chi.'},
  collect:{label:'Thu hồi nợ',ic:'receivable',c:'#A78BFA',tl:'Số tiền muốn thu về',desc:'Tiền người khác nợ và tiền cho vay giảm được so với đầu năm.'},
  payoff:{label:'Trả bớt nợ',ic:'debt',c:'#F87171',tl:'Số nợ muốn trả bớt',desc:'Số bạn đang nợ giảm được so với đầu năm.'},
  child:{label:'Quỹ cho con',ic:'savings',c:'#22D3EE',tl:'Số dư quỹ muốn đạt',desc:'Số dư quỹ tiết kiệm cho con, tính riêng với tổng tài sản.'},
  invest:{label:'Đầu tư',ic:'stock',c:'#F7931A',tl:'Giá trị danh mục muốn đạt',desc:'Crypto, chứng khoán và vàng đầu tư. Lên xuống theo giá thị trường.'},
  custom:{label:'Mua sắm / khác',ic:'calendar',c:'#F472B6',tl:'Số tiền cần có',desc:'Mua xe, du lịch, học phí… Bạn tự cập nhật số đã có.'}};
/* Nhóm mục tiêu theo "bánh xe cuộc đời". Ngoài tài chính: mỗi mục tiêu là một số đếm được + đơn vị (kind = 'life').
   Mẫu: [tên, đơn vị, mục tiêu cả năm, bước cộng nhanh, có đi từ mốc xuất phát không] */
const GOAL_AREAS={
  finance:{label:'Tài chính',ic:'wallet',c:'#3ECF8E',desc:'Tổng tài sản, quỹ dự phòng, tiền để dành, thu hồi nợ, quỹ cho con, đầu tư.'},
  health:{label:'Sức khoẻ',ic:'heart',c:'#F87171',desc:'Vận động, tập sức mạnh, cân nặng, giấc ngủ, khám định kỳ.',
    note:'Mức khuyến nghị cho người lớn: 150 phút vận động vừa sức và 2 buổi tập sức mạnh mỗi tuần.',
    t:[['Vận động đều','phút',7800,30],['Tập sức mạnh','buổi',104,1],['Cân nặng','kg',null,null,true],['Ngủ đủ 7 tiếng','đêm',250,1],['Khám sức khoẻ tổng quát','lần',1,1]]},
  family:{label:'Gia đình',ic:'home',c:'#22D3EE',desc:'Thời gian cho con, vợ chồng, bố mẹ, chuyến đi cả nhà.',
    t:[['Buổi chơi riêng với con','buổi',52,1],['Buổi hẹn hai vợ chồng','buổi',12,1],['Về thăm bố mẹ','lần',12,1],['Chuyến đi cả nhà','chuyến',2,1]]},
  work:{label:'Công việc',ic:'work',c:'#3B82F6',desc:'Khách hàng, dự án, nguồn thu mới, kỹ năng nghề.',
    t:[['Khách hàng mới','khách',12,1],['Dự án hoàn thành','dự án',4,1],['Nguồn thu mới','nguồn',1,1]]},
  learn:{label:'Học tập',ic:'book',c:'#FACC15',desc:'Đọc sách, khoá học, ngoại ngữ, chứng chỉ.',
    t:[['Đọc sách','cuốn',12,1],['Khoá học hoàn thành','khoá',2,1],['Giờ học ngoại ngữ','giờ',100,1]]},
  fun:{label:'Trải nghiệm',ic:'plane',c:'#F7931A',desc:'Du lịch, sở thích, ngày nghỉ thật sự.',
    t:[['Chuyến du lịch','chuyến',2,1],['Ngày nghỉ không đụng việc','ngày',24,1],['Thử điều mới','lần',4,1]]},
  social:{label:'Bạn bè & cộng đồng',ic:'receivable',c:'#A78BFA',desc:'Gặp bạn bè, giúp đỡ người khác, thiện nguyện.',
    t:[['Gặp bạn thân','lần',12,1],['Hoạt động thiện nguyện','lần',4,1]]}};
const areaOf=g=>GOAL_AREAS[g.area]&&g.kind==='life'?g.area:'finance';
const gLook=g=>g.kind==='life'?{...GOAL_AREAS[areaOf(g)]}:GOAL_KINDS[g.kind];
const nf1=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:1});
const gVal=(g,v)=>g.kind==='life'?nf1.format(v)+' '+(g.unit||''):vnd(v);
const goalIc=(K)=>`<span class="goic" style="color:${K.c};background:color-mix(in srgb,${K.c} 15%,transparent)">${icon(K.ic)}</span>`;
const GOAL_DELTA=['net','invest'],GOAL_DROP=['collect','payoff'];
const goalYear=()=>S.goalYear||(S.goalYear=Math.max(+today().slice(0,4),+cfStart().slice(0,4)));
const goalsOf=y=>S.goals.filter(g=>+g.year===y).sort((a,b)=>Object.keys(GOAL_AREAS).indexOf(areaOf(a))-Object.keys(GOAL_AREAS).indexOf(areaOf(b))||Object.keys(GOAL_KINDS).indexOf(a.kind)-Object.keys(GOAL_KINDS).indexOf(b.kind)||((a.created_at||'')<(b.created_at||'')?-1:1));
const goalPick=(k,s)=>!s?0:k==='net'?+s.total||0:k==='invest'?(+s.crypto||0)+(+s.stock||0)+(+s.gold||0):k==='collect'?(+s.receivable||0)+(+s.loan||0):k==='payoff'?+s.debt||0:k==='child'?+s.savings||0:0;
/* mốc đầu năm và số hiện tại của năm y: năm chưa tới thì cả hai là số trực tiếp */
function goalRef(y){
  const cy=+today().slice(0,4),now=curSnap();
  if(y>cy)return {start:now,end:now};
  const D=yearData(y);return {start:D.start||now,end:y===cy?now:(D.end||now)}}
const goalBank=ids=>live().filter(a=>a.type==='bank'&&(ids||[]).includes(a.id)).reduce((s,a)=>s+valueOf(a),0);
const goalSaved=y=>{const l=S.cashflows.filter(x=>+x.day.slice(0,4)===y);return cfSum(l,'income')-cfSum(l,'expense')};
function goalInfo(g){
  const y=+g.year,k=g.kind,target=+g.target||0,ref=goalRef(y);
  const life=k==='life';
  const auto=['save','custom','emergency','life'].includes(k)?0:goalPick(k,ref.start);
  const base=g.start_value!=null?+g.start_value:auto;
  const now=k==='save'?goalSaved(y):k==='custom'?+g.current||0:life?+(g.current??base):k==='emergency'?goalBank(g.account_ids):goalPick(k,ref.end);
  let done,need; // phần đã làm được / phần phải làm
  if(GOAL_DROP.includes(k)){done=base-now;need=target}
  else if(GOAL_DELTA.includes(k)){done=now-base;need=target-base}
  else if(life){const d=target<base?-1:1;done=(now-base)*d;need=(target-base)*d}
  else{done=now;need=target}
  const p=need>0?done/need:(now>=target?1:0);
  const left=Math.max(0,need-done);
  const t0=dParse(y+'-01-01'),t1=dParse(g.due),t=dParse(today());
  const el=Math.max(0,Math.min(1,(t-t0)/Math.max(864e5,t1-t0)));
  const from=need>0&&!GOAL_DROP.includes(k)&&!GOAL_DELTA.includes(k)&&k!=='save'&&!life?Math.max(0,Math.min(1,base/need)):0;
  const pace=from+(1-from)*el; // tiến độ nên đạt tới hôm nay nếu đi đều
  const a=t>t0?t:t0,ms=t1<a?0:Math.max(1,(t1.getFullYear()-a.getFullYear())*12+t1.getMonth()-a.getMonth()+1);
  const st=p>=1?'done':t<t0?'wait':t>t1?'miss':p>=pace-.03?'ok':'slow';
  return {k,target,base,now,done,need,p,left,pace,ms,st,el}}
const GOAL_ST={done:['Đã đạt','ok'],ok:['Đúng tiến độ','ok'],slow:['Đang chậm','warn'],miss:['Chưa đạt','bad'],wait:['Chưa bắt đầu','']};
const goalPct=i=>nf.format(Math.floor(Math.max(0,i.p)*100))+'%';
const goalBar=(i,c)=>`<div class="bbar gbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.max(0,Math.min(100,Math.floor(i.p*100)))}"><i style="width:${Math.max(0,Math.min(100,i.p*100)).toFixed(1)}%;background:${c}"></i>${i.st==='ok'||i.st==='slow'?`<u style="left:${(i.pace*100).toFixed(1)}%" title="Mức nên đạt tới hôm nay"></u>`:''}</div>`;
function goalCard(g){
  const life=g.kind==='life',K=gLook(g),i=goalInfo(g),[sl,sc]=GOAL_ST[i.st];
  const drop=GOAL_DROP.includes(g.kind),delta=GOAL_DELTA.includes(g.kind);
  const main=drop?`${esc(vnd(Math.max(0,i.done)))} <span class="mute">/ ${esc(vnd(i.target))}</span>`:`${esc(life?nf1.format(i.now):vnd(i.now))} <span class="mute">/ ${esc(gVal(g,i.target))}</span>`;
  const facts=[];
  if(delta)facts.push(['Mốc đầu năm',vnd(i.base)]);
  if(life&&i.base)facts.push(['Xuất phát',gVal(g,i.base)]);
  if(drop)facts.push([g.kind==='collect'?'Chưa thu về':'Đang còn nợ',vnd(i.now)]);
  facts.push([i.p>=1?'Vượt mục tiêu':'Còn thiếu',i.p>=1?gVal(g,Math.max(0,i.done-i.need)):gVal(g,i.left)]);
  facts.push(['Cần mỗi tháng',i.p>=1||!i.ms?'—':gVal(g,i.left/i.ms)]);
  const warn=g.kind==='emergency'&&!(g.account_ids||[]).some(id=>live().some(a=>a.id===id))?'Chưa chọn tài khoản giữ quỹ. Bấm Sửa để chọn.':
    (delta||drop)&&i.done<0?(drop?'Số nợ đang cao hơn đầu năm ':'Đang thấp hơn đầu năm ')+vnd(-i.done)+'.':g.kind==='save'&&i.now<0?'Năm nay đang chi nhiều hơn thu.':'';
  return `<div class="card pc goal"><div class="ghead">${goalIc(K)}<span class="gname"><b>${esc(g.name)}</b><small>${esc(K.label)} · hạn ${esc(dFmt(g.due))}</small></span><span class="badge ${sc}">${sl}</span></div>
    <div class="bline"><span class="num gmain">${main}</span><b class="num">${goalPct(i)}</b></div>${goalBar(i,K.c)}
    <div class="gfacts">${facts.map(([l,v])=>`<div><span class="lbl">${l}</span><b class="num">${esc(v)}</b></div>`).join('')}</div>
    ${warn?`<p class="hint down">${esc(warn)}</p>`:''}${g.note?`<p class="hint">${esc(g.note)}</p>`:''}
    <div class="row">${life&&+g.step?`<button class="btn sm quick" type="button" data-goalstep="${g.id}">+${esc(gVal(g,+g.step))}</button>`:''}<button class="btn sm" type="button" data-goaledit="${g.id}">${g.kind==='custom'||(life&&!+g.step)?'Cập nhật':'Sửa'}</button></div></div>`}
const goalKinds=()=>Object.keys(GOAL_KINDS).filter(k=>k!=='payoff'||live().some(a=>a.type==='debt'));
const goalAvg=l=>l.length?l.reduce((s,g)=>s+Math.max(0,Math.min(1,goalInfo(g).p)),0)/l.length:0;
function viewGoals(){
  const y=goalYear(),l=goalsOf(y),I=l.map(goalInfo),cy=+today().slice(0,4);
  const picks=Object.entries(GOAL_AREAS).map(([k,K])=>`<button type="button" class="gpick" data-goalarea="${k}">${goalIc(K)}<span><b>${K.label}</b><small>${K.desc}</small></span>${icon('plus')}</button>`).join('');
  const secs=Object.entries(GOAL_AREAS).map(([k,K])=>{const gs=l.filter(g=>areaOf(g)===k);return gs.length?`<h3 class="sec garea"><i style="background:${K.c}"></i>${K.label}<span class="mute num">${goalPct({p:goalAvg(gs)})}</span></h3><div class="goals">${gs.map(goalCard).join('')}</div>`:''}).join('');
  const avg=goalAvg(l);
  const el=Math.max(0,Math.min(1,(dParse(today())-dParse(y+'-01-01'))/(dParse(y+'-12-31')-dParse(y+'-01-01'))));
  const good=I.filter(i=>i.st==='ok'||i.st==='done').length;
  return `<div class="vhead cfhead"><h2>Mục tiêu năm</h2>
    <div class="mnav"><button class="iconbtn" type="button" data-goalyr="-1" aria-label="Năm trước" ${y>2026?'':'disabled'}>‹</button><b>Năm ${y}</b><button class="iconbtn" type="button" data-goalyr="1" aria-label="Năm sau" ${y<cy+5?'':'disabled'}>›</button></div>
    <button class="btn dark" type="button" data-goaladd="">${icon('plus')}Thêm</button></div>
  ${l.length?`<div class="kpis">${kpi('Tiến độ',esc(nf.format(Math.floor(avg*100)))+'%','trung bình '+l.length+' mục tiêu')}${kpi('Đúng hạn',y>cy?'—':good+' / '+l.length,y>cy?'tính từ 01/01/'+y:'mục tiêu đạt hoặc kịp')}${kpi('Đã qua',esc(nf.format(Math.floor(el*100)))+'%','thời gian của năm')}</div>
  ${secs}
  ${y===cy?'<p class="hint bhint"><u class="paceic"></u>Vạch dọc: mức nên đạt tới hôm nay nếu đi đều cả năm.</p>':''}`
  :`<div class="note">Chọn <b>3 đến 5 mục tiêu</b> quan trọng nhất cho năm ${y}, không cần đủ mọi hạng mục. Mục tiêu tài chính tự tính tiến độ từ sổ; các mục khác bạn bấm cộng mỗi lần làm được.</div>`}
  <h3 class="sec">${l.length?'Thêm mục tiêu theo hạng mục':'Các hạng mục'}</h3><div class="gpicks">${picks}</div>`}
function goalsMini(){
  const y=+today().slice(0,4);const yy=goalsOf(y).length?y:goalYear();const l=goalsOf(yy);if(!l.length)return '';
  return `<div class="card pc gmini"><div class="dhead"><span class="ic">${icon('goals')}</span><span class="lbl">Mục tiêu ${yy}</span><button class="linkbtn mla" type="button" data-go="goals">Xem tất cả</button></div>
    <ul class="blist">${new Set(l.map(areaOf)).size>1?Object.entries(GOAL_AREAS).map(([k,K])=>{const gs=l.filter(g=>areaOf(g)===k);if(!gs.length)return '';const p=goalAvg(gs);return `<li><div class="bline"><span class="bname"><i style="background:${K.c}"></i>${K.label} <span class="mute">· ${gs.length} mục tiêu</span></span><b class="num">${goalPct({p})}</b></div>${goalBar({p},K.c)}</li>`}).join(''):l.map(g=>{const i=goalInfo(g);return `<li><div class="bline"><span class="bname"><i style="background:${GOAL_KINDS[g.kind].c}"></i>${esc(g.name)}</span><b class="num">${goalPct(i)}</b></div>${goalBar(i,GOAL_KINDS[g.kind].c)}</li>`}).join('')}</ul></div>`}

/* --- gợi ý con số, chỉ dựa trên dữ liệu có thật trong app --- */
function goalMonthly(kind){ // chi hoặc thu trung bình mỗi tháng: tháng đã trọn → khoản định kỳ/ngân sách
  const by={};for(const x of S.cashflows)if(x.kind===kind&&ym(x.day)<ym(today()))by[ym(x.day)]=(by[ym(x.day)]||0)+(+x.amount||0);
  const v=Object.values(by).slice(-6);if(v.length)return v.reduce((a,b)=>a+b,0)/v.length;
  if(kind==='expense'&&S.budgets.length)return S.budgets.reduce((s,b)=>s+ +b.amount,0);
  return S.recurring.filter(r=>r.active!==false&&r.kind===kind).reduce((s,r)=>s+ +r.amount,0)}
function goalSuggest(k,y){
  const b=goalPick(k,goalRef(y).start),rd=v=>Math.round(v/1e6)*1e6;
  if(k==='net'||k==='invest')return b>=1e7?{t:`Mốc ${vnd(b)}.`,o:[['+10%',rd(b*1.1)],['+15%',rd(b*1.15)]]}:{t:''};
  if(k==='emergency'){const m=goalMonthly('expense');return m?{t:`Bạn chi khoảng ${vnd(m)}/tháng.`,o:[['3 tháng',rd(m*3)],['6 tháng',rd(m*6)]]}:{t:'Lấy tiền chi mỗi tháng nhân 3 đến 6. Khi có ngân sách hoặc sổ Thu chi, app sẽ gợi ý con số.'}}
  if(k==='save'){const m=goalMonthly('income');return m?{t:`Thu khoảng ${vnd(m)}/tháng.`,o:[['20% thu nhập',rd(m*12*.2)],['30% thu nhập',rd(m*12*.3)]]}:{t:'Mức thường dùng là 20–30% thu nhập cả năm.'}}
  if(k==='collect'||k==='payoff'){if(!b)return {t:''};
    const r=live().filter(a=>a.type==='receivable').reduce((s,a)=>s+valueOf(a),0);
    return {t:`Hiện còn ${vnd(b)}.`,o:[...(k==='collect'&&r&&r<b?[['Riêng tiền nợ',r]]:[['Một nửa',rd(b/2)]]),['Toàn bộ',b]]}}
  if(k==='child'){const m=live().filter(a=>a.type==='savings').reduce((s,a)=>s+(+a.monthly_amount||0),0);const now=dParse(today());
    const n=Math.max(0,(y-now.getFullYear())*12+11-now.getMonth());
    return m&&n?{t:`Đang góp ${vnd(m)}/tháng.`,o:[['Góp đều tới hết năm',goalPick(k,curSnap())+m*n]]}:{t:''}}
  return {t:''}}
const areaSel=v=>`<label class="field">Hạng mục<select id="f_garea" name="area">${Object.entries(GOAL_AREAS).map(([k,K])=>`<option value="${k}" ${k===v?'selected':''}>${K.label}</option>`).join('')}</select></label>`;
function openLife(x,ar){
  const y=x?+x.year:goalYear(),K=GOAL_AREAS[ar],from=!!(x&&+x.start_value);
  $('#frm').innerHTML=`<h3>${x?'Sửa mục tiêu':'Thêm mục tiêu'} ${y}</h3>${x?'':areaSel(ar)}
    ${x?'':`<div class="gsug"><span class="hint">${K.note||'Chọn một gợi ý hoặc tự nhập.'}</span>${K.t.map((t,i)=>`<button type="button" class="catchip" data-goaltpl="${ar}:${i}">${esc(t[0])}${t[2]?': '+esc(nf.format(t[2])+' '+t[1]):''}</button>`).join('')}</div>`}
    ${F('name','Tên mục tiêu','text',x?x.name:'','required maxlength="80" autocomplete="off"')}
    <div class="g2">${F('target','Mục tiêu','decimal',x?x.target:'','required')}${F('unit','Đơn vị','text',x?x.unit:'','required maxlength="20" autocomplete="off" placeholder="VD: cuốn, buổi, kg"')}</div>
    <div class="g2">${F('start_value','Xuất phát từ (trống = 0)','decimal',from?x.start_value:'')}${F('current','Hiện tại','decimal',x?x.current:'')}</div>
    <div class="g2">${F('step','Nút cộng nhanh (trống = tắt)','decimal',x?x.step:1)}${F('due','Hạn','date',x?x.due:y+'-12-31',`required min="${y}-01-01" max="${y}-12-31"`)}</div>
    ${F('note','Ghi chú','text',x?x.note:'','maxlength="200" autocomplete="off"')}
    <p class="hint" id="frmErr"></p>
    <div class="row">${x?'<button class="btn danger" type="button" id="btnGoalDel">Xoá</button>':''}<span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">${x?'Lưu':'Thêm'}</button></div>`;
  for(const [k,v] of [['target','VD: 12'],['start_value','VD: 75 (kg)'],['current','0'],['step','VD: 1']])$('#f_'+k).placeholder=v;
  Object.assign($('#frm').dataset,{mode:'goal',id:x?x.id:'',type:'life',area:ar});
  if(!$('#dlg').open)$('#dlg').showModal();
}
function goalTpl(v){const [ar,i]=v.split(':');const [n,u,t,st,from]=GOAL_AREAS[ar].t[+i];
  const set=(k,z)=>{$('#f_'+k).value=z};set('name',n);set('unit',u);set('target',t?fmtDec(t):'');set('step',st||'');
  if(from){$('#frmErr').textContent='Nhập số xuất phát, số hiện tại và số muốn đạt.';$('#f_start_value').focus()}else $('#frmErr').textContent=''}
function lifeForm(old,y){
  const f=$('#frm'),fd=new FormData(f),num=n=>{const t=$('#f_'+n).value.trim(),v=/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)?parseMoney(t):parseDec(t);return isNaN(v)?null:v};
  const g={year:y,kind:'life',area:f.dataset.area,name:String(fd.get('name')||'').trim(),unit:String(fd.get('unit')||'').trim(),target:num('target'),start_value:num('start_value')||0,
    current:num('current'),step:num('step'),due:fd.get('due')||'',note:String(fd.get('note')||'').trim()||null,account_ids:[]};
  g.current??=g.start_value;if(!(g.step>0))g.step=null;
  const e=!g.name?'Đặt tên cho mục tiêu.':!(g.target>0)?'Nhập mục tiêu lớn hơn 0.':!g.unit?'Nhập đơn vị, VD: buổi, cuốn, kg.':g.target===g.start_value?'Mục tiêu đang bằng số xuất phát.':g.due.slice(0,4)!==String(y)?'Hạn phải nằm trong năm '+y+'.':'';
  if(e){$('#frmErr').textContent=e;return null}return g}
async function goalStep(id,n,undo){
  const g=S.goals.find(x=>x.id===id);if(!g)return;const was=+(g.current??g.start_value)||0,cur=Math.round((was+n)*100)/100;
  try{const {id:_,user_id,created_at,updated_at,...row}=g;Object.assign(g,await GOALDB.save({...row,current:cur},g));lsSave();render();
    if(undo)ok('Đã hoàn tác.');else toast(`<span>${esc(g.name)}: ${esc(gVal(g,cur))}.</span><button type="button" class="btn sm" data-goalundo="${g.id}:${n}">Hoàn tác</button>`)}
  catch(ex){render();fail('Chưa lưu được: '+(ex.message||ex))}
}
function openGoal(id,kind,area){
  const x=id?S.goals.find(g=>g.id===id):null,q={},ks=goalKinds();
  const ar=x?areaOf(x):area||'finance';if(ar!=='finance')return openLife(x,ar);
  const k=kind||x?.kind||ks.find(z=>!goalsOf(goalYear()).some(g=>g.kind===z))||'custom',K=GOAL_KINDS[k],y=x?+x.year:goalYear();
  if(!ks.includes(k))ks.push(k);
  const s=goalSuggest(k,y),bl=banks();
  const auto=['net','invest','collect','payoff','child'].includes(k);
  $('#frm').innerHTML=`<h3>${x?'Sửa mục tiêu':'Thêm mục tiêu'} ${y}</h3>
    ${x?'':areaSel('finance')}<label class="field">Loại mục tiêu<select id="f_gkind" name="kind" ${x?'disabled':''}>${ks.map(z=>`<option value="${z}" ${z===k?'selected':''}>${GOAL_KINDS[z].label}</option>`).join('')}</select></label>
    <p class="hint" style="margin:0">${K.desc}</p>
    ${F('name','Tên mục tiêu','text',q.name??(x?x.name:k==='custom'?'':K.label+' '+y),'required maxlength="80" autocomplete="off" placeholder="VD: Du lịch hè, Mua laptop"')}
    <label class="field big-amt">${K.tl}<input id="f_target" name="target" type="text" class="money" inputmode="numeric" autocomplete="off" required value="${esc(q.target??(x?fmtMoney(x.target):''))}" placeholder="0"></label>
    ${s.t||s.o?`<div class="gsug"><span class="hint">${esc(s.t)}</span>${(s.o||[]).filter(o=>o[1]>0).map(([l,v])=>`<button type="button" class="catchip" data-goalsug="${v}">${esc(l)}: ${esc(vnd(v))}</button>`).join('')}</div>`:''}
    ${k==='custom'?F('current','Đã có','money',x?x.current:''):''}
    ${k==='emergency'?`<div class="field"><span>Tài khoản giữ quỹ</span>${bl.map(b=>`<label class="check"><input type="checkbox" name="acc" value="${esc(b.id)}" ${x&&(x.account_ids||[]).includes(b.id)?'checked':''}> ${esc(b.name)} <span class="mute num">${esc(vnd(valueOf(b)))}</span></label>`).join('')||'<span class="hint">Chưa có tài khoản ngân hàng nào.</span>'}</div>`:''}
    <div class="g2">${F('due','Hạn','date',q.due??(x?x.due:y+'-12-31'),`required min="${y}-01-01" max="${y}-12-31"`)}${auto?F('start_value','Mốc đầu năm (trống = tự lấy)','money',x?x.start_value:''):''}</div>
    ${F('note','Ghi chú','text',q.note??(x?x.note:''),'maxlength="200" autocomplete="off"')}
    <p class="hint" id="frmErr"></p>
    <div class="row">${x?'<button class="btn danger" type="button" id="btnGoalDel">Xoá</button>':''}<span class="sp"></span><button class="btn" type="button" id="btnCancel">Huỷ</button><button class="btn dark" type="submit">${x?'Lưu':'Thêm'}</button></div>`;
  Object.assign($('#frm').dataset,{mode:'goal',id:id||'',type:k});
  if(!$('#dlg').open)$('#dlg').showModal();
}
const GOALDB={
  async save(g,old){
    if(S.mode==='cloud'){const q=old?S.sb.from('goals').update({...g,updated_at:new Date().toISOString()}).eq('id',old.id):S.sb.from('goals').insert({...g,user_id:S.user.id});
      const {data,error}=await q.select().single();if(error)throw error;return data}
    return {...g,id:old?old.id:uid(),created_at:old?.created_at||new Date().toISOString()}},
  async del(id){if(S.mode==='cloud'){const {error}=await S.sb.from('goals').delete().eq('id',id);if(error)throw error}}};
async function submitGoal(){
  const f=$('#frm'),fd=new FormData(f),err=$('#frmErr'),k=f.dataset.type;
  const old=f.dataset.id?S.goals.find(g=>g.id===f.dataset.id):null,y=old?+old.year:goalYear();
  if(k==='life'){const g=lifeForm(old,y);if(!g)return;return goalSave(g,old)}
  const sv=$('#f_start_value')?parseMoney($('#f_start_value').value):NaN;
  const g={year:y,kind:k,area:'finance',name:String(fd.get('name')||'').trim(),target:numIn('target'),due:fd.get('due')||'',note:String(fd.get('note')||'').trim()||null,
    start_value:isNaN(sv)?null:sv,current:k==='custom'?numIn('current'):null,account_ids:k==='emergency'?fd.getAll('acc'):[]};
  if(k==='custom')g.start_value=old?old.start_value:g.current;
  if(k==='emergency')g.start_value=old&&String(old.account_ids)===String(g.account_ids)?old.start_value:goalBank(g.account_ids);
  if(!g.name){err.textContent='Đặt tên cho mục tiêu.';return}
  if(!(g.target>0)){err.textContent='Nhập số tiền lớn hơn 0.';return}
  if(g.due.slice(0,4)!==String(y)){err.textContent='Hạn phải nằm trong năm '+y+'.';return}
  if(k==='emergency'&&!g.account_ids.length){err.textContent='Chọn ít nhất một tài khoản giữ quỹ.';return}
  const b=g.start_value??goalPick(k,goalRef(y).start);
  if(GOAL_DELTA.includes(k)&&g.target<=b){err.textContent='Mục tiêu cần cao hơn mốc đầu năm ('+vnd(b)+').';return}
  if(GOAL_DROP.includes(k)&&g.target>b){err.textContent='Số này lớn hơn tổng đang còn ('+vnd(b)+').';return}
  return goalSave(g,old)}
async function goalSave(g,old){const err=$('#frmErr');
  try{const s=await GOALDB.save(g,old);if(old)Object.assign(old,s);else S.goals.push(s);lsSave();$('#dlg').close();S.animTab=null;render();ok((old?'Đã cập nhật ':'Đã thêm ')+'mục tiêu “'+g.name+'”.')}
  catch(ex){err.textContent='Lỗi khi lưu: '+(ex.message||ex);fail('Chưa lưu được: '+(ex.message||ex))}
}
async function goalDelete(){
  const b=$('#btnGoalDel');if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Bấm lần nữa để xoá';return}
  const id=$('#frm').dataset.id;
  try{await GOALDB.del(id);S.goals=S.goals.filter(g=>g.id!==id);lsSave();$('#dlg').close();S.animTab=null;render();ok('Đã xoá mục tiêu.')}
  catch(ex){$('#frmErr').textContent='Lỗi khi xoá: '+(ex.message||ex);fail('Chưa xoá được: '+(ex.message||ex))}
}

function alertBanner(t){$('#banner').innerHTML='<div class="wrap">'+esc(t)+'</div>'}
function openSettings(){
  const modeTxt={demo:'Bản xem trước: số liệu lấy từ sheet Tài chính 2026, giá cố định theo sheet, không lưu thay đổi. Triển khai lên Vercel để có giá trực tiếp và lưu dữ liệu.',local:'Đang chạy trên máy chủ nhưng chưa cấu hình Supabase: dữ liệu chỉ lưu trong trình duyệt này.',cloud:'Đã kết nối Supabase'+(S.user?' · '+S.user.email:'')+'. Dữ liệu đồng bộ giữa các thiết bị.'}[S.mode];
  $('#frmSet').innerHTML=`<h3>Cài đặt</h3><p class="mute" style="margin:0">${esc(modeTxt)}</p>
   <div class="g2">${F('usdVnd','Tỷ giá USDT/VND (để trống = theo thị trường)','number',S.set.usdVnd)}${F('cfStart','Sổ thu chi bắt đầu từ ngày','date',cfStart())}${F('interval','Làm mới giá chứng khoán mỗi (giây)','number',S.set.interval,'min="5"')}</div>
   ${lockSettingsHTML()}
   <details class="adv"><summary>Nâng cao: nhập / sao lưu dữ liệu</summary>
   <label class="field">Nhập dữ liệu (file JSON)<input type="file" id="f_file" accept=".json,application/json"></label>
   <label class="field">…hoặc dán JSON<textarea id="f_json" rows="3"></textarea></label>
   <div class="row"><button class="btn sm" type="button" id="btnImport">Nhập</button><button class="btn sm" type="button" id="btnExport">Sao chép bản sao lưu</button></div></details>
   ${S.mode==='cloud'?'<div class="row"><button class="btn sm" type="button" id="btnLogout">Đăng xuất</button></div>':''}
   <p class="hint" id="setMsg" role="status"></p>
   <div class="row"><span class="sp"></span><button class="btn" type="button" id="btnSetClose">Đóng</button><button class="btn dark" type="submit">Lưu cài đặt</button></div>`;
  $('#dlgSet').showModal();
}
async function doImport(){
  const msg=$('#setMsg');
  try{
    let txt=$('#f_json').value.trim();const file=$('#f_file').files[0];if(file)txt=await file.text();
    if(!txt)throw new Error('Chưa chọn file hoặc dán JSON');
    if(S.mode==='demo')throw new Error('Bản xem trước không lưu dữ liệu — hãy nhập sau khi triển khai');
    const d=JSON.parse(txt);const list=Array.isArray(d)?d:d.assets||[];
    msg.textContent='Đang nhập…';let n=0;
    const keyA=a=>[a.type,a.name,a.symbol||''].join('|'),have=new Set(S.assets.map(keyA));let skip=0;
    for(const r of list){if(!TYPES[r.type])continue;if(have.has(keyA(r))){skip++;continue}const s=await DB.saveAsset(strip(r));S.assets.push(s);n++}
    const keyT=t=>[t.day,t.side,t.symbol||'',+t.quantity||0,+t.price||0,+t.total||0].join('|'),haveT=new Set(S.trades.map(keyT));
    if(Array.isArray(d.trades))for(const t of d.trades){if(haveT.has(keyT(t))){skip++;continue}await DB.addTrade(strip(t))}
    if(skip)msg.dataset.skip=skip;
    if(Array.isArray(d.snaps)&&d.snaps.length)await DB.putSnaps(d.snaps.map(strip));
    if(S.mode==='local')alertBanner('Chưa cấu hình Supabase — dữ liệu đang lưu trong trình duyệt này.');else $('#banner').innerHTML='';
    lsSave();msg.textContent=`Đã nhập ${n} khoản mới, ${(d.snaps||[]).length} lần chốt sổ`+(msg.dataset.skip?` · bỏ qua ${msg.dataset.skip} mục đã có sẵn để tránh trùng.`:'.');delete msg.dataset.skip;render();refreshPrices();ok(msg.textContent);
  }catch(ex){msg.textContent='Không nhập được: '+(ex.message||ex);fail(msg.textContent)}
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.dataset.r!=null){S.range=+t.dataset.r;renderHero();return}
  if(t.dataset.go){location.hash=t.dataset.go;return}
  if(t.dataset.add!=null){openEdit(t.dataset.add||(TYPES[S.tab]?S.tab:'crypto'));return}
  if(t.dataset.edit){openEdit(null,t.dataset.edit);return}
  if(t.dataset.trade!=null){openTrade(t.dataset.trade||(S.tab==='crypto'?'crypto':'stock'));return}
  if(t.dataset.contrib){contrib(t.dataset.contrib);return}
  if(t.dataset.navgrp){const c=navCollapsed();c[t.dataset.navgrp]=!c[t.dataset.navgrp];try{localStorage.setItem('sts.nav',JSON.stringify(c))}catch{};t.closest('.ngrp').classList.toggle('closed',!!c[t.dataset.navgrp]);t.setAttribute('aria-expanded',!c[t.dataset.navgrp]);return}
  if(t.dataset.cash){openCash(t.dataset.cash);return}
  if(t.dataset.cf){openCf(t.dataset.cf);return}
  if(t.dataset.cfedit){openCf(null,t.dataset.cfedit);return}
  if(t.dataset.yr){const ys=[...new Set(S.snaps.map(x=>+x.day.slice(0,4)))].concat(+today().slice(0,4)).sort();const i=ys.indexOf(S.yrYear)+ +t.dataset.yr;if(ys[i]){S.yrYear=ys[i];S.animTab=null;renderView()}return}
  if(t.dataset.cfbar){S.cfBar=t.dataset.cfbar;try{localStorage.setItem('cfBar',S.cfBar)}catch{}S.animTab=null;renderView();return}
  if(t.dataset.cfview){S.cfView=t.dataset.cfview;if(S.cfView==='year')S.cfYear=+(S.cfMonth||cfDefaultMonth()).slice(0,4);S.animTab=null;renderView();return}
  if(t.dataset.cfyear){S.cfYear+=+t.dataset.cfyear;S.animTab=null;renderView();return}
  if(t.dataset.cfgo){S.cfMonth=t.dataset.cfgo;S.cfView='month';S.animTab=null;renderView();scrollTo({top:0});return}
  if(t.dataset.cfmonth){S.cfMonth=addMonth(S.cfMonth||cfDefaultMonth(),+t.dataset.cfmonth);S.animTab=null;renderView();return}
  if(t.dataset.cfscope){S.cfScope=t.dataset.cfscope;renderView();return}
  if(t.dataset.cfcat!=null){const i=$('#f_category');if(i){i.value=t.dataset.cfcat;$('#frm').querySelectorAll('.catchip').forEach(c=>c.setAttribute('aria-pressed',c===t));}return}
  if(t.dataset.goaladd!=null){openGoal(null,t.dataset.goaladd||null);return}
  if(t.dataset.goalarea){openGoal(null,null,t.dataset.goalarea);return}
  if(t.dataset.goaltpl){goalTpl(t.dataset.goaltpl);return}
  if(t.dataset.goalstep){t.disabled=true;goalStep(t.dataset.goalstep,+S.goals.find(g=>g.id===t.dataset.goalstep)?.step||0);return}
  if(t.dataset.goalundo){t.disabled=true;const [i,n]=t.dataset.goalundo.split(':');goalStep(i,-n,true);return}
  if(t.dataset.goaledit){openGoal(t.dataset.goaledit);return}
  if(t.dataset.goalyr){S.goalYear=goalYear()+ +t.dataset.goalyr;S.animTab=null;renderView();return}
  if(t.dataset.goalsug){$('#f_target').value=fmtMoney(+t.dataset.goalsug);return}
  if(t.id==='btnGoalDel'){goalDelete();return}
  if(t.id==='btnReconcile'){openReconcile();return}
  if(t.id==='btnBudget'){openBudget();return}
  if(t.dataset.goldadd){openGold(null,t.dataset.goldadd);return}
  if(t.dataset.goldedit){openGold(t.dataset.goldedit);return}
  if(t.dataset.goldsell){openGoldClose(t.dataset.goldsell,'sell');return}
  if(t.dataset.goldgive){openGoldClose(t.dataset.goldgive,'give');return}
  if(t.id==='btnGoldDel'){goldDelete();return}
  if(t.dataset.gman!=null){openGman(t.dataset.gman||null);return}
  if(t.id==='btnGmanDel'){gmanDelete();return}
  if(t.dataset.goldtab){S.goldTab=t.dataset.goldtab;S.animTab=null;renderView();return}
  if(t.dataset.goldscope){S.goldScope=t.dataset.goldscope;S.animTab=null;renderView();return}
  if(t.dataset.goldfav){const f=goldFav(),k=t.dataset.goldfav;const n=f.includes(k)?f.filter(x=>x!==k):f.concat(k);try{localStorage.setItem('sts.goldFav',JSON.stringify(n))}catch{}S.animTab=null;renderView();return}
  if(t.id==='btnRecMgr'){openRuleMgr();return}
  if(t.dataset.recedit!=null){openRule(t.dataset.recedit||null);return}
  if(t.dataset.recgo){recGo(t.dataset.recgo);return}
  if(t.id==='btnRecAll'){recAll(t);return}
  if(t.id==='btnRuleDel'){ruleDelete();return}
  if(t.id==='btnQuickEdit'){cfQuickGo(true);return}
  if(t.id==='btnCfDel'){cfDelete();return}
  if(t.dataset.quick){t.disabled=true;quickAdd(t.dataset.quick);return}
  if(t.dataset.undo){t.disabled=true;undoQuick(t);return}
  if(t.dataset.undocf){t.disabled=true;const x=S.cashflows.find(c=>c.id===t.dataset.undocf);if(x)CFDB.del(x).then(()=>{S.cashflows=S.cashflows.filter(c=>c.id!==x.id);lsSave();render();ok('Đã hoàn tác. '+accName(x.account_id)+' trở lại '+vnd(+S.assets.find(b=>b.id===x.account_id)?.amount||0)+'.')},e=>fail('Không hoàn tác được: '+(e.message||e)));return}
  if(t.dataset.deltrade){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Chắc chắn?';return}DB.delTrade(t.dataset.deltrade).then(()=>{render();ok('Đã xoá dòng nhật ký giao dịch.')},e=>fail('Chưa xoá được: '+(e.message||e)));return}
  if(t.id==='btnCancel')$('#dlg').close();
  if(t.id==='btnDel')delAsset();
  if(t.id==='btnMore'){S.histAll=true;renderView()}
  if(t.id==='btnSettings'||t.id==='btnSettings2'||t.id==='btnSettings3'){$('#dlgMore').open&&$('#dlgMore').close();openSettings()}
  if(t.id==='btnMoreNav'){$('#dlgMore').showModal();return}
  if(t.dataset.closemore!==undefined){$('#dlgMore').close();return}
  if(t.id==='btnLockNow'){$('#dlgMore').close();lockNow();return}
  if(t.id==='btnSetClose')$('#dlgSet').close();
  if(t.id==='btnImport')doImport();
  if(t.id==='btnSnap'){if(S.mode==='demo'){t.textContent='Chỉ hoạt động khi đã triển khai';return}autoSnap(true).then(()=>{render();ok('Đã chốt sổ hôm nay: '+vnd(totals().net)+'.')})}
  if(t.id==='btnExport'){const txt=JSON.stringify({assets:S.assets.map(strip),trades:S.trades.map(strip),snaps:S.snaps.map(strip),cashflows:S.cashflows.map(strip)});
    navigator.clipboard.writeText(txt).then(()=>{$('#setMsg').textContent='Đã sao chép bản sao lưu vào bộ nhớ tạm.';ok('Đã sao chép bản sao lưu.')},()=>{$('#f_json').value=txt;$('#setMsg').textContent='Không sao chép tự động được — nội dung đã hiện trong ô trên.'})}
  if(t.id==='btnLogout'){S.sb.auth.signOut().then(()=>location.reload())}
});
$('#frm').addEventListener('submit',submitEdit);
document.addEventListener('click',e=>{if(e.target.closest('[data-priv]'))privToggle()});
$('#frmSet').addEventListener('click',e=>{const b=e.target.closest('[data-lkact]');if(b){e.preventDefault();lockSetAction(b.dataset.lkact)}});
$('#frmSet').addEventListener('change',e=>{if(e.target.dataset.lkopt)lockSetOpt(e.target)});
document.addEventListener('input',e=>{if(e.target.id==='cfQuick')cfQuickPreview()});
document.addEventListener('submit',e=>{if(e.target.id==='cfQuickForm'){e.preventDefault();cfQuickGo(false)}});
$('#frm').addEventListener('input',e=>{if(e.target.classList?.contains('money'))maskMoney(e.target);tradeCalc();cashCalc();cfCalc();budCalc();goldCalc();if(e.target.id==='f_note')cfDetectDay();if(e.target.id==='f_day'&&$('#frm').dataset.mode==='cf'){$('#frm').dataset.dayManual='1';const h=$('#cfDayHint');if(h)h.textContent='Đã chọn ngày thủ công.'}if(e.target.id==='f_category')$('#frm').querySelectorAll('.catchip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.cfcat===e.target.value))});
$('#frm').addEventListener('change',e=>{
  if(e.target.id==='f_type')openEdit(e.target.value);
  if(e.target.id==='f_garea'){openGoal(null,null,e.target.value);return}
  if(e.target.id==='f_gkind'){openGoal(null,e.target.value);return}
  if(e.target.name==='_k')openEdit('stock',null,e.target.value==='1');
  if(e.target.id==='f_channel')openTrade(e.target.value==='Crypto'?'crypto':'stock');
  if($('#frm').dataset.mode==='rule'&&e.target.name==='kind'){const k=ruleKeep();k.kind=e.target.value;k.category='';openRule($('#frm').dataset.id||null,k);return}
  if($('#frm').dataset.mode==='cf'&&e.target.name==='kind'){const k=cfKeep();k.kind=e.target.value;k.category='';openCf(e.target.value,$('#frm').dataset.id||null,k);return}
  if($('#frm').dataset.mode==='cf'&&e.target.id==='f_account_id'&&$('#f_to_account_id')){const k=cfKeep();k.kind='transfer';openCf('transfer',$('#frm').dataset.id||null,k);return}
  cfCalc();
  tradeCalc();cashCalc()});
$('#frmSet').addEventListener('submit',e=>{e.preventDefault();S.set.usdVnd=$('#f_usdVnd').value;if($('#f_cfStart').value)S.set.cfStart=$('#f_cfStart').value;S.cfMonth=null;S.set.interval=+$('#f_interval').value||15;lsSaveSet();startPolling();$('#dlgSet').close();render();ok('Đã lưu cài đặt.')});
function route(){const h=location.hash.slice(1);S.tab=['overview','cashflow','trades','history','yearly','gold','goals',...ORDER].includes(h)?h:'overview';renderView()}
addEventListener('hashchange',()=>{route();const m=$('#dlgMore');if(m.open)m.close();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
$('#dlgMore').addEventListener('click',e=>{if(e.target.id==='dlgMore')e.target.close()});
const ro=new ResizeObserver(()=>drawChart());ro.observe($('#chart'));
let rsT=0;addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(S.tab==='crypto'||S.tab==='stock')drawSeries(S.tab);if(S.tab==='cashflow'){drawCfBars();drawCfYear()}if(S.tab==='yearly')drawYearly()},150)});

/* ---------- auth ---------- */
$('#authForm').addEventListener('submit',async e=>{e.preventDefault();const m=$('#authMsg');m.textContent='Đang đăng nhập…';
  const email=$('#authEmail').value.trim(),password=$('#authPass').value;
  let r=await S.sb.auth.signInWithPassword({email,password});
  if(r.error&&/invalid login credentials/i.test(r.error.message)){
    // Lần đầu: tài khoản chủ sở hữu chưa tồn tại thì tạo (database chỉ cho phép đúng email của chủ)
    const su=await S.sb.auth.signUp({email,password});
    if(!su.error)r=su.data.session?{data:su.data,error:null}:await S.sb.auth.signInWithPassword({email,password});
  }
  if(r.error||!r.data?.session){m.textContent='Sai email hoặc mật khẩu.';return}
  location.reload()});

/* ---------- boot ---------- */
const withTimeout=(p,ms,msg)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(msg)),ms))]);
/* ================= KHOÁ ỨNG DỤNG ================= */
const LK='sts.lock',LA='sts.lastActive';
const lockCfg=()=>{try{return JSON.parse(localStorage.getItem(LK))||{}}catch{return {}}};
const lockSave=c=>{try{localStorage.setItem(LK,JSON.stringify(c))}catch{}};
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
async function pinHash(pin,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);return b64u(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unb64u(salt),iterations:150000,hash:'SHA-256'},k,256))}
const lockOn=()=>!!lockCfg().hash;
const bioOK=async()=>{try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch{return false}};
let LOCKED=false,lastAct=Date.now(),hiddenAt=0,pinBuf='',lkMode='unlock',lkFirst=null,lkAfter=null,lkBusy=false;
const LKDLG=document.createElement('dialog');LKDLG.id='dlgLock';document.body.appendChild(LKDLG);
LKDLG.addEventListener('cancel',e=>{if(lkMode==='unlock')e.preventDefault()});
const lkStyle=document.createElement('style');lkStyle.textContent=`
#dlgLock{inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--bg);color:var(--fg)}
#dlgLock::backdrop{background:var(--bg)}
#dlgLock .lkbox{min-height:100%;display:grid;place-content:center;justify-items:center;gap:14px;padding:24px;text-align:center}
#dlgLock .lkic{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,var(--pri) 16%,var(--card));color:var(--pri)}
#dlgLock .lkic .i{width:26px;height:26px}
#dlgLock h2{margin:4px 0 0;font-size:22px}#dlgLock .lkmsg{margin:0;min-height:20px;font-size:14px;color:var(--mute)}#dlgLock .lkmsg.err{color:var(--down)}
#dlgLock .lkdots{display:flex;gap:14px;margin:8px 0 6px}#dlgLock .lkdots i{width:14px;height:14px;border-radius:50%;border:2px solid color-mix(in srgb,var(--fg) 45%,transparent)}#dlgLock .lkdots i.on{background:var(--pri);border-color:var(--pri)}
#dlgLock .lkdots.shake{animation:lkshake .35s}@keyframes lkshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
#dlgLock .lkpad{display:grid;grid-template-columns:repeat(3,72px);gap:14px}
#dlgLock .lkpad button{all:unset;box-sizing:border-box;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;font-size:26px;font-weight:500;background:var(--card);border:1px solid var(--line);cursor:pointer;user-select:none}
#dlgLock .lkpad button:active{transform:scale(.95);background:var(--muted)}#dlgLock .lkpad button:focus-visible{outline:2px solid var(--ring)}
#dlgLock .lkpad button.ghost{background:transparent;border-color:transparent;font-size:14px;color:var(--mute)}#dlgLock .lkpad button .i{width:26px;height:26px}
#dlgLock .lkfoot{display:flex;gap:18px;margin-top:8px}
body.locked .shell,body.veil .shell{visibility:hidden}
body.privacy .num,body.privacy #netWorth,body.privacy .big,body.privacy .cfamt,body.privacy .gval b,body.privacy .bline .num,body.privacy .dwrap text,body.privacy .schart text,body.privacy .qchip b,body.privacy .up,body.privacy .down,body.privacy .amt,body.privacy .cards b,body.privacy .kpis b{filter:blur(8px);transition:filter .15s}
`;document.head.appendChild(lkStyle);
const LK_TITLE={unlock:'Nhập mã PIN',set1:'Đặt mã PIN mới',set2:'Nhập lại mã PIN',verify:'Nhập mã PIN hiện tại'};
async function lkRender(msg='',err=false){
  const c=lockCfg();const bio=lkMode==='unlock'&&c.cred&&await bioOK();
  LKDLG.innerHTML=`<div class="lkbox"><div class="lkic">${icon('lock')}</div><h2>${LK_TITLE[lkMode]}</h2><p class="lkmsg ${err?'err':''}" id="lkMsg">${esc(msg||(lkMode==='unlock'?'Sổ tài sản đang khoá':lkMode==='set1'?'6 chữ số, dùng để mở app trên thiết bị này':''))}</p>
    <div class="lkdots" id="lkDots">${Array.from({length:6},(_,i)=>`<i class="${i<pinBuf.length?'on':''}"></i>`).join('')}</div>
    <div class="lkpad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-lk="${n}">${n}</button>`).join('')}
      ${bio?`<button type="button" class="ghost" data-lkbio="1" aria-label="Mở bằng Face ID / Touch ID">${icon('finger')}</button>`:'<span></span>'}<button type="button" data-lk="0">0</button><button type="button" class="ghost" data-lkdel="1" aria-label="Xoá">⌫</button></div>
    <div class="lkfoot">${lkMode==='unlock'?(S.mode==='cloud'?'<button type="button" class="linkbtn" data-lkforgot="1">Quên PIN? Đăng xuất</button>':''):'<button type="button" class="linkbtn" data-lkcancel="1">Huỷ</button>'}</div></div>`;
}
function lkDots(){const d=LKDLG.querySelector('#lkDots');if(d)d.querySelectorAll('i').forEach((x,i)=>x.classList.toggle('on',i<pinBuf.length))}
function lkMsg(t,err){const m=LKDLG.querySelector('#lkMsg');if(m){m.textContent=t;m.classList.toggle('err',!!err)}}
function lkShake(){const d=LKDLG.querySelector('#lkDots');if(d){d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake')}}
function lkOpen(mode,after){
  lkMode=mode;lkAfter=after||null;pinBuf='';lkFirst=null;
  for(const d of ['#dlg','#dlgSet','#dlgMore'])if($(d)?.open)$(d).close();
  lkRender();if(!LKDLG.open)LKDLG.showModal();
}
function lockNow(){
  if(!lockOn()||LOCKED)return;LOCKED=true;document.body.classList.add('locked');lkOpen('unlock');
  const c=lockCfg();if(c.cred&&document.visibilityState==='visible')setTimeout(()=>{if(LOCKED&&lkMode==='unlock')lkBio(true)},350);
}
function lkDone(){
  LOCKED=false;pinBuf='';document.body.classList.remove('locked');LKDLG.close();lastAct=Date.now();try{localStorage.setItem(LA,String(Date.now()))}catch{}
  const c=lockCfg();c.fails=0;c.until=0;lockSave(c);
}
async function lkSubmit(){
  if(lkBusy)return;lkBusy=true;const pin=pinBuf;
  try{const c=lockCfg();
    if(lkMode==='set1'){lkFirst=pin;pinBuf='';lkMode='set2';await lkRender();return}
    if(lkMode==='set2'){if(pin!==lkFirst){lkMode='set1';pinBuf='';lkFirst=null;await lkRender('Hai lần nhập không khớp, đặt lại nhé.',true);lkShake();return}
      const salt=b64u(rnd(16));c.salt=salt;c.hash=await pinHash(pin,salt);c.idle=c.idle||5;c.away=c.away??1;c.fails=0;lockSave(c);LKDLG.close();pinBuf='';
      const a=lkAfter;lkAfter=null;ok('Đã bật khoá bằng mã PIN.');if(a)a();return}
    if(Date.now()<(c.until||0)){pinBuf='';lkDots();lkMsg('Thử lại sau '+Math.ceil((c.until-Date.now())/1000)+' giây.',true);return}
    const good=(await pinHash(pin,c.salt))===c.hash;
    if(good){if(lkMode==='unlock')lkDone();else{LKDLG.close();pinBuf='';const a=lkAfter;lkAfter=null;if(a)a()}return}
    c.fails=(c.fails||0)+1;pinBuf='';lkShake();lkDots();
    if(c.fails>=10&&S.mode==='cloud'){lockSave({...c,fails:0,until:0});lkMsg('Sai quá nhiều lần, đang đăng xuất…',true);await S.sb.auth.signOut();localStorage.removeItem(LK);location.reload();return}
    if(c.fails>=5){c.until=Date.now()+30000*2**(c.fails-5);lkMsg('Sai '+c.fails+' lần. Thử lại sau '+Math.round((c.until-Date.now())/1000)+' giây.',true)}
    else lkMsg('Sai mã PIN ('+c.fails+'/10).',true);
    lockSave(c);
  }finally{lkBusy=false}
}
function lkKey(d){if(lkBusy)return;if(d==='del'){pinBuf=pinBuf.slice(0,-1);lkDots();return}if(pinBuf.length>=6)return;pinBuf+=d;lkDots();if(pinBuf.length===6)setTimeout(lkSubmit,120)}
async function lkBio(silent){
  const c=lockCfg();if(!c.cred)return;
  try{await navigator.credentials.get({publicKey:{challenge:rnd(32),rpId:location.hostname,allowCredentials:[{type:'public-key',id:unb64u(c.cred)}],userVerification:'required',timeout:60000}});lkDone()}
  catch(e){if(!silent)lkMsg('Không xác thực được, dùng mã PIN nhé.',true)}
}
async function bioRegister(){
  const cr=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Sổ tài sản',id:location.hostname},user:{id:rnd(16),name:S.user?.email||'so-tai-san',displayName:'Sổ tài sản'},
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}});
  const c=lockCfg();c.cred=b64u(cr.rawId);lockSave(c);
}
LKDLG.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.lk!=null)lkKey(t.dataset.lk);else if(t.dataset.lkdel)lkKey('del');else if(t.dataset.lkbio)lkBio(false);
  else if(t.dataset.lkcancel){LKDLG.close();lkAfter=null;openSettings()}
  else if(t.dataset.lkforgot){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='Bấm lần nữa: đăng xuất và xoá mã PIN';return}
    localStorage.removeItem(LK);S.sb.auth.signOut().then(()=>location.reload())}});
document.addEventListener('keydown',e=>{if(!LKDLG.open)return;if(/^[0-9]$/.test(e.key)){e.preventDefault();lkKey(e.key)}else if(e.key==='Backspace'){e.preventDefault();lkKey('del')}});
// hoạt động, tự khoá, che khi rời app
let laSaved=0;
for(const ev of ['pointerdown','keydown','wheel','touchstart'])addEventListener(ev,()=>{if(LOCKED)return;lastAct=Date.now();if(lastAct-laSaved>60000){laSaved=lastAct;try{localStorage.setItem(LA,String(lastAct))}catch{}}},{passive:true,capture:true});
setInterval(()=>{const c=lockCfg();if(c.hash&&!LOCKED&&c.idle&&Date.now()-lastAct>c.idle*60000)lockNow()},15000);
document.addEventListener('visibilitychange',()=>{const c=lockCfg();if(!c.hash)return;
  if(document.visibilityState==='hidden'){hiddenAt=Date.now();document.body.classList.add('veil')}
  else{document.body.classList.remove('veil');if(!LOCKED&&hiddenAt&&Date.now()-hiddenAt>(c.away??1)*60000)lockNow()}});
// ẩn số dư
const privOn=()=>{try{return localStorage.getItem('sts.privacy')==='1'}catch{return false}};
function privApply(){document.body.classList.toggle('privacy',privOn());document.querySelectorAll('[data-priv]').forEach(b=>{b.setAttribute('aria-pressed',privOn());const s=b.querySelector('span');if(s)s.textContent=privOn()?'Hiện số dư':'Ẩn số dư';b.querySelector('svg')?.replaceWith(Object.assign(document.createElement('span'),{innerHTML:icon(privOn()?'eyeoff':'eye')}).firstChild)})}
function privToggle(){try{localStorage.setItem('sts.privacy',privOn()?'0':'1')}catch{}privApply()}
// 7 ngày không dùng thì tự đăng xuất
function staleSession(){const c=lockCfg();if(!c.autoLogout)return false;const la=+localStorage.getItem(LA)||0;return la&&Date.now()-la>7*864e5}
function lockSettingsHTML(){
  const c=lockCfg();const on=!!c.hash;
  return `<div class="lkset"><h4>Bảo mật trên thiết bị này</h4>
    ${on?`<div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn sm" type="button" data-lkact="lock">${icon('lock')}Khoá ngay</button><button class="btn sm" type="button" data-lkact="change">Đổi mã PIN</button><button class="btn sm danger" type="button" data-lkact="off">Tắt khoá</button></div>
    <label class="check"><input type="checkbox" data-lkopt="bio" ${c.cred?'checked':''}> Mở bằng Face ID / Touch ID <span class="mute" id="bioNote"></span></label>
    <div class="g2"><label class="field">Tự khoá khi không dùng<select data-lkopt="idle">${[[1,'1 phút'],[5,'5 phút'],[15,'15 phút'],[30,'30 phút'],[0,'Không tự khoá']].map(([v,l])=>`<option value="${v}" ${(c.idle??5)==v?'selected':''}>${l}</option>`).join('')}</select></label>
      <label class="field">Khoá khi rời app quá<select data-lkopt="away">${[[0,'Ngay lập tức'],[1,'1 phút'],[5,'5 phút'],[15,'15 phút']].map(([v,l])=>`<option value="${v}" ${(c.away??1)==v?'selected':''}>${l}</option>`).join('')}</select></label></div>`
    :`<p class="mute" style="margin:0;font-size:14px">Đặt mã PIN 6 số để khoá app khi không dùng. Có thể mở nhanh bằng Face ID / Touch ID.</p><div class="row"><button class="btn sm dark" type="button" data-lkact="set">${icon('lock')}Đặt mã PIN</button></div>`}
    ${S.mode==='cloud'?`<label class="check"><input type="checkbox" data-lkopt="autoLogout" ${c.autoLogout?'checked':''}> Tự đăng xuất nếu 7 ngày không mở app</label>`:''}
    <p class="hint" style="margin:0">Khoá áp dụng riêng cho trình duyệt này, mỗi thiết bị đặt PIN riêng. Đây là lớp chặn người cầm máy, không thay cho mật khẩu đăng nhập.</p></div>`;
}
async function lockSetAction(act){
  if(act==='set'){lkOpen('set1',openSettings);return}
  if(act==='lock'){$('#dlgSet').close();lockNow();return}
  if(act==='change'){lkOpen('verify',()=>{lkOpen('set1',openSettings)});return}
  if(act==='off'){lkOpen('verify',()=>{const c=lockCfg();delete c.hash;delete c.salt;delete c.cred;lockSave(c);ok('Đã tắt khoá app trên thiết bị này.');openSettings()});return}
}
async function lockSetOpt(el){
  const c=lockCfg();const k=el.dataset.lkopt;
  if(k==='idle'||k==='away'){c[k]=+el.value;lockSave(c);return}
  if(k==='autoLogout'){c.autoLogout=el.checked;lockSave(c);try{localStorage.setItem(LA,String(Date.now()))}catch{}return}
  if(k==='bio'){const n=$('#bioNote');
    if(!el.checked){delete c.cred;lockSave(c);return}
    if(!await bioOK()){el.checked=false;if(n)n.textContent='· Thiết bị/trình duyệt này không hỗ trợ';return}
    try{await bioRegister();if(n)n.textContent='· Đã bật'}catch(e){el.checked=false;if(n)n.textContent='· Chưa bật được ('+(e.name==='NotAllowedError'?'đã huỷ':e.message||e)+')'}}
}

async function boot(){
  privApply();
  let cfg=null;
  try{const r=await withTimeout(fetch('/api/config',{cache:'no-store'}),10000,'timeout');if(r.ok&&(r.headers.get('content-type')||'').includes('json'))cfg=await r.json()}catch{}
  if(!cfg)S.mode='demo';
  else if(cfg.supabaseUrl&&cfg.supabaseAnonKey&&window.supabase){S.mode='cloud';S.sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey)}
  else S.mode='local';
  if(S.mode==='demo')alertBanner(window.SEED?'Bản xem trước với số liệu từ sheet “Tài chính 2026”. Giá cố định theo sheet và không lưu thay đổi; khi triển khai lên Vercel + Supabase, giá sẽ cập nhật trực tiếp.':'Bản xem trước với dữ liệu mẫu. Triển khai lên Vercel + Supabase để dùng thật.');
  if(S.mode==='local')alertBanner('Chưa cấu hình Supabase — dữ liệu đang lưu trong trình duyệt này. Thêm biến SUPABASE_URL và SUPABASE_ANON_KEY trên Vercel để đồng bộ.');
  if(S.mode==='cloud'){
    let data;try{({data}=await withTimeout(S.sb.auth.getSession(),15000,'Kết nối Supabase quá lâu'))}catch(ex){route();renderHero();setLive(false,'Mất kết nối');alertBanner('Không kết nối được máy chủ ('+(ex.message||ex)+'). Kiểm tra mạng rồi tải lại trang.');return}
    if(!data.session){$('#app').style.display='none';document.body.classList.add('authmode');setLive(false,'Chưa đăng nhập');setTimeout(()=>$('#authEmail').focus(),50);return}
    if(staleSession()){localStorage.removeItem(LA);await S.sb.auth.signOut();location.reload();return}
    S.user=data.session.user;try{localStorage.setItem(LA,String(Date.now()))}catch{}}
  if(lockOn())lockNow();
  try{await withTimeout(DB.load(),20000,'Tải dữ liệu quá lâu')}catch(ex){alertBanner('Không tải được dữ liệu: '+(ex.message||ex)+'. Đã chạy file supabase/schema.sql chưa?')}
  if(S.mode!=='demo'&&!S.assets.length)alertBanner('Chưa có dữ liệu. Vào Cài đặt → Nhập, chọn file data/tai-chinh-2026.json để đưa toàn bộ số liệu từ sheet vào.');
  route();renderHero();setLive(S.mode==='demo');
  if(S.mode!=='demo'){await refreshPrices();startPolling()}
}
boot();
}
