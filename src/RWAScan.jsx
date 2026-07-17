import { useState, useMemo, useEffect } from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import {
  Search, Star, Bell, Compass, Briefcase, Flame, ArrowLeft, Sparkles, Plus, X,
  Building2, Landmark, Layers, Gem, CandlestickChart, ArrowUpDown, ArrowUpRight, Trash2, Activity,
} from "lucide-react";

/* ================================ THEME ================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root{
  --void:#070B09; --pane:#0D1310; --pane2:#101815;
  --hair:rgba(255,255,255,0.07); --hair2:rgba(255,255,255,0.045);
  --ink:#EAF2ED; --dim:#7E8C84; --faint:#55635B;
  --up:#00E58E; --down:#FF5A6E;
  --ez:cubic-bezier(0.32,0.72,0,1);
}
*{box-sizing:border-box;margin:0;padding:0}
.rw{min-height:100vh;background:var(--void);color:var(--ink);font-family:'Space Grotesk',sans-serif;
  -webkit-font-smoothing:antialiased;position:relative;overflow-x:hidden}
.rw a{color:inherit}
.orbs{position:fixed;inset:0;pointer-events:none;z-index:0}
.orbs::before{content:'';position:absolute;top:-220px;left:-160px;width:640px;height:640px;border-radius:50%;
  background:radial-gradient(circle,rgba(0,229,142,0.10),transparent 62%)}
.orbs::after{content:'';position:absolute;bottom:-260px;right:-200px;width:720px;height:720px;border-radius:50%;
  background:radial-gradient(circle,rgba(140,110,255,0.06),transparent 60%)}
.noise{position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0.05;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.wrap{max-width:1320px;margin:0 auto;padding:0 20px;position:relative;z-index:2}
.mono{font-family:'JetBrains Mono',monospace;font-variant-numeric:tabular-nums}

/* ---- island nav ---- */
.navwrap{position:sticky;top:0;z-index:40;display:flex;justify-content:center;padding:16px 12px 6px}
.nav{display:flex;align-items:center;gap:14px;background:rgba(13,19,16,0.72);backdrop-filter:blur(20px);
  -webkit-backdrop-filter:blur(20px);border:1px solid var(--hair);border-radius:999px;padding:8px 10px 8px 16px;
  box-shadow:0 18px 50px -22px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06);max-width:100%}
.brand{display:flex;align-items:center;gap:9px;cursor:pointer;user-select:none}
.brand b{font-size:16px;font-weight:700;letter-spacing:-0.01em}
.brand b i{font-style:normal;color:var(--up)}
.chainchip{display:none;align-items:center;gap:6px;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;
  color:var(--dim);border-left:1px solid var(--hair);padding-left:12px}
.dot{width:5px;height:5px;border-radius:50%;background:var(--up);box-shadow:0 0 8px var(--up);animation:pulse 2.2s var(--ez) infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
.navtabs{display:flex;gap:2px}
.navbtn{display:flex;align-items:center;gap:6px;background:none;border:0;color:var(--dim);font-family:inherit;
  font-size:13px;font-weight:500;padding:8px 12px;border-radius:999px;cursor:pointer;
  transition:all .45s var(--ez)}
.navbtn:hover{color:var(--ink)}
.navbtn.on{background:rgba(0,229,142,0.10);color:var(--up)}
.navbtn:active{transform:scale(0.97)}
.searchbox{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,0.04);border:1px solid var(--hair2);
  border-radius:999px;padding:7px 12px;min-width:150px}
.searchbox input{background:none;border:0;outline:none;color:var(--ink);font-family:'JetBrains Mono',monospace;
  font-size:12px;width:130px}
.searchbox input::placeholder{color:var(--faint)}
.searchbox:focus-within{border-color:rgba(0,229,142,0.4)}
.bellbtn{position:relative;background:rgba(255,255,255,0.04);border:1px solid var(--hair2);border-radius:999px;
  width:34px;height:34px;display:flex;align-items:center;justify-content:center;color:var(--dim);cursor:pointer;
  transition:all .45s var(--ez)}
.bellbtn:hover{color:var(--ink)}
.cnt{position:absolute;top:-4px;right:-4px;background:var(--up);color:#04160D;font-size:9px;font-weight:700;
  min-width:15px;height:15px;border-radius:999px;display:flex;align-items:center;justify-content:center;
  font-family:'JetBrains Mono',monospace;padding:0 3px}

/* ---- double bezel ---- */
.shell{background:rgba(255,255,255,0.035);border:1px solid var(--hair);border-radius:20px;padding:5px}
.core{background:var(--pane);border-radius:15px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.055);height:100%}

/* ---- structure ---- */
.zone{margin-top:40px}
.eyebrow{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--hair);border-radius:999px;
  padding:4px 11px;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:var(--dim);font-weight:500}
.zhead{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.zhead h2{font-size:19px;font-weight:600;letter-spacing:-0.01em;margin-top:10px}
.zhead .sub{font-size:12px;color:var(--dim)}

/* ---- hero ---- */
.hero{padding:44px 0 6px;text-align:left;max-width:760px}
.hero h1{font-size:clamp(30px,4.6vw,50px);font-weight:700;letter-spacing:-0.03em;line-height:1.05;margin:16px 0 12px}
.hero h1 em{font-style:normal;color:var(--up)}
.hero p{color:var(--dim);font-size:14.5px;line-height:1.65;max-width:600px}

/* ---- stats strip ---- */
.stats{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:26px}
.stat .core{padding:14px 16px}
.stat .k{font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:var(--faint);margin-bottom:7px}
.stat .v{font-size:19px;font-weight:600}
.stat .s{font-size:11px;color:var(--dim);margin-top:3px}

/* ---- trending ---- */
.trendrow{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 8px;position:relative;scrollbar-width:thin}
.tcard{min-width:196px;cursor:pointer;flex-shrink:0;transition:transform .5s var(--ez)}
.tcard:hover{transform:translateY(-2px)}
.tcard:active{transform:scale(0.98)}
.tcard .core{padding:13px 14px;position:relative;overflow:hidden}
.tcard .top{display:flex;align-items:center;gap:9px;margin-bottom:9px}
.tcard .sym{font-weight:600;font-size:13.5px}
.tcard .nm{font-size:10.5px;color:var(--faint);max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tcard .row2{display:flex;align-items:flex-end;justify-content:space-between;gap:8px}
.scanhost{position:relative;overflow:hidden;border-radius:20px}
.scanline{position:absolute;top:0;bottom:0;width:110px;pointer-events:none;z-index:3;
  background:linear-gradient(100deg,transparent,rgba(0,229,142,0.07),transparent);
  animation:sweep 7s var(--ez) infinite}
@keyframes sweep{0%{transform:translateX(-140px)}60%,100%{transform:translateX(1400px)}}

/* ---- asset icon + chips ---- */
.aicon{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:700;letter-spacing:0.02em;flex-shrink:0;font-family:'JetBrains Mono',monospace}
.catchip{display:inline-flex;align-items:center;gap:5px;font-size:10px;padding:3px 8px;border-radius:999px;
  border:1px solid;font-weight:500;letter-spacing:0.03em}
.up{color:var(--up)}.down{color:var(--down)}

/* ---- filter chips ---- */
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{background:rgba(255,255,255,0.03);border:1px solid var(--hair2);color:var(--dim);border-radius:999px;
  padding:6px 13px;font-size:12px;font-family:inherit;font-weight:500;cursor:pointer;transition:all .45s var(--ez);
  display:flex;align-items:center;gap:6px}
.chip:hover{color:var(--ink);border-color:var(--hair)}
.chip.on{background:rgba(0,229,142,0.10);border-color:rgba(0,229,142,0.35);color:var(--up)}
.chip .n{font-size:10px;opacity:.6;font-family:'JetBrains Mono',monospace}

/* ---- table ---- */
.tblcore{overflow-x:auto;border-radius:15px}
.thead,.trow{display:grid;grid-template-columns:34px minmax(215px,1.55fr) 108px 82px 82px 106px 106px 88px 72px 118px 44px;
  align-items:center;min-width:1075px;padding:0 14px}
.thead{height:40px;border-bottom:1px solid var(--hair2)}
.th{font-size:10px;letter-spacing:0.13em;text-transform:uppercase;color:var(--faint);display:flex;align-items:center;
  gap:4px;background:none;border:0;font-family:inherit;cursor:pointer;padding:0;font-weight:500}
.th:hover{color:var(--dim)}
.th.r,.td.r{justify-content:flex-end;text-align:right}
.th.on{color:var(--up)}
.trow{height:58px;cursor:pointer;position:relative;border-top:1px solid var(--hair2);
  transition:background .4s var(--ez)}
.thead + .trow{border-top:0}
.trow:hover{background:rgba(255,255,255,0.028)}
.trow::before{content:'';position:absolute;left:0;top:12px;bottom:12px;width:2px;border-radius:2px;background:var(--cat,transparent)}
.td{font-size:13px;display:flex;align-items:center;gap:10px;min-width:0}
.td .nm{font-size:11px;color:var(--faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.td .symwrap{min-width:0}
.td .sym{font-weight:600;font-size:13.5px;display:flex;align-items:center;gap:7px}
.idx{font-size:11px;color:var(--faint);font-family:'JetBrains Mono',monospace}
.starbtn{background:none;border:0;color:var(--faint);cursor:pointer;padding:6px;display:flex;border-radius:8px;
  transition:all .4s var(--ez)}
.starbtn:hover{color:var(--ink)}
.starbtn.on{color:var(--up)}

/* ---- buttons / inputs ---- */
.cta{display:inline-flex;align-items:center;gap:10px;background:var(--up);color:#04160D;border:0;border-radius:999px;
  padding:9px 8px 9px 18px;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;
  transition:all .5s var(--ez)}
.cta .ico{width:26px;height:26px;border-radius:999px;background:rgba(0,0,0,0.14);display:flex;align-items:center;
  justify-content:center;transition:transform .5s var(--ez)}
.cta:hover .ico{transform:translate(2px,-1px) scale(1.06)}
.cta:active{transform:scale(0.98)}
.cta:disabled{opacity:.55;cursor:default}
.ghost{display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,0.04);color:var(--ink);
  border:1px solid var(--hair);border-radius:999px;padding:8px 15px;font-family:inherit;font-size:12.5px;
  font-weight:500;cursor:pointer;transition:all .45s var(--ez)}
.ghost:hover{border-color:rgba(255,255,255,0.16)}
.ghost:active{transform:scale(0.98)}
.inp{background:rgba(255,255,255,0.04);border:1px solid var(--hair);border-radius:12px;color:var(--ink);
  font-family:'JetBrains Mono',monospace;font-size:12.5px;padding:9px 12px;outline:none;min-width:0}
.inp:focus{border-color:rgba(0,229,142,0.4)}
select.inp{font-family:'Space Grotesk',sans-serif;appearance:none;cursor:pointer}

/* ---- detail ---- */
.dgrid{display:grid;grid-template-columns:1fr 340px;gap:14px;margin-top:16px}
.card{margin-bottom:0}
.card .core{padding:18px}
.cardT{font-size:10.5px;letter-spacing:0.18em;text-transform:uppercase;color:var(--faint);margin-bottom:13px;font-weight:500}
.pricebig{font-size:34px;font-weight:600;letter-spacing:-0.02em}
.tfrow{display:flex;gap:4px;background:rgba(255,255,255,0.03);border:1px solid var(--hair2);border-radius:999px;padding:3px}
.tfbtn{background:none;border:0;color:var(--dim);font-family:inherit;font-size:11.5px;font-weight:600;
  padding:5px 12px;border-radius:999px;cursor:pointer;transition:all .4s var(--ez)}
.tfbtn.on{background:rgba(0,229,142,0.12);color:var(--up)}
.kv{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--hair2);
  font-size:12.5px}
.kv:last-child{border-bottom:0}
.kv .k{color:var(--dim)}
.txrow{display:grid;grid-template-columns:52px 1fr 1fr 1fr 84px;gap:8px;align-items:center;padding:9px 0;
  border-bottom:1px solid var(--hair2);font-size:12px}
.txrow:last-child{border-bottom:0}
.tag{font-size:9.5px;letter-spacing:0.1em;text-transform:uppercase;padding:2px 7px;border-radius:999px;
  border:1px solid var(--hair);color:var(--dim)}
.hrow{display:flex;align-items:center;gap:10px;padding:7px 0}
.htrack{flex:1;height:4px;border-radius:4px;background:rgba(255,255,255,0.05);overflow:hidden}
.hfill{height:100%;border-radius:4px;background:linear-gradient(90deg,rgba(0,229,142,0.9),rgba(0,229,142,0.35))}
.relgrid{display:grid;gap:8px}
.relcard{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;
  border:1px solid var(--hair2);cursor:pointer;transition:all .45s var(--ez)}
.relcard:hover{background:rgba(255,255,255,0.03);border-color:var(--hair)}
.aibox{font-size:13px;line-height:1.7;color:var(--ink);white-space:pre-wrap;border-top:1px solid var(--hair2);
  margin-top:14px;padding-top:14px}
.alertline{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;padding:7px 10px;
  border:1px solid var(--hair2);border-radius:10px;margin-bottom:7px}

/* ---- portfolio ---- */
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
.prow{display:grid;grid-template-columns:minmax(170px,1.4fr) 90px 100px 110px 120px 40px;gap:8px;align-items:center;
  padding:11px 14px;border-top:1px solid var(--hair2);font-size:13px;min-width:700px}
.prow:first-child{border-top:0}
.empty{padding:52px 20px;text-align:center;color:var(--dim);font-size:13.5px}
.empty svg{opacity:.4;margin-bottom:12px}

/* ---- misc ---- */
.ctip{background:var(--pane2);border:1px solid var(--hair);border-radius:10px;padding:8px 11px;
  box-shadow:0 12px 30px -12px rgba(0,0,0,0.8)}
.ctip .p{font-size:13px;font-weight:600}
.ctip .t{font-size:10px;color:var(--faint);margin-top:2px}
.footer{margin-top:72px;padding:44px 0 40px;border-top:1px solid var(--hair2)}
.footer .tagline{font-size:clamp(22px,3.4vw,34px);font-weight:700;letter-spacing:-0.02em;line-height:1.15}
.footer .tagline span{color:var(--up)}
.footer p{color:var(--dim);font-size:13px;line-height:1.7;max-width:640px;margin-top:14px}
.footer .fine{margin-top:26px;font-size:11px;color:var(--faint);display:flex;gap:16px;flex-wrap:wrap}
.rise{animation:rise .8s var(--ez) both}
.d1{animation-delay:.06s}.d2{animation-delay:.14s}.d3{animation-delay:.22s}.d4{animation-delay:.3s}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
::-webkit-scrollbar{height:8px;width:8px}
::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.10);border-radius:8px}
::-webkit-scrollbar-track{background:transparent}

@media (min-width:900px){.chainchip{display:flex}}
@media (max-width:900px){
  .stats{grid-template-columns:repeat(2,1fr)}
  .dgrid{grid-template-columns:1fr}
  .pgrid{grid-template-columns:1fr}
  .nav{gap:8px;padding:8px}
  .searchbox input{width:84px}
  .hero{padding-top:28px}
}
@media (prefers-reduced-motion:reduce){
  .rise,.dot,.scanline{animation:none}
  *{transition-duration:0.01ms !important}
}
`;

/* ================================ DATA ================================ */

const CATS = ["Stocks", "ETFs", "Treasuries", "Real Estate", "Commodities"];
const CAT_COLOR = {
  Stocks: "#63A8FF", ETFs: "#B892FF", Treasuries: "#4FD8C6",
  "Real Estate": "#FFAE63", Commodities: "#F5D66B",
};
const CAT_ICON = {
  Stocks: CandlestickChart, ETFs: Layers, Treasuries: Landmark,
  "Real Estate": Building2, Commodities: Gem,
};
const CAT_VOLA = { Stocks: 1, ETFs: 0.78, Treasuries: 0.1, "Real Estate": 0.5, Commodities: 0.88 };

const ASSETS = [
  { id:"AAPL", sym:"AAPL", name:"Apple Inc.", cat:"Stocks", price:232.41, supply:1850000, vol:38400000, holders:84210, yld:0.4, listed:"Nov 2025", desc:"Tokenized Apple common stock, 1:1 backed by custodied shares with on-chain dividend passthrough and 24/7 transferability." },
  { id:"TSLA", sym:"TSLA", name:"Tesla Inc.", cat:"Stocks", price:341.85, supply:920000, vol:51200000, holders:71880, yld:0, listed:"Nov 2025", desc:"Tokenized Tesla common stock. Fully collateralized, redeemable, and tradable around the clock on Robinhood Chain." },
  { id:"NVDA", sym:"NVDA", name:"Nvidia Corp.", cat:"Stocks", price:186.20, supply:2400000, vol:64800000, holders:96125, yld:0.03, listed:"Nov 2025", desc:"Tokenized Nvidia common stock — the most actively traded equity RWA on the chain since listing." },
  { id:"MSFT", sym:"MSFT", name:"Microsoft Corp.", cat:"Stocks", price:512.30, supply:610000, vol:22100000, holders:40312, yld:0.7, listed:"Nov 2025", desc:"Tokenized Microsoft common stock with quarterly on-chain dividend distribution to holders." },
  { id:"AMZN", sym:"AMZN", name:"Amazon.com Inc.", cat:"Stocks", price:228.90, supply:780000, vol:18900000, holders:35540, yld:0, listed:"Dec 2025", desc:"Tokenized Amazon common stock, 1:1 backed and redeemable through licensed custodians." },
  { id:"META", sym:"META", name:"Meta Platforms", cat:"Stocks", price:731.20, supply:240000, vol:12400000, holders:21030, yld:0.5, listed:"Dec 2025", desc:"Tokenized Meta Class A common stock with on-chain dividend passthrough." },
  { id:"HOOD", sym:"HOOD", name:"Robinhood Markets", cat:"Stocks", price:98.45, supply:3100000, vol:44600000, holders:128940, yld:0, listed:"Sep 2025", desc:"Tokenized Robinhood common stock — the chain listing its own equity. Flagship asset of the ecosystem." },
  { id:"SPY", sym:"SPY", name:"S&P 500 ETF", cat:"ETFs", price:631.20, supply:940000, vol:27300000, holders:45210, yld:1.2, listed:"Jan 2026", desc:"Tokenized S&P 500 index exposure. Broad-market beta with on-chain distribution of fund income." },
  { id:"QQQ", sym:"QQQ", name:"Nasdaq-100 ETF", cat:"ETFs", price:558.40, supply:720000, vol:19800000, holders:38470, yld:0.6, listed:"Jan 2026", desc:"Tokenized Nasdaq-100 exposure tracking the largest non-financial tech names." },
  { id:"VOO", sym:"VOO", name:"Vanguard S&P 500", cat:"ETFs", price:580.10, supply:510000, vol:8900000, holders:22140, yld:1.3, listed:"Feb 2026", desc:"Tokenized low-cost S&P 500 fund exposure with quarterly on-chain income distribution." },
  { id:"USTB3M", sym:"USTB-3M", name:"US T-Bill 3M", cat:"Treasuries", price:100.86, supply:4200000, vol:9400000, holders:18320, yld:4.62, listed:"Oct 2025", desc:"Tokenized 3-month US Treasury bill exposure. Yield accrues daily into token NAV — the ecosystem's cash leg." },
  { id:"USTB6M", sym:"USTB-6M", name:"US T-Bill 6M", cat:"Treasuries", price:101.92, supply:2800000, vol:5100000, holders:12480, yld:4.48, listed:"Oct 2025", desc:"Tokenized 6-month US Treasury bill exposure with daily NAV accrual." },
  { id:"USTN1Y", sym:"USTN-1Y", name:"US T-Note 1Y", cat:"Treasuries", price:103.20, supply:1900000, vol:3800000, holders:9210, yld:4.31, listed:"Nov 2025", desc:"Tokenized 1-year US Treasury note exposure for longer-duration on-chain cash management." },
  { id:"USTIP5", sym:"US-TIPS-5Y", name:"US TIPS 5Y", cat:"Treasuries", price:98.70, supply:800000, vol:900000, holders:4102, yld:3.9, listed:"Mar 2026", desc:"Tokenized 5-year inflation-protected Treasury exposure. Principal adjusts with CPI." },
  { id:"LAND", sym:"LAND", name:"$LAND Parcels", cat:"Real Estate", price:2.84, supply:25000000, vol:1850000, holders:15230, yld:5.6, listed:"Jul 2026", desc:"Fractionalized tokenized land parcels with an on-chain ownership registry and interactive parcel map. Community-built land RWA." },
  { id:"MIA742", sym:"MIA-742", name:"Brickell Tower 742", cat:"Real Estate", price:52.18, supply:180000, vol:640000, holders:3120, yld:7.2, listed:"Feb 2026", desc:"Fractional ownership of a rented Brickell (Miami) tower unit pool. Net rental income distributed monthly on-chain." },
  { id:"SOHO12", sym:"SOHO-12", name:"SoHo Retail Frac", cat:"Real Estate", price:128.40, supply:60000, vol:410000, holders:1840, yld:5.8, listed:"Mar 2026", desc:"Fractional stake in a SoHo, NYC ground-floor retail property with long-term anchor tenant." },
  { id:"BERKZ", sym:"BER-KZ", name:"Kreuzberg Residential", cat:"Real Estate", price:41.73, supply:210000, vol:380000, holders:4230, yld:6.4, listed:"Apr 2026", desc:"Fractionalized Berlin Kreuzberg residential block. Rental yield paid monthly to token holders." },
  { id:"DXBMAR", sym:"DXB-MAR", name:"Dubai Marina Suites", cat:"Real Estate", price:63.90, supply:140000, vol:720000, holders:2910, yld:8.1, listed:"May 2026", desc:"Fractional ownership of short-let serviced suites in Dubai Marina with dynamic nightly pricing." },
  { id:"XAU", sym:"XAU", name:"Gold", cat:"Commodities", price:3412.50, supply:260000, vol:31200000, holders:52310, yld:0, listed:"Dec 2025", desc:"Tokenized allocated gold, one token per troy ounce held in audited vault custody." },
  { id:"XAG", sym:"XAG", name:"Silver", cat:"Commodities", price:41.26, supply:4800000, vol:9600000, holders:28450, yld:0, listed:"Dec 2025", desc:"Tokenized allocated silver with vault-audited backing and physical redemption above minimum size." },
  { id:"WTI", sym:"WTI", name:"Crude Oil", cat:"Commodities", price:71.40, supply:1500000, vol:6400000, holders:8120, yld:0, listed:"Apr 2026", desc:"Tokenized front-month WTI crude oil exposure, cash-settled and rebalanced on roll dates." },
  { id:"XPT", sym:"XPT", name:"Platinum", cat:"Commodities", price:1118.00, supply:90000, vol:1100000, holders:3540, yld:0.1, listed:"Jun 2026", desc:"Tokenized allocated platinum, vault-custodied with quarterly proof-of-reserve attestations." },
];

/* ================================ UTILS ================================ */

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

function genSeries(seed, n, end, vol, drift){
  const r = mulberry32(seed);
  const a = new Array(n);
  let p = end;
  for(let i=n-1;i>=0;i--){ a[i]=p; const shock=(r()*2-1)*vol; p=p/(1+shock+drift); }
  return a;
}

const TFS = {
  "1D": { n:24, vol:0.007, lab:(i,n)=> i===n-1 ? "Now" : `-${n-1-i}h` },
  "1W": { n:14, vol:0.011, lab:(i,n)=> i===n-1 ? "Now" : `-${(n-1-i)*12}h` },
  "1M": { n:30, vol:0.020, lab:(i,n)=> i===n-1 ? "Now" : `-${n-1-i}d` },
  "1Y": { n:52, vol:0.034, lab:(i,n)=> i===n-1 ? "Now" : `-${n-1-i}w` },
};

function buildAssets(){
  return ASSETS.map(a=>{
    const seed = hashStr(a.sym);
    const mult = CAT_VOLA[a.cat];
    const drift = (mulberry32(seed)() - 0.44) * 0.004 * mult;
    const series = {};
    let k = 1;
    for(const tf of Object.keys(TFS)){
      const {n, vol, lab} = TFS[tf];
      const raw = genSeries(seed + k++, n, a.price, vol*mult, drift);
      series[tf] = raw.map((v,i)=>({ t: lab(i,n), v: +v.toFixed(a.price>=100?2:a.price>=1?3:4) }));
    }
    const chg = tf => { const s=series[tf]; return (s[s.length-1].v - s[0].v)/s[0].v*100; };
    return { ...a, series, chg24: chg("1D"), chg7: chg("1W"), chg30: chg("1M"),
      mcap: a.price*a.supply, spark: series["1W"].map(p=>p.v) };
  });
}

const fMoney = n => n>=1e9 ? "$"+(n/1e9).toFixed(2)+"B" : n>=1e6 ? "$"+(n/1e6).toFixed(1)+"M" : n>=1e3 ? "$"+(n/1e3).toFixed(1)+"K" : "$"+n.toFixed(2);
const fPrice = n => "$"+(n>=1000 ? n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}) : n>=1 ? n.toFixed(2) : n.toFixed(4));
const fInt = n => n.toLocaleString("en-US");
const fPct = v => (v>=0?"+":"")+v.toFixed(2)+"%";
const shortAddr = r => { const hex="0123456789abcdef"; let s="0x"; for(let i=0;i<4;i++) s+=hex[Math.floor(r()*16)]; s+="…"; for(let i=0;i<4;i++) s+=hex[Math.floor(r()*16)]; return s; };

function genTxs(asset){
  const r = mulberry32(hashStr(asset.sym)+77);
  const rows = [];
  let mins = Math.floor(r()*4)+1;
  for(let i=0;i<9;i++){
    const buy = r() > 0.44;
    const usd = (r()*0.9+0.08) * Math.min(asset.vol/160, 220000) + 400;
    const amt = usd / asset.price * (0.98 + r()*0.04);
    rows.push({ buy, amt, usd, addr: shortAddr(r), when: mins<60 ? mins+"m ago" : Math.floor(mins/60)+"h "+(mins%60)+"m ago" });
    mins += Math.floor(r()*46)+2;
  }
  return rows;
}

function genHolders(asset){
  const r = mulberry32(hashStr(asset.sym)+913);
  const tags = ["Robinhood Treasury","Whale","Market Maker","Exchange","Early Holder"];
  let p = 7 + r()*9;
  return tags.map((tag,i)=>{ const pct=p; p = p*(0.52+r()*0.22); return { rank:i+1, addr:shortAddr(r), tag, pct }; });
}

/* ============================ SHARED PIECES ============================ */

function AssetIcon({ a, size=32 }){
  const c = CAT_COLOR[a.cat];
  return (
    <div className="aicon" style={{ width:size, height:size, color:c,
      background:`linear-gradient(135deg, ${c}2E, ${c}12)`, border:`1px solid ${c}55` }}>
      {a.sym.replace(/[^A-Z]/g,"").slice(0,2) || a.sym.slice(0,2)}
    </div>
  );
}

function CatChip({ cat }){
  const c = CAT_COLOR[cat]; const Ic = CAT_ICON[cat];
  return (
    <span className="catchip" style={{ color:c, borderColor:c+"45", background:c+"14" }}>
      <Ic size={11} strokeWidth={1.5} /> {cat}
    </span>
  );
}

function Delta({ v, size=13 }){
  return <span className={"mono "+(v>=0?"up":"down")} style={{ fontSize:size, fontWeight:600 }}>{fPct(v)}</span>;
}

function Spark({ data, up, w=104, h=32 }){
  const min=Math.min(...data), max=Math.max(...data), rng=(max-min)||1;
  const pts=data.map((v,i)=>((i/(data.length-1))*w).toFixed(1)+","+((h-2)-((v-min)/rng)*(h-6)).toFixed(1)).join(" ");
  return (
    <svg width={w} height={h} style={{ display:"block" }}>
      <polyline points={pts} fill="none" stroke={up?"var(--up)":"var(--down)"} strokeWidth="1.5"
        strokeLinejoin="round" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

function Logo(){
  return (
    <svg width="26" height="26" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="13.5" fill="none" stroke="rgba(0,229,142,0.28)" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="rgba(0,229,142,0.45)" strokeWidth="1.2" />
      <path d="M16 2.5 A13.5 13.5 0 0 1 29.5 16" fill="none" stroke="#00E58E" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20.5" cy="11.5" r="2.4" fill="#00E58E" />
    </svg>
  );
}

const ChartTip = ({ active, payload }) =>
  active && payload && payload.length ? (
    <div className="ctip">
      <div className="p mono">{fPrice(payload[0].value)}</div>
      <div className="t mono">{payload[0].payload.t}</div>
    </div>
  ) : null;

function EmptyState({ icon:Ic, text, cta, onCta }){
  return (
    <div className="empty">
      <Ic size={30} strokeWidth={1.25} />
      <div>{text}</div>
      {cta && <div style={{ marginTop:16 }}><button className="ghost" onClick={onCta}>{cta}</button></div>}
    </div>
  );
}

/* ============================== HEADER ============================== */

function Header({ view, setView, query, setQuery, alertCount, block }){
  const tabs = [
    { id:"screener", label:"Discover", Ic:Compass },
    { id:"watchlist", label:"Watchlist", Ic:Star },
    { id:"portfolio", label:"Portfolio", Ic:Briefcase },
  ];
  return (
    <div className="navwrap">
      <div className="nav">
        <div className="brand" onClick={()=>setView("screener")}>
          <Logo />
          <b>RWA<i>Scan</i></b>
        </div>
        <div className="chainchip"><span className="dot" />Robinhood Chain · <span className="mono">#{fInt(block)}</span></div>
        <div className="navtabs">
          {tabs.map(({id,label,Ic})=>(
            <button key={id} className={"navbtn"+(view===id?" on":"")} onClick={()=>setView(id)}>
              <Ic size={14} strokeWidth={1.5} />{label}
            </button>
          ))}
        </div>
        <div className="searchbox">
          <Search size={13} strokeWidth={1.5} color="var(--faint)" />
          <input placeholder="Search RWAs" value={query}
            onChange={e=>{ setQuery(e.target.value); setView("screener"); }} />
          {query && <button className="starbtn" style={{ padding:2 }} onClick={()=>setQuery("")}><X size={12} strokeWidth={1.5} /></button>}
        </div>
        <button className="bellbtn" title="Price alerts">
          <Bell size={14} strokeWidth={1.5} />
          {alertCount>0 && <span className="cnt">{alertCount}</span>}
        </button>
      </div>
    </div>
  );
}

/* ============================== SCREENER ============================== */

function StatsStrip({ assets }){
  const mcap = assets.reduce((s,a)=>s+a.mcap,0);
  const vol = assets.reduce((s,a)=>s+a.vol,0);
  const holders = assets.reduce((s,a)=>s+a.holders,0);
  const gainers = assets.filter(a=>a.chg24>=0).length;
  const items = [
    { k:"Total RWA market cap", v:fMoney(mcap), s:"across "+assets.length+" assets" },
    { k:"24h on-chain volume", v:fMoney(vol), s:"all asset classes" },
    { k:"RWAs listed", v:assets.length, s:CATS.length+" categories" },
    { k:"Total holders", v:fInt(holders), s:"unique positions" },
    { k:"24h breadth", v:gainers+" / "+(assets.length-gainers), s:"gainers vs losers" },
  ];
  return (
    <div className="stats rise d2">
      {items.map(it=>(
        <div className="shell stat" key={it.k}><div className="core">
          <div className="k">{it.k}</div>
          <div className="v mono">{it.v}</div>
          <div className="s">{it.s}</div>
        </div></div>
      ))}
    </div>
  );
}

function Trending({ assets, open }){
  const movers = [...assets].sort((a,b)=>Math.abs(b.chg24)-Math.abs(a.chg24)).slice(0,7);
  return (
    <div className="zone rise d3">
      <div className="zhead">
        <div>
          <span className="eyebrow"><Flame size={11} strokeWidth={1.5} /> Trending</span>
          <h2>Top movers · 24h</h2>
        </div>
        <span className="sub">Ranked by absolute price change</span>
      </div>
      <div className="scanhost">
        <div className="scanline" />
        <div className="trendrow">
          {movers.map(a=>(
            <div className="shell tcard" key={a.id} onClick={()=>open(a.id)}>
              <div className="core">
                <div className="top">
                  <AssetIcon a={a} size={28} />
                  <div><div className="sym">{a.sym}</div><div className="nm">{a.name}</div></div>
                </div>
                <div className="row2">
                  <span className="mono" style={{ fontSize:14, fontWeight:600 }}>{fPrice(a.price)}</span>
                  <Delta v={a.chg24} size={12} />
                </div>
                <div style={{ marginTop:8 }}><Spark data={a.spark} up={a.chg7>=0} w={168} h={26} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const COLUMNS = [
  { key:"price", label:"Price", r:true }, { key:"chg24", label:"24h", r:true },
  { key:"chg7", label:"7d", r:true }, { key:"vol", label:"Volume 24h", r:true },
  { key:"mcap", label:"Market cap", r:true }, { key:"holders", label:"Holders", r:true },
  { key:"yld", label:"Yield", r:true },
];

function AssetTable({ assets, open, watch, toggleWatch, title, subtitle, filters=true, query="" }){
  const [cat, setCat] = useState("All");
  const [sortKey, setSortKey] = useState("mcap");
  const [dir, setDir] = useState(-1);

  const rows = useMemo(()=>{
    let r = assets;
    if(filters && cat!=="All") r = r.filter(a=>a.cat===cat);
    if(query){ const q=query.toLowerCase(); r = r.filter(a=>a.sym.toLowerCase().includes(q)||a.name.toLowerCase().includes(q)); }
    return [...r].sort((a,b)=>(a[sortKey]-b[sortKey])*dir);
  },[assets,cat,sortKey,dir,query,filters]);

  const sortBy = k => { if(sortKey===k) setDir(-dir); else { setSortKey(k); setDir(-1); } };

  return (
    <div className="zone rise d4">
      <div className="zhead">
        <div>
          <span className="eyebrow"><Activity size={11} strokeWidth={1.5} /> {title}</span>
          <h2>{subtitle}</h2>
        </div>
        {filters && (
          <div className="chips">
            {["All",...CATS].map(c=>(
              <button key={c} className={"chip"+(cat===c?" on":"")} onClick={()=>setCat(c)}>
                {c}<span className="n">{c==="All"?assets.length:assets.filter(a=>a.cat===c).length}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="shell">
        <div className="core tblcore">
          <div className="thead">
            <span className="th">#</span>
            <span className="th">Asset</span>
            {COLUMNS.map(c=>(
              <button key={c.key} className={"th"+(c.r?" r":"")+(sortKey===c.key?" on":"")} onClick={()=>sortBy(c.key)}>
                {c.label}<ArrowUpDown size={9} strokeWidth={1.5} />
              </button>
            ))}
            <span className="th r">Last 7d</span>
            <span className="th" />
          </div>
          {rows.length===0 && <EmptyState icon={Search} text={"No RWAs match \""+query+"\"."} />}
          {rows.map((a,i)=>(
            <div className="trow" key={a.id} style={{ "--cat":CAT_COLOR[a.cat] }} onClick={()=>open(a.id)}>
              <span className="idx">{i+1}</span>
              <div className="td">
                <AssetIcon a={a} />
                <div className="symwrap">
                  <div className="sym">{a.sym} <CatChip cat={a.cat} /></div>
                  <div className="nm">{a.name}</div>
                </div>
              </div>
              <span className="td r mono" style={{ fontWeight:600 }}>{fPrice(a.price)}</span>
              <span className="td r"><Delta v={a.chg24} size={12.5} /></span>
              <span className="td r"><Delta v={a.chg7} size={12.5} /></span>
              <span className="td r mono" style={{ color:"var(--dim)" }}>{fMoney(a.vol)}</span>
              <span className="td r mono">{fMoney(a.mcap)}</span>
              <span className="td r mono" style={{ color:"var(--dim)" }}>{fInt(a.holders)}</span>
              <span className="td r mono" style={{ color:a.yld>0?"var(--up)":"var(--faint)" }}>{a.yld>0?a.yld.toFixed(1)+"%":"—"}</span>
              <span className="td r"><Spark data={a.spark} up={a.chg7>=0} /></span>
              <span className="td r">
                <button className={"starbtn"+(watch.has(a.id)?" on":"")}
                  onClick={e=>{ e.stopPropagation(); toggleWatch(a.id); }}>
                  <Star size={15} strokeWidth={1.5} fill={watch.has(a.id)?"currentColor":"none"} />
                </button>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================== PORTFOLIO ============================== */

function Portfolio({ assets, holdings, setHoldings, open }){
  const [aid, setAid] = useState(assets[0].id);
  const [qty, setQty] = useState("");
  const [cost, setCost] = useState("");
  const byId = useMemo(()=>Object.fromEntries(assets.map(a=>[a.id,a])),[assets]);

  const rows = holdings.map(h=>{
    const a = byId[h.aid];
    const value = h.qty*a.price, basis = h.qty*h.cost;
    return { ...h, a, value, pnl:value-basis, pnlPct: basis>0?(value-basis)/basis*100:0, day:value*a.chg24/100 };
  });
  const totV = rows.reduce((s,r)=>s+r.value,0);
  const totP = rows.reduce((s,r)=>s+r.pnl,0);
  const totD = rows.reduce((s,r)=>s+r.day,0);
  const alloc = rows.map(r=>({ name:r.a.sym, value:r.value, fill:CAT_COLOR[r.a.cat] }));

  const add = () => {
    const q=parseFloat(qty), c=parseFloat(cost||byId[aid].price);
    if(!q || q<=0 || !c || c<=0) return;
    setHoldings(h=>[...h,{ aid, qty:q, cost:c }]);
    setQty(""); setCost("");
  };

  return (
    <div className="zone rise d2">
      <div className="zhead">
        <div>
          <span className="eyebrow"><Briefcase size={11} strokeWidth={1.5} /> Portfolio</span>
          <h2>Your RWA positions</h2>
        </div>
        <span className="sub">Held in this session · prices are demo data</span>
      </div>

      <div className="pgrid">
        {[["Total value",fMoney(totV),null],["Unrealized P&L",fMoney(Math.abs(totP)),totP],["24h change",fMoney(Math.abs(totD)),totD]].map(([k,v,sign],i)=>(
          <div className="shell stat" key={i}><div className="core">
            <div className="k">{k}</div>
            <div className={"v mono "+(sign==null?"":sign>=0?"up":"down")}>{sign!=null&&sign<0?"-":""}{v}</div>
            {i===1 && rows.length>0 && <div className="s"><Delta v={totV-totP>0?totP/(totV-totP)*100:0} size={11} /> vs cost basis</div>}
          </div></div>
        ))}
      </div>

      <div className="shell"><div className="core" style={{ padding:16 }}>
        <div className="cardT">Add position</div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          <select className="inp" value={aid} onChange={e=>setAid(e.target.value)} style={{ flex:"1 1 180px" }}>
            {assets.map(a=><option key={a.id} value={a.id}>{a.sym} — {a.name}</option>)}
          </select>
          <input className="inp" type="number" min="0" placeholder="Quantity" value={qty}
            onChange={e=>setQty(e.target.value)} style={{ flex:"1 1 110px" }} />
          <input className="inp" type="number" min="0" placeholder={"Avg cost ("+fPrice(byId[aid].price)+")"} value={cost}
            onChange={e=>setCost(e.target.value)} style={{ flex:"1 1 150px" }} />
          <button className="cta" onClick={add}>Add<span className="ico"><Plus size={13} strokeWidth={2} /></span></button>
        </div>
      </div></div>

      <div style={{ height:14 }} />

      {rows.length===0 ? (
        <div className="shell"><div className="core">
          <EmptyState icon={Briefcase} text="No positions yet. Add your first RWA above to start tracking value, P&L and yield." />
        </div></div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:14 }}>
          <div className="shell"><div className="core tblcore">
            {rows.map((r,i)=>(
              <div className="prow" key={i}>
                <div className="td" style={{ cursor:"pointer" }} onClick={()=>open(r.a.id)}>
                  <AssetIcon a={r.a} size={28} />
                  <div className="symwrap"><div className="sym">{r.a.sym}</div><div className="nm">{fPrice(r.a.price)} · <Delta v={r.a.chg24} size={10.5} /></div></div>
                </div>
                <span className="td r mono" style={{ color:"var(--dim)" }}>{r.qty}</span>
                <span className="td r mono" style={{ color:"var(--dim)" }}>{fPrice(r.cost)}</span>
                <span className="td r mono" style={{ fontWeight:600 }}>{fMoney(r.value)}</span>
                <span className="td r"><span className={"mono "+(r.pnl>=0?"up":"down")} style={{ fontSize:12.5, fontWeight:600 }}>
                  {r.pnl>=0?"+":"-"}{fMoney(Math.abs(r.pnl))} ({fPct(r.pnlPct)})</span></span>
                <span className="td r">
                  <button className="starbtn" onClick={()=>setHoldings(h=>h.filter((_,j)=>j!==i))}><Trash2 size={14} strokeWidth={1.5} /></button>
                </span>
              </div>
            ))}
          </div></div>
          <div className="shell"><div className="core" style={{ padding:16, display:"flex", gap:20, alignItems:"center", flexWrap:"wrap" }}>
            <div style={{ width:150, height:150 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={alloc} dataKey="value" innerRadius={44} outerRadius={64} paddingAngle={3} stroke="none">
                    {alloc.map((e,i)=><Cell key={i} fill={e.fill} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex:1, minWidth:200 }}>
              <div className="cardT">Allocation</div>
              {alloc.map((e,i)=>(
                <div className="kv" key={i}>
                  <span className="k" style={{ display:"flex", alignItems:"center", gap:7 }}>
                    <span style={{ width:8, height:8, borderRadius:3, background:e.fill }} />{e.name}
                  </span>
                  <span className="mono">{totV>0?(e.value/totV*100).toFixed(1):0}%</span>
                </div>
              ))}
            </div>
          </div></div>
        </div>
      )}
    </div>
  );
}

/* ============================== FOOTER ============================== */

function Footer(){
  return (
    <div className="footer">
      <div className="tagline">Discover. Track. Analyze.<br /><span>Every RWA in one place.</span></div>
      <p>Robinhood is bringing real-world assets on-chain. RWAScan aims to become the default analytics
      layer for that ecosystem — what DexScreener is for memecoins, built specifically for tokenized
      stocks, ETFs, treasuries, real estate and commodities.</p>
      <div className="fine">
        <span>RWAScan — the home of real-world assets on Robinhood Chain</span>
        <span>Demo preview · all data simulated</span>
        <span>Not investment advice</span>
      </div>
    </div>
  );
}

/* ============================== ASSET DETAIL ============================== */

function AICard({ a, holders }){
  const [state, setState] = useState("idle"); // idle | loading | done | error
  const [text, setText] = useState("");

  const run = async () => {
    setState("loading");
    try{
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-6",
          max_tokens:1000,
          messages:[{ role:"user", content:
            "You are the AI analyst inside RWAScan, an analytics platform for tokenized real-world assets on Robinhood Chain. " +
            "Analyze this asset from its live stats and write exactly 3 short, sharp insights (max 25 words each): " +
            "one on price momentum, one on holder/liquidity structure, one on yield or valuation context. " +
            "Plain text only, each line starting with \u2022. No preamble, no disclaimer.\n\n" +
            `Asset: ${a.name} (${a.sym}) — category ${a.cat}\n` +
            `Price ${fPrice(a.price)} | 24h ${fPct(a.chg24)} | 7d ${fPct(a.chg7)} | 30d ${fPct(a.chg30)}\n` +
            `Market cap ${fMoney(a.mcap)} | 24h volume ${fMoney(a.vol)} | Holders ${fInt(a.holders)} | Yield ${a.yld}%\n` +
            `Top-5 holder concentration: ${holders.reduce((s,h)=>s+h.pct,0).toFixed(1)}%`
          }],
        }),
      });
      const data = await res.json();
      const out = (data.content||[]).map(b=>b.type==="text"?b.text:"").filter(Boolean).join("\n").trim();
      if(!out) throw new Error("empty");
      setText(out); setState("done");
    }catch(e){ setState("error"); }
  };

  return (
    <div className="shell card"><div className="core">
      <div className="cardT" style={{ display:"flex", alignItems:"center", gap:6 }}>
        <Sparkles size={12} strokeWidth={1.5} color="var(--up)" /> AI insight
      </div>
      <div style={{ fontSize:12.5, color:"var(--dim)", lineHeight:1.6, marginBottom:14 }}>
        On-demand read of momentum, holder structure and yield for {a.sym}.
      </div>
      <button className="cta" onClick={run} disabled={state==="loading"}>
        {state==="loading" ? "Analyzing…" : state==="done" ? "Regenerate" : "Generate insight"}
        <span className="ico"><ArrowUpRight size={13} strokeWidth={2} /></span>
      </button>
      {state==="done" && <div className="aibox">{text}</div>}
      {state==="error" && <div className="aibox" style={{ color:"var(--dim)" }}>AI insights are offline right now — try again later.</div>}
    </div></div>
  );
}

function AlertCard({ a, alerts, setAlerts }){
  const [price, setPrice] = useState("");
  const [dirn, setDirn] = useState("above");
  const mine = alerts.filter(al=>al.aid===a.id);
  const add = () => {
    const p = parseFloat(price);
    if(!p || p<=0) return;
    setAlerts(al=>[...al,{ id:Date.now(), aid:a.id, dirn, price:p }]);
    setPrice("");
  };
  return (
    <div className="shell card"><div className="core">
      <div className="cardT" style={{ display:"flex", alignItems:"center", gap:6 }}>
        <Bell size={12} strokeWidth={1.5} /> Price alerts
      </div>
      {mine.map(al=>(
        <div className="alertline" key={al.id}>
          <span className="mono" style={{ color:"var(--dim)" }}>Alert when {al.dirn} <b style={{ color:"var(--ink)" }}>{fPrice(al.price)}</b></span>
          <button className="starbtn" style={{ padding:2 }} onClick={()=>setAlerts(x=>x.filter(y=>y.id!==al.id))}><X size={12} strokeWidth={1.5} /></button>
        </div>
      ))}
      <div style={{ display:"flex", gap:7, marginTop:mine.length?8:0 }}>
        <select className="inp" value={dirn} onChange={e=>setDirn(e.target.value)} style={{ width:92 }}>
          <option value="above">Above</option><option value="below">Below</option>
        </select>
        <input className="inp" type="number" min="0" placeholder={fPrice(a.price)} value={price}
          onChange={e=>setPrice(e.target.value)} style={{ flex:1 }} />
        <button className="ghost" onClick={add}>Set</button>
      </div>
    </div></div>
  );
}

function AssetDetail({ a, assets, back, open, watch, toggleWatch, alerts, setAlerts }){
  const [tf, setTf] = useState("1M");
  const data = a.series[tf];
  const pchg = (data[data.length-1].v - data[0].v)/data[0].v*100;
  const up = pchg>=0;
  const gid = "grad-"+a.id+"-"+(up?"u":"d");
  const txs = useMemo(()=>genTxs(a),[a]);
  const holders = useMemo(()=>genHolders(a),[a]);
  const related = assets.filter(x=>x.cat===a.cat && x.id!==a.id).slice(0,3);
  const isRE = a.cat==="Real Estate", isTr = a.cat==="Treasuries";

  return (
    <div className="zone rise d1" style={{ marginTop:22 }}>
      <button className="ghost" onClick={back}><ArrowLeft size={13} strokeWidth={1.5} /> All RWAs</button>

      <div style={{ display:"flex", alignItems:"center", gap:14, marginTop:20, flexWrap:"wrap" }}>
        <AssetIcon a={a} size={46} />
        <div style={{ flex:1, minWidth:200 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
            <span style={{ fontSize:21, fontWeight:700, letterSpacing:"-0.01em" }}>{a.name}</span>
            <span className="mono" style={{ color:"var(--faint)", fontSize:13 }}>{a.sym}</span>
            <CatChip cat={a.cat} />
            <span className="tag">Listed {a.listed}</span>
          </div>
          <div style={{ display:"flex", alignItems:"baseline", gap:12, marginTop:8 }}>
            <span className="pricebig mono">{fPrice(a.price)}</span>
            <Delta v={a.chg24} size={15} /><span style={{ fontSize:11, color:"var(--faint)" }}>24h</span>
          </div>
        </div>
        <button className={"starbtn"+(watch.has(a.id)?" on":"")} style={{ border:"1px solid var(--hair)", borderRadius:999, padding:9 }}
          onClick={()=>toggleWatch(a.id)}>
          <Star size={16} strokeWidth={1.5} fill={watch.has(a.id)?"currentColor":"none"} />
        </button>
      </div>

      <div className="dgrid">
        <div style={{ display:"grid", gap:14, alignContent:"start" }}>
          <div className="shell card"><div className="core">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:10, marginBottom:10, flexWrap:"wrap" }}>
              <div className="cardT" style={{ margin:0 }}>Price · {tf} <Delta v={pchg} size={11.5} /></div>
              <div className="tfrow">
                {Object.keys(TFS).map(k=>(
                  <button key={k} className={"tfbtn"+(tf===k?" on":"")} onClick={()=>setTf(k)}>{k}</button>
                ))}
              </div>
            </div>
            <div style={{ height:264 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top:6, right:2, left:2, bottom:0 }}>
                  <defs>
                    <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={up?"#00E58E":"#FF5A6E"} stopOpacity={0.26} />
                      <stop offset="100%" stopColor={up?"#00E58E":"#FF5A6E"} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="t" hide /><YAxis domain={["auto","auto"]} hide />
                  <Tooltip content={<ChartTip />} cursor={{ stroke:"rgba(255,255,255,0.15)", strokeDasharray:"3 3" }} />
                  <Area type="monotone" dataKey="v" stroke={up?"#00E58E":"#FF5A6E"} strokeWidth={2}
                    fill={"url(#"+gid+")"} animationDuration={700} animationEasing="ease-out" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div></div>

          <div className="shell card"><div className="core">
            <div className="cardT">About</div>
            <p style={{ fontSize:13.5, lineHeight:1.7, color:"var(--dim)" }}>{a.desc}</p>
          </div></div>

          <div className="shell card"><div className="core">
            <div className="cardT">Recent transactions</div>
            <div style={{ overflowX:"auto" }}>
              <div style={{ minWidth:480 }}>
                {txs.map((t,i)=>(
                  <div className="txrow" key={i}>
                    <span className={"mono "+(t.buy?"up":"down")} style={{ fontWeight:600 }}>{t.buy?"Buy":"Sell"}</span>
                    <span className="mono" style={{ color:"var(--ink)" }}>{t.amt>=100?fInt(Math.round(t.amt)):t.amt.toFixed(2)} {a.sym}</span>
                    <span className="mono" style={{ color:"var(--dim)" }}>{fMoney(t.usd)}</span>
                    <span className="mono" style={{ color:"var(--faint)" }}>{t.addr}</span>
                    <span className="mono" style={{ color:"var(--faint)", textAlign:"right" }}>{t.when}</span>
                  </div>
                ))}
              </div>
            </div>
          </div></div>
        </div>

        <div style={{ display:"grid", gap:14, alignContent:"start" }}>
          <div className="shell card"><div className="core">
            <div className="cardT">Key stats</div>
            <div className="kv"><span className="k">Market cap</span><span className="mono">{fMoney(a.mcap)}</span></div>
            <div className="kv"><span className="k">Volume 24h</span><span className="mono">{fMoney(a.vol)}</span></div>
            <div className="kv"><span className="k">Holders</span><span className="mono">{fInt(a.holders)}</span></div>
            <div className="kv"><span className="k">Supply</span><span className="mono">{fInt(a.supply)} {a.sym}</span></div>
            <div className="kv"><span className="k">7d / 30d</span><span><Delta v={a.chg7} size={12} /> <span style={{ color:"var(--faint)" }}>/</span> <Delta v={a.chg30} size={12} /></span></div>
          </div></div>

          {a.yld>0 && (
            <div className="shell card"><div className="core">
              <div className="cardT">{isTr?"Yield":"Dividend & yield"}</div>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
                <span className="mono up" style={{ fontSize:26, fontWeight:600 }}>{a.yld.toFixed(2)}%</span>
                <span style={{ fontSize:11, color:"var(--faint)" }}>{isTr?"APY":"annual"}</span>
              </div>
              <p style={{ fontSize:12, color:"var(--dim)", lineHeight:1.6, marginTop:8 }}>
                {isTr ? "Accrues daily into token NAV. No claim step required."
                  : isRE ? "Net rental income streamed to holders monthly, on-chain. Next distribution: Aug 1, 2026."
                  : "Dividends passed through to token holders on the underlying pay date. Next ex-date tracked on-chain."}
              </p>
            </div></div>
          )}

          <AlertCard a={a} alerts={alerts} setAlerts={setAlerts} />

          <div className="shell card"><div className="core">
            <div className="cardT">Top holders</div>
            {holders.map(h=>(
              <div className="hrow" key={h.rank}>
                <span className="idx" style={{ width:14 }}>{h.rank}</span>
                <span className="mono" style={{ fontSize:11.5, color:"var(--dim)", width:96 }}>{h.addr}</span>
                <span className="tag" style={{ whiteSpace:"nowrap" }}>{h.tag}</span>
                <div className="htrack"><div className="hfill" style={{ width:Math.min(h.pct*6,100)+"%" }} /></div>
                <span className="mono" style={{ fontSize:11.5, width:44, textAlign:"right" }}>{h.pct.toFixed(1)}%</span>
              </div>
            ))}
          </div></div>

          <AICard a={a} holders={holders} />

          <div className="shell card"><div className="core">
            <div className="cardT">Related RWAs</div>
            <div className="relgrid">
              {related.map(r=>(
                <div className="relcard" key={r.id} onClick={()=>open(r.id)}>
                  <div style={{ display:"flex", alignItems:"center", gap:9, minWidth:0 }}>
                    <AssetIcon a={r} size={26} />
                    <div className="symwrap"><div className="sym" style={{ fontSize:12.5 }}>{r.sym}</div><div className="nm">{r.name}</div></div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div className="mono" style={{ fontSize:12.5, fontWeight:600 }}>{fPrice(r.price)}</div>
                    <Delta v={r.chg24} size={11} />
                  </div>
                </div>
              ))}
            </div>
          </div></div>
        </div>
      </div>
    </div>
  );
}

/* ================================ APP ================================ */

export default function RWAScan(){
  const assets = useMemo(buildAssets, []);
  const [view, setView] = useState("screener");
  const [sel, setSel] = useState(null);
  const [query, setQuery] = useState("");
  const [watch, setWatch] = useState(new Set(["HOOD","USTB3M","LAND"]));
  const [holdings, setHoldings] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [block, setBlock] = useState(8412907);

  useEffect(()=>{
    const t = setInterval(()=>setBlock(b=>b+1+Math.floor(Math.random()*3)), 1400);
    return ()=>clearInterval(t);
  },[]);

  const open = id => { setSel(id); window.scrollTo({ top:0 }); };
  const nav = v => { setView(v); setSel(null); if(v!=="screener") setQuery(""); };
  const toggleWatch = id => setWatch(w=>{ const n=new Set(w); n.has(id)?n.delete(id):n.add(id); return n; });
  const selAsset = sel ? assets.find(a=>a.id===sel) : null;
  const watched = assets.filter(a=>watch.has(a.id));

  return (
    <div className="rw">
      <style>{CSS}</style>
      <div className="orbs" /><div className="noise" />
      <Header view={view} setView={nav} query={query} setQuery={setQuery} alertCount={alerts.length} block={block} />
      <div className="wrap" style={{ paddingBottom:20 }}>
        {selAsset ? (
          <AssetDetail a={selAsset} assets={assets} back={()=>setSel(null)} open={open}
            watch={watch} toggleWatch={toggleWatch} alerts={alerts} setAlerts={setAlerts} />
        ) : view==="screener" ? (
          <>
            {!query && (
              <div className="hero rise d1">
                <span className="eyebrow"><span className="dot" /> Live on Robinhood Chain</span>
                <h1>The home of <em>real-world assets</em> on Robinhood Chain.</h1>
                <p>Every tokenized stock, ETF, treasury, property and commodity on the chain — discovered,
                tracked and analyzed in one place, with real-time on-chain data.</p>
              </div>
            )}
            {!query && <StatsStrip assets={assets} />}
            {!query && <Trending assets={assets} open={open} />}
            <AssetTable assets={assets} open={open} watch={watch} toggleWatch={toggleWatch}
              title="Screener" subtitle={query?("Results for \""+query+"\""):"All RWAs"} query={query} />
          </>
        ) : view==="watchlist" ? (
          watched.length ? (
            <AssetTable assets={watched} open={open} watch={watch} toggleWatch={toggleWatch}
              title="Watchlist" subtitle="Assets you follow" filters={false} />
          ) : (
            <div className="zone rise d1"><div className="shell"><div className="core">
              <EmptyState icon={Star} text="Your watchlist is empty. Star any RWA in the screener to follow it here."
                cta="Browse RWAs" onCta={()=>nav("screener")} />
            </div></div></div>
          )
        ) : (
          <Portfolio assets={assets} holdings={holdings} setHoldings={setHoldings} open={open} />
        )}
        <Footer />
      </div>
    </div>
  );
}
