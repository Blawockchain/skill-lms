import { useState, useEffect, useRef, useCallback } from "react";

const DOMAINS = [
  {
    id:"gtm", label:"GTM Engineering", emoji:"🚀", color:"#BE185D", accent:"#F9A8D4",
    tagline:"Growth loops, attribution & onchain analytics",
    mentalModel:"GTM Engineering is growth strategy you can execute alone — no waiting for headcount. You understand the data pipeline, write the query, build the experiment, and ship the landing page. The bottleneck shifts from team size to ideas.",
    concepts:[
      {name:"Growth Loops vs Funnels", desc:"Funnels are linear (acquire→convert→retain). Loops are compounding (user→action→more users). Find your loop before optimising your funnel."},
      {name:"SQL for Growth", desc:"Cohort retention queries, funnel analysis, LTV calculation. Every growth insight starts with a SQL query. Know window functions cold."},
      {name:"Onchain Analytics", desc:"Dune Analytics: SQL on blockchain data. Flipside. The Graph. Onchain KPIs: DAU, TVL, trading volume, wallet retention."},
      {name:"Experiment Design", desc:"Statistical significance. Sample size calculators. Novelty effects. Network effects that invalidate A/B tests. When to ship without testing."},
      {name:"Attribution Modeling", desc:"First-touch, last-touch, linear, data-driven. Crypto attribution is harder (anon wallets). UTM params + wallet address = your identity graph."},
      {name:"Product-Led Growth", desc:"The product is the distribution channel. Virality coefficient k. Aha moments. Time-to-value optimisation. How Base dapps should think about onboarding."},
      {name:"Lifecycle Marketing Engineering", desc:"Triggered campaigns based on user actions. Wallet-based segmentation. 'User hasn't traded in 7 days' → push notification. Build the pipeline, not just the message."},
      {name:"Landing Page & Copy Engineering", desc:"CRO fundamentals. Above-the-fold clarity. Social proof mechanics. You should be able to ship a high-converting landing page in a day."},
    ],
    project:"Build the definitive Base India growth dashboard on Dune: wallet growth, trading volume by venue, user retention cohorts, stablecoin velocity. Make it something your CTR team actually uses as a default.",
    resources:["Reforge: Intro to Growth","Lenny Rachitsky's Newsletter","Dune Analytics docs","Hex.tech for notebooks"]
  },
  {
    id:"defi", label:"DeFi Mechanics", emoji:"💱", color:"#D97706", accent:"#FCD34D",
    tagline:"AMMs, MEV & protocol math",
    mentalModel:"DeFi protocols are incentive machines expressed as smart contracts. Every parameter — fee tier, liquidation threshold, funding rate — is a game-theoretic choice. Understand the math to see arbitrage, risk, and attack vectors others miss.",
    concepts:[
      {name:"AMM Math: x*y=k", desc:"Uniswap V2 constant product. Price = ratio of reserves. Slippage = function of trade size vs pool depth. Every DEX starts here."},
      {name:"Concentrated Liquidity (V3)", desc:"LPs provide liquidity in price ranges. Capital efficiency 4000x over V2. But impermanent loss is position-specific and complex."},
      {name:"Impermanent Loss", desc:"The divergence loss from holding assets in an AMM vs just holding them. Formula: 2√(p_ratio)/(1+p_ratio) − 1. Know this cold."},
      {name:"MEV: Maximal Extractable Value", desc:"Arbitrage, sandwich attacks, liquidations extracted by searchers. On Base: sequencer has some MEV, but less than L1. Affects your trading venue choices."},
      {name:"Lending Protocol Mechanics", desc:"Aave/Compound: utilisation-based interest rates (kink model). Health factor. Liquidation bonus. Why bad debt happens."},
      {name:"Perpetual Funding Rates", desc:"How perps stay pegged to spot. Funding = (mark - index) / interval. Positive funding: longs pay shorts. This is a P&L input, not noise."},
      {name:"Order Book vs AMM", desc:"CLOB (dYdX, Hyperliquid): precise fills, no slippage for small orders. AMM: always liquid, slippage scales. Knowing when each is better is alpha."},
      {name:"Bridge Mechanics", desc:"Canonical bridge (slow, L1 security) vs third-party bridges (fast, trust assumptions). Liquidity networks vs lock-and-mint. Base's 7-day withdrawal window."},
    ],
    project:"Build a real-time MEV opportunity scanner for Base: monitor pending txs, identify sandwich opportunities, calculate expected profit. Don't execute — understand the math end-to-end.",
    resources:["Uniswap V2 whitepaper (6 pages)","Paradigm Research blog","flashbots.net MEV research","GMX V2 docs"]
  },
  {
    id:"ai", label:"AI Systems", emoji:"🧠", color:"#7C3AED", accent:"#A78BFA",
    tagline:"Memory, context & agents",
    mentalModel:"An LLM has no persistent memory by default — it's a stateless function. Everything it 'knows' during a task is just tokens in a window. The art is engineering what goes into that window, and what lives outside it.",
    concepts:[
      {name:"Tokenization & Attention", desc:"How text becomes numbers, and how the model 'attends' across them. The foundation of everything else you'll learn about LLMs."},
      {name:"Context Window Mechanics", desc:"What fits (tokens), what degrades (long-range recall), how position affects quality. ~200k tokens ≠ 200k quality tokens — recency and salience matter."},
      {name:"Memory Taxonomy", desc:"In-context (working), external/vector (long-term), episodic (event logs), semantic (facts). Each has different latency/fidelity tradeoffs."},
      {name:"RAG Architecture", desc:"Retrieval-Augmented Generation: chunk docs → embed → store in vector DB → retrieve top-k → inject into context. The standard pattern for agent 'memory'."},
      {name:"Agent Loops", desc:"ReAct pattern: Reason → Act → Observe → loop. How agents chain tool calls. Understanding this is understanding where they fail — and they do fail."},
      {name:"Embeddings & Similarity", desc:"High-dim vectors as meaning. Cosine similarity. Why semantic search beats keyword search. Critical for understanding RAG and memory retrieval."},
      {name:"Multi-Agent Orchestration", desc:"Supervisors, workers, shared state. How you design systems of agents where each has a narrow job. CrewAI, LangGraph patterns."},
      {name:"Prompt Engineering as Code", desc:"System prompts, few-shot examples, chain-of-thought. This is actual engineering — not just chat. Version control your prompts."},
    ],
    project:"Build a DeFi monitoring agent that ingests onchain events, stores them in a vector DB, and answers natural-language queries about trading patterns on Base.",
    resources:["Andrej Karpathy's 'Intro to LLMs' (YouTube)","Lilian Weng's blog: LLM Powered Agents","LlamaIndex docs: memory module","MemGPT paper"]
  },
  {
    id:"db", label:"Databases", emoji:"🗄️", color:"#0891B2", accent:"#67E8F9",
    tagline:"Query plans, indexes & latency",
    mentalModel:"A database doesn't 'run' your SQL — it compiles it into an execution plan, then picks the cheapest plan using statistics about your data. Once you can read that plan, you can explain and fix any slow query.",
    concepts:[
      {name:"Query Planner & EXPLAIN", desc:"The db translates SQL into a tree of operations. EXPLAIN ANALYZE shows cost, rows, actual time. Reading this is the core skill — not writing SQL."},
      {name:"Index Types", desc:"B-tree (range + equality), Hash (equality only), GIN (full-text, JSONB), GiST (geo, overlap). Wrong index type = index unused by planner."},
      {name:"Seq Scan vs Index Scan", desc:"When a full table scan beats an index (small tables, low selectivity). The planner decides — you need to understand why it makes that choice."},
      {name:"Join Algorithms", desc:"Nested Loop, Hash Join, Merge Join. Join order matters exponentially. This is why complex queries can be 100x slower than expected."},
      {name:"Cardinality & Statistics", desc:"Planner uses pg_statistic to estimate row counts. Stale stats = bad plans. ANALYZE refreshes them. This catches 40% of slow query issues."},
      {name:"TimescaleDB Hypertables", desc:"Time-series partitioning: data chunked by time. Queries on recent data only hit recent chunks. Critical for ContrarianBets' odds data."},
      {name:"Redis Data Structures", desc:"Strings, Hashes, Lists, Sorted Sets, Pub/Sub. Not just a cache — a real-time data structure server. Sorted Sets = leaderboards, rate limiting, live odds."},
      {name:"Connection Pooling & Latency", desc:"Why N+1 queries kill performance. pgBouncer. The difference between 1 query returning 1000 rows vs 1000 queries returning 1 row is enormous."},
    ],
    project:"Re-architect ContrarianBets' data layer: proper time-series indexes, Redis for live odds cache, continuous aggregates for pre-computed stats. Measure p95 query latency before and after.",
    resources:["Use The Index, Luke (usetheindexluke.com)","TimescaleDB docs: time_bucket()","Redis University RU101 (free)","Postgres EXPLAIN visualiser: explain.dalibo.com"]
  },
  {
    id:"quant", label:"Quant & Trading", emoji:"📈", color:"#DC2626", accent:"#FCA5A5",
    tagline:"Microstructure, models & alpha",
    mentalModel:"Markets are information-processing machines. Price is not truth — it's the current consensus of all participants' beliefs plus their capital constraints. Finding edge means finding where consensus is systematically wrong, or where you process information faster.",
    concepts:[
      {name:"Market Microstructure", desc:"Bid-ask spread as adverse selection cost. Market makers profit from uninformed flow, lose to informed flow. Why spreads widen before big moves."},
      {name:"Order Book Dynamics", desc:"Limit orders = passive liquidity. Market orders = aggression. Order flow imbalance predicts short-term price direction. Queue position matters enormously."},
      {name:"Statistical Arbitrage", desc:"Pairs trading: find cointegrated assets, trade the spread. The spread is mean-reverting (in theory). Cointegration ≠ correlation — this distinction is critical."},
      {name:"Factor Models", desc:"Alpha = return unexplained by factors (market, size, value, momentum). Crypto factors: beta, funding rate, developer activity, liquidity. Build your own factor."},
      {name:"Backtesting Methodology", desc:"Look-ahead bias, survivorship bias, overfitting. Walk-forward testing. Why your backtest always outperforms live. Sharpe is easy to fake in backtests."},
      {name:"Options & Greeks", desc:"Delta (direction), Gamma (convexity), Vega (vol), Theta (time decay). Even if you don't trade options, Greeks teach you how to think about risk dimensionally."},
      {name:"Execution & Slippage", desc:"TWAP, VWAP, implementation shortfall. Market impact models. Why execution strategy matters as much as signal for anything above $50k position size."},
      {name:"Crypto-Specific Alpha Sources", desc:"Funding rate arbitrage, basis trading (spot-perp), liquidation cascades, token unlock schedules, on-chain flow data. These are genuinely inefficient."},
    ],
    project:"Build a funding rate arbitrage monitor: track funding rates across 5 perp venues (Binance, Bybit, Hyperliquid, dYdX, GMX), flag when spread exceeds 0.1%, model cost of capital for the hedge. Paper trade for 2 weeks.",
    resources:["Ernie Chan: 'Algorithmic Trading' ch1-5","Marcos Lopez de Prado: 'Advances in Financial ML' ch1-4","QuantConnect Lean framework","Paper: 'Cross-Section of Crypto Returns'"]
  },
  {
    id:"contracts", label:"Smart Contracts", emoji:"⛓️", color:"#059669", accent:"#34D399",
    tagline:"EVM, gas & execution model",
    mentalModel:"The EVM is a stack machine — no floating point, no native strings, no concurrency. Every operation costs gas. Once you internalize this mental model, you can reason about contract behavior, cost, and attack surface without reading every line.",
    concepts:[
      {name:"EVM Architecture", desc:"Stack (max 1024 items), memory (volatile), storage (persistent, expensive). Execution is deterministic given same inputs + state. This determinism is the foundation of trust."},
      {name:"Opcodes & Gas", desc:"Every Solidity line compiles to opcodes (PUSH, ADD, SLOAD, SSTORE...). SLOAD = 2100 gas, SSTORE = 20k gas. Storage is the bottleneck for almost everything."},
      {name:"Transaction Lifecycle", desc:"Signed tx → mempool → sequencer (Base) → batch → L1 calldata. On Base: L2 execution fee + L1 data fee. Understanding this lets you model real costs."},
      {name:"ABI & Calldata", desc:"How function selectors + arguments are encoded. Why this matters: MEV bots read calldata before execution. Your tx is public in the mempool before confirmation."},
      {name:"Base L2 Architecture", desc:"Optimistic rollup: transactions executed on L2, fraud proofs settle on L1. OP Stack specifics — sequencer, batcher, proposer roles. Know Base's chain specifically."},
      {name:"Common Patterns", desc:"ERC-20/721/1155. Proxy/upgradeable (UUPS, Transparent). Access control. Understanding these standard patterns lets you audit any contract quickly."},
      {name:"Reentrancy & Vulnerabilities", desc:"The DAO hack model. Checks-Effects-Interactions pattern. Flash loans. Integer overflow. Reading audit reports teaches faster than any textbook."},
      {name:"Events & Indexing", desc:"Events are the API of the blockchain. How The Graph indexes them. Why your app's data layer entirely depends on thoughtful event design."},
    ],
    project:"Deploy a minimal prediction market contract on Base Sepolia. Understand every line of the ABI. Index its events with The Graph. Build a frontend that reads live contract state.",
    resources:["Cyfrin Updraft: Solidity Fundamentals (free)","Uniswap V2 source code (200 lines)","Solodit.xyz — audit reports","noxx EVM Deep Dive (blog series)"]
  },
];

const LEVELS=[{name:"Novice",min:0,max:200,color:"#9CA3AF",badge:"○"},{name:"Apprentice",min:200,max:500,color:"#60A5FA",badge:"◎"},{name:"Practitioner",min:500,max:1000,color:"#C084FC",badge:"●"},{name:"Expert",min:1000,max:2000,color:"#FBBF24",badge:"◈"},{name:"Master",min:2000,max:9999,color:"#F87171",badge:"✦"}];
const XP={study:10,quizRight:30,quizWrong:5,sr:20,feynman:50,project:150};
const TIPS=["Projects beat courses 10:1 — build before you feel ready.","If you can't explain a concept simply, you don't own it yet.","Spaced repetition works because forgetting is the mechanism of memory.","The Feynman technique: teach it to a 10-year-old. Gaps become obvious.","One deep work session beats five shallow ones. Protect your mornings.","Read source code. Uniswap V2 is 200 lines. The OP Stack specs are free.","Connect the domains: agent memory + DB query + onchain data = your moat.","Weekly review: what did I build? What broke? What's still confusing?"];

function sm2(quality,card={}){let{ef=2.5,interval=1,reps=0}=card;if(quality>=3){interval=reps===0?1:reps===1?6:Math.round(interval*ef);reps++;}else{interval=1;reps=0;}ef=Math.max(1.3,ef+0.1-(5-quality)*(0.08+(5-quality)*0.02));return{ef,interval,reps,nextReview:Date.now()+interval*86400000};}
const getLevel=xp=>LEVELS.find(l=>xp>=l.min&&xp<l.max)||LEVELS[LEVELS.length-1];
const getLvlPct=xp=>{const l=getLevel(xp);return l.max===9999?100:Math.round(((xp-l.min)/(l.max-l.min))*100);};
const cKey=(did,cname)=>`${did}__${cname.replace(/\W+/g,"_")}`;

function lsGet(key){try{const v=localStorage.getItem(key);return v?JSON.parse(v):null;}catch{return null;}}
function lsSet(key,val){try{localStorage.setItem(key,JSON.stringify(val));}catch(e){console.warn("storage err",e);}}

async function claudeCall(messages,system){
  try{
    const res=await fetch("/api/claude",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages,system})});
    const data=await res.json();
    return data.text||"No response.";
  }catch(e){return`Error: ${e.message}`;}
}

async function genQuiz(domain,concept){
  const txt=await claudeCall([{role:"user",content:`Generate a quiz question for the concept "${concept.name}" in ${domain.label}.\nContext: ${concept.desc}\nReturn ONLY valid JSON, no markdown: {"question":"...","options":["A: ...","B: ...","C: ...","D: ..."],"correct":0,"explanation":"..."}`}],"You are a technical educator. Return ONLY a valid JSON object with no markdown wrapping.");
  try{return JSON.parse(txt.replace(/```json?|```/g,"").trim());}catch{return null;}
}

async function tutorChat(msgs,concept,domain,mode){
  const modes={explain:`Explain "${concept.name}" clearly in under 200 words. Use concrete analogies and one practical example. End with the single most important insight.`,feynman:`The student is trying to explain "${concept.name}" back to you. Listen carefully. If their explanation reveals gaps, ask ONE precise Socratic question targeting the specific gap. If solid, confirm and deepen one dimension.`,deep:`Go deep on "${concept.name}" — technical mechanics, specific numbers, formulas, edge cases, failure modes. Assume basics, target genuine mastery. Reference real systems.`,quiz:`Ask ONE probing question about "${concept.name}" that tests practical understanding, not just recall. Something they'd encounter building real systems.`};
  return claudeCall(msgs,`You are an elite tutor in ${domain.label} specialising in "${concept.name}". Context: ${concept.desc}\n\nMode: ${modes[mode]||modes.explain}\n\nStudent: Works at Coinbase on Base L2 growth, building ContrarianBets (quant trading system), based in India, late 20s. Technically curious, commercially oriented. Be concise, direct, technically sharp. No filler.`);
}

async function evalProject(domain,notes){
  return claudeCall([{role:"user",content:`Project Goal: ${domain.project}\n\nStudent's progress notes:\n${notes}`}],`You are a senior ${domain.label} engineer evaluating a student's project. Respond in EXACTLY this format:\n\n✅ WHAT'S SOLID\n- [point]\n- [point]\n\n⚠️ GAPS TO CLOSE\n- [point]\n- [point]\n\n🎯 NEXT CONCRETE STEP\n[One specific actionable step for this week]\n\nMax 220 words. Be direct and technically precise.`);
}

const Ring=({pct,size=54,stroke=3.5,color,bg="rgba(255,255,255,0.07)"})=>{const r=(size-stroke*2)/2;const circ=2*Math.PI*r;return(<svg width={size} height={size} style={{transform:"rotate(-90deg)",display:"block",flexShrink:0}}><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke}/><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={`${(pct/100)*circ} ${circ}`} strokeLinecap="round" style={{transition:"stroke-dasharray 0.6s ease"}}/></svg>);};
const Pill=({color,children})=>(<span style={{background:`${color}20`,color,border:`1px solid ${color}40`,borderRadius:4,padding:"1px 7px",fontSize:10,fontFamily:"'IBM Plex Mono',monospace",letterSpacing:"0.03em"}}>{children}</span>);
const Btn=({onClick,children,style={},disabled=false})=>{const base={background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"8px 14px",color:"rgba(255,255,255,0.85)",cursor:disabled?"not-allowed":"pointer",fontSize:12,fontFamily:"'IBM Plex Mono',monospace",transition:"all 0.15s",opacity:disabled?0.45:1,letterSpacing:"0.02em",...style};return <button onClick={onClick} disabled={disabled} style={base} onMouseEnter={e=>{if(!disabled){e.currentTarget.style.background="rgba(255,255,255,0.1)";}}} onMouseLeave={e=>{e.currentTarget.style.background=base.background;}}>{children}</button>;};

export default function App(){
  const[view,setView]=useState("cmd");
  const[domain,setDomain]=useState(null);
  const[concept,setConcept]=useState(null);
  const[tutorMode,setTutorMode]=useState("explain");
  const[tutorMsgs,setTutorMsgs]=useState([]);
  const[tutorInput,setTutorInput]=useState("");
  const[tutorLoading,setTutorLoading]=useState(false);
  const[quiz,setQuiz]=useState(null);
  const[quizLoading,setQuizLoading]=useState(false);
  const[quizAns,setQuizAns]=useState(null);
  const[projDomain,setProjDomain]=useState(null);
  const[projNotes,setProjNotes]=useState("");
  const[projFeedback,setProjFeedback]=useState("");
  const[projLoading,setProjLoading]=useState(false);
  const[stats,setStats]=useState({xp:0,streak:1});
  const[progress,setProgress]=useState({});
  const[loaded,setLoaded]=useState(false);
  const[tip]=useState(TIPS[Math.floor(Math.random()*TIPS.length)]);
  const[toast,setToast]=useState(null);
  const[srIdx,setSrIdx]=useState(0);
  const chatEnd=useRef(null);

  useEffect(()=>{const saved=lsGet("lms_v4");if(saved){setStats(saved.stats||{xp:0,streak:1});setProgress(saved.progress||{});}setLoaded(true);},[]);
  useEffect(()=>{if(loaded)lsSet("lms_v4",{stats,progress});},[stats,progress,loaded]);
  useEffect(()=>{chatEnd.current?.scrollIntoView({behavior:"smooth"});},[tutorMsgs]);

  const showToast=useCallback((msg)=>{setToast(msg);setTimeout(()=>setToast(null),2200);},[]);
  const addXP=useCallback((n,label)=>{setStats(s=>({...s,xp:s.xp+n}));showToast(`+${n} XP${label?" · "+label:""}`);},[showToast]);
  const markStudied=useCallback((did,cname)=>{const key=cKey(did,cname);setProgress(p=>{if(p[key]?.studied)return p;addXP(XP.study,"concept studied");return{...p,[key]:{...p[key],studied:true,studiedAt:Date.now()}};});},[addXP]);

  const getDue=()=>{const items=[];DOMAINS.forEach(d=>d.concepts.forEach(c=>{const e=progress[cKey(d.id,c.name)];if(e?.studied&&(!e.sr?.nextReview||e.sr.nextReview<=Date.now()))items.push({d,c});}));return items;};
  const domainPct=d=>Math.round(d.concepts.filter(c=>progress[cKey(d.id,c.name)]?.studied).length/d.concepts.length*100);
  const totalStudied=Object.values(progress).filter(p=>p.studied).length;
  const totalConcepts=DOMAINS.reduce((s,d)=>s+d.concepts.length,0);
  const due=getDue();
  const level=getLevel(stats.xp);
  const lvlPct=getLvlPct(stats.xp);
  const overallPct=Math.round((totalStudied/totalConcepts)*100);

  const openTutor=useCallback((d,c,mode="explain")=>{
    setDomain(d);setConcept(c);setTutorMode(mode);
    const greeting={explain:`Let me walk you through **${c.name}**. Ready?`,feynman:`Explain **${c.name}** back to me in your own words. Don't worry about gaps — that's exactly what we're looking for.`,deep:`Let's go deep on **${c.name}**. I'll assume basics and push toward real mastery.`,quiz:`I'll test your understanding of **${c.name}** with a practical question.`};
    setTutorMsgs([{role:"assistant",content:greeting[mode]||greeting.explain}]);
    markStudied(d.id,c.name);setView("tutor");
  },[markStudied]);

  const sendTutor=async()=>{
    if(!tutorInput.trim()||tutorLoading)return;
    const newMsgs=[...tutorMsgs,{role:"user",content:tutorInput}];
    setTutorMsgs(newMsgs);setTutorInput("");setTutorLoading(true);
    const reply=await tutorChat(newMsgs,concept,domain,tutorMode);
    setTutorMsgs(m=>[...m,{role:"assistant",content:reply}]);
    addXP(tutorMode==="feynman"?XP.feynman:5,tutorMode==="feynman"?"Feynman session":"tutor");
    setTutorLoading(false);
  };

  const startQuiz=async(d,c)=>{setDomain(d);setConcept(c);setQuiz(null);setQuizAns(null);setQuizLoading(true);setView("quiz");const q=await genQuiz(d,c);setQuiz(q);setQuizLoading(false);};

  const answerQuiz=idx=>{
    if(quizAns!==null||!quiz)return;setQuizAns(idx);
    const correct=idx===quiz.correct;
    addXP(correct?XP.quizRight:XP.quizWrong,correct?"correct!":"wrong (keep going)");
    const key=cKey(domain.id,concept.name);
    setProgress(p=>({...p,[key]:{...p[key],sr:sm2(correct?5:2,p[key]?.sr)}}));
  };

  const rateSR=q=>{
    const items=getDue();if(!items.length)return;
    const cur=items[srIdx%items.length];
    const key=cKey(cur.d.id,cur.c.name);
    setProgress(p=>({...p,[key]:{...p[key],sr:sm2(q,p[key]?.sr)}}));
    addXP(XP.sr,"review");setSrIdx(i=>i+1);
  };

  const submitProj=async()=>{
    if(!projNotes.trim()||!projDomain)return;
    setProjLoading(true);setProjFeedback("");
    const fb=await evalProject(projDomain,projNotes);
    setProjFeedback(fb);addXP(XP.project,"project feedback");setProjLoading(false);
  };

  const BG="#07070f";
  const card={background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:12};
  const mono={fontFamily:"'IBM Plex Mono',monospace"};
  const NAVH=62;
  const MW=580;

  const ViewCmd=()=>(
    <div style={{padding:"20px 16px",paddingBottom:NAVH+24,maxWidth:MW,margin:"0 auto"}}>
      <div style={{...card,padding:"20px",marginBottom:14,background:`linear-gradient(135deg,${level.color}14,transparent 70%)`,borderColor:`${level.color}25`,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-20,right:-20,fontSize:80,opacity:0.04,pointerEvents:"none"}}>{level.badge}</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div>
            <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.3)",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:5}}>Current Level</div>
            <div style={{fontSize:24,fontWeight:700,color:level.color,letterSpacing:"-0.03em"}}>{level.badge} {level.name}</div>
            <div style={{...mono,fontSize:11,color:"rgba(255,255,255,0.38)",marginTop:3}}>{stats.xp.toLocaleString()} XP · {stats.streak}d streak 🔥</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.3)",letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:5}}>Overall</div>
            <div style={{fontSize:22,fontWeight:700}}>{overallPct}<span style={{fontSize:13,color:"rgba(255,255,255,0.3)"}}>%</span></div>
            <div style={{...mono,fontSize:10,color:"rgba(255,255,255,0.28)"}}>{totalStudied}/{totalConcepts} studied</div>
          </div>
        </div>
        <div style={{height:5,background:"rgba(255,255,255,0.07)",borderRadius:3,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${lvlPct}%`,background:`linear-gradient(90deg,${level.color},${level.color}88)`,borderRadius:3,transition:"width 0.6s ease"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
          <span style={{...mono,fontSize:9,color:"rgba(255,255,255,0.22)"}}>{level.name}</span>
          <span style={{...mono,fontSize:9,color:"rgba(255,255,255,0.22)"}}>{level.max===9999?"∞":LEVELS[LEVELS.indexOf(level)+1]?.name}</span>
        </div>
      </div>
      {due.length>0&&(
        <div onClick={()=>{setSrIdx(0);setView("practice");}} style={{...card,padding:"12px 16px",marginBottom:14,background:"rgba(251,191,36,0.06)",borderColor:"rgba(251,191,36,0.22)",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:13,fontWeight:600,color:"#FBBF24"}}>📚 {due.length} review{due.length!==1?"s":""} due today</div>
            <div style={{...mono,fontSize:10,color:"rgba(255,255,255,0.32)",marginTop:2}}>Spaced repetition · +{due.length*XP.sr} XP available</div>
          </div>
          <span style={{color:"rgba(255,255,255,0.3)",fontSize:20}}>›</span>
        </div>
      )}
      <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:10}}>Domain Mastery</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
        {DOMAINS.map(d=>{
          const pct=domainPct(d);const studied=d.concepts.filter(c=>progress[cKey(d.id,c.name)]?.studied).length;
          return(
            <div key={d.id} onClick={()=>{setDomain(d);setView("domain");}} style={{...card,padding:"13px 12px",cursor:"pointer",transition:"all 0.18s",display:"flex",gap:10,alignItems:"center"}}
              onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.055)";e.currentTarget.style.borderColor=`${d.accent}35`;}}
              onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.03)";e.currentTarget.style.borderColor="rgba(255,255,255,0.07)";}}>
              <div style={{position:"relative",flexShrink:0}}>
                <Ring pct={pct} color={d.accent} size={50} stroke={3}/>
                <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:17}}>{d.emoji}</div>
              </div>
              <div style={{minWidth:0}}>
                <div style={{fontSize:11.5,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginBottom:2}}>{d.label}</div>
                <div style={{...mono,fontSize:10,color:d.accent}}>{pct}%</div>
                <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.24)",marginTop:1}}>{studied}/{d.concepts.length} done</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{...card,padding:"13px 16px",borderColor:"rgba(255,255,255,0.05)"}}>
        <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.25)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:6}}>Today&apos;s Principle</div>
        <div style={{fontSize:12.5,color:"rgba(255,255,255,0.6)",lineHeight:1.6,fontStyle:"italic"}}>"{tip}"</div>
      </div>
    </div>
  );

  const ViewDomain=()=>{
    if(!domain)return null;
    return(
      <div style={{padding:"16px",paddingBottom:NAVH+24,maxWidth:MW,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <button onClick={()=>setView("cmd")} style={{background:"none",border:"none",color:"rgba(255,255,255,0.35)",cursor:"pointer",fontSize:22,padding:"0 4px 0 0",lineHeight:1}}>‹</button>
          <span style={{fontSize:26}}>{domain.emoji}</span>
          <div>
            <div style={{fontSize:17,fontWeight:700,letterSpacing:"-0.02em"}}>{domain.label}</div>
            <div style={{...mono,fontSize:10,color:domain.accent,marginTop:1}}>{domain.tagline}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:6,overflowX:"auto",marginBottom:14,paddingBottom:4}}>
          {DOMAINS.map(d=>(
            <button key={d.id} onClick={()=>setDomain(d)} style={{background:domain.id===d.id?`${d.color}30`:"rgba(255,255,255,0.04)",border:`1px solid ${domain.id===d.id?`${d.accent}60`:"rgba(255,255,255,0.08)"}`,borderRadius:20,padding:"4px 12px",color:domain.id===d.id?d.accent:"rgba(255,255,255,0.4)",fontSize:12,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit",transition:"all 0.15s"}}>{d.emoji} {d.label}</button>
          ))}
        </div>
        <div style={{...card,padding:"13px 15px",marginBottom:16,background:`linear-gradient(135deg,${domain.color}10,transparent)`,borderColor:`${domain.color}22`}}>
          <div style={{...mono,fontSize:9,color:domain.accent,letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:6}}>Core Mental Model</div>
          <p style={{margin:0,fontSize:12.5,color:"rgba(255,255,255,0.7)",lineHeight:1.7,fontStyle:"italic"}}>"{domain.mentalModel}"</p>
        </div>
        <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:10}}>
          Concepts · {domain.concepts.filter(c=>progress[cKey(domain.id,c.name)]?.studied).length}/{domain.concepts.length} studied
        </div>
        {domain.concepts.map((c,i)=>{
          const p=progress[cKey(domain.id,c.name)];const studied=!!p?.studied;
          const isDue=p?.sr?.nextReview&&p.sr.nextReview<=Date.now();
          return(
            <div key={c.name} style={{...card,padding:"12px 14px",marginBottom:8,borderColor:studied?`${domain.accent}28`:"rgba(255,255,255,0.07)",transition:"all 0.15s"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <div style={{display:"flex",gap:8,alignItems:"baseline",flex:1,minWidth:0,marginRight:8}}>
                  <span style={{...mono,fontSize:9,color:studied?domain.accent:"rgba(255,255,255,0.2)",fontWeight:700,flexShrink:0}}>{String(i+1).padStart(2,"0")}</span>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,color:studied?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.55)",marginBottom:3}}>{c.name}</div>
                    <div style={{fontSize:11.5,color:"rgba(255,255,255,0.38)",lineHeight:1.5}}>{c.desc.substring(0,90)}…</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:4,flexShrink:0}}>
                  {studied&&<Pill color={domain.accent}>✓</Pill>}
                  {isDue&&<Pill color="#FBBF24">due</Pill>}
                </div>
              </div>
              <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                {[{mode:"explain",label:"Explain",icon:"🎓"},{mode:"feynman",label:"Feynman",icon:"🧪"},{mode:"deep",label:"Deep",icon:"🔬"},{mode:"quiz",label:"Quiz",icon:"⚡"}].map(btn=>(
                  <Btn key={btn.mode} onClick={()=>btn.mode==="quiz"?startQuiz(domain,c):openTutor(domain,c,btn.mode)} style={{fontSize:10.5,padding:"5px 9px"}}>{btn.icon} {btn.label}</Btn>
                ))}
              </div>
            </div>
          );
        })}
        <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase",margin:"18px 0 8px"}}>Resources</div>
        <div style={{...card,padding:"12px 15px",marginBottom:14}}>
          {domain.resources.map((r,i)=>(
            <div key={i} style={{display:"flex",gap:8,marginBottom:i<domain.resources.length-1?8:0,fontSize:12,color:"rgba(255,255,255,0.55)",alignItems:"flex-start"}}>
              <span style={{color:domain.accent,flexShrink:0}}>›</span>{r}
            </div>
          ))}
        </div>
        <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:8}}>Capstone Project</div>
        <div style={{...card,padding:"14px 15px",background:`${domain.color}0c`,borderColor:`${domain.color}22`}}>
          <p style={{margin:"0 0 12px",fontSize:12.5,color:"rgba(255,255,255,0.65)",lineHeight:1.7}}>{domain.project}</p>
          <Btn onClick={()=>{setProjDomain(domain);setProjFeedback("");setProjNotes("");setView("projects");}}>Submit Progress +{XP.project} XP →</Btn>
        </div>
      </div>
    );
  };

  const ViewTutor=()=>{
    if(!domain||!concept)return null;
    const modes=[{id:"explain",icon:"🎓",label:"Explain"},{id:"feynman",icon:"🧪",label:"Feynman"},{id:"deep",icon:"🔬",label:"Deep"},{id:"quiz",icon:"⚡",label:"Quiz"}];
    return(
      <div style={{display:"flex",flexDirection:"column",height:`calc(100vh - ${NAVH}px)`,maxWidth:MW,margin:"0 auto"}}>
        <div style={{padding:"10px 14px",borderBottom:"1px solid rgba(255,255,255,0.07)",display:"flex",gap:10,alignItems:"center",flexShrink:0}}>
          <button onClick={()=>setView("domain")} style={{background:"none",border:"none",color:"rgba(255,255,255,0.35)",cursor:"pointer",fontSize:22,padding:0,lineHeight:1}}>‹</button>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{concept.name}</div>
            <div style={{...mono,fontSize:9.5,color:domain.accent,marginTop:1}}>{domain.label}</div>
          </div>
          <Pill color="#FBBF24">+XP per msg</Pill>
        </div>
        <div style={{display:"flex",borderBottom:"1px solid rgba(255,255,255,0.07)",flexShrink:0}}>
          {modes.map(m=>(
            <button key={m.id} onClick={()=>{setTutorMode(m.id);openTutor(domain,concept,m.id);}} style={{flex:1,background:"none",border:"none",borderBottom:tutorMode===m.id?`2px solid ${domain.accent}`:"2px solid transparent",cursor:"pointer",padding:"9px 4px",fontSize:11,color:tutorMode===m.id?domain.accent:"rgba(255,255,255,0.3)",fontFamily:"inherit",transition:"all 0.15s",marginBottom:-1}}>{m.icon} {m.label}</button>
          ))}
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"14px"}}>
          {tutorMsgs.map((m,i)=>(
            <div key={i} style={{marginBottom:10,display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
              <div style={{maxWidth:"86%",padding:"10px 13px",borderRadius:m.role==="user"?"12px 12px 3px 12px":"12px 12px 12px 3px",background:m.role==="user"?`${domain.color}40`:"rgba(255,255,255,0.055)",fontSize:13,color:"rgba(255,255,255,0.88)",lineHeight:1.65,whiteSpace:"pre-wrap",border:m.role==="assistant"?"1px solid rgba(255,255,255,0.06)":"none"}}>{m.content}</div>
            </div>
          ))}
          {tutorLoading&&<div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:"rgba(255,255,255,0.28)",padding:"6px 0"}}>thinking…</div>}
          <div ref={chatEnd}/>
        </div>
        <div style={{padding:"10px 14px",borderTop:"1px solid rgba(255,255,255,0.07)",display:"flex",gap:8,flexShrink:0}}>
          <textarea value={tutorInput} onChange={e=>setTutorInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendTutor();}}} placeholder={tutorMode==="feynman"?"Explain the concept in your own words…":"Ask anything…"} rows={2}
            style={{flex:1,background:"rgba(255,255,255,0.045)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"9px 12px",color:"rgba(255,255,255,0.88)",fontSize:13,fontFamily:"inherit",resize:"none",outline:"none",lineHeight:1.5}}/>
          <Btn onClick={sendTutor} disabled={tutorLoading||!tutorInput.trim()} style={{padding:"9px 14px",background:`${domain.color}35`,borderColor:`${domain.color}55`,alignSelf:"flex-end"}}>→</Btn>
        </div>
      </div>
    );
  };

  const ViewQuiz=()=>(
    <div style={{padding:"16px",paddingBottom:NAVH+24,maxWidth:MW,margin:"0 auto"}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
        <button onClick={()=>setView("domain")} style={{background:"none",border:"none",color:"rgba(255,255,255,0.35)",cursor:"pointer",fontSize:22,padding:0}}>‹</button>
        <div>
          <div style={{fontSize:14,fontWeight:600}}>Quick Quiz ⚡</div>
          <div style={{...mono,fontSize:9.5,color:domain?.accent,marginTop:1}}>{concept?.name} · {domain?.label}</div>
        </div>
      </div>
      {quizLoading&&<div style={{textAlign:"center",padding:"48px 0"}}><div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:"rgba(255,255,255,0.3)"}}>Generating question…</div></div>}
      {!quizLoading&&quiz&&(
        <>
          <div style={{...card,padding:"18px",marginBottom:14,fontSize:14,color:"rgba(255,255,255,0.9)",lineHeight:1.75}}>{quiz.question}</div>
          {quiz.options.map((opt,i)=>{
            const isCorrect=i===quiz.correct;const isSelected=i===quizAns;const revealed=quizAns!==null;
            const bg=revealed&&isCorrect?"rgba(52,211,153,0.1)":revealed&&isSelected&&!isCorrect?"rgba(239,68,68,0.1)":"rgba(255,255,255,0.03)";
            const border=revealed&&isCorrect?"rgba(52,211,153,0.4)":revealed&&isSelected&&!isCorrect?"rgba(239,68,68,0.4)":"rgba(255,255,255,0.08)";
            return(<div key={i} onClick={()=>answerQuiz(i)} style={{...card,padding:"12px 15px",marginBottom:8,cursor:revealed?"default":"pointer",background:bg,borderColor:border,transition:"all 0.2s",fontSize:13,color:"rgba(255,255,255,0.8)",lineHeight:1.5}}>{opt}</div>);
          })}
          {quizAns!==null&&(
            <div style={{...card,padding:"15px",marginTop:12,background:quizAns===quiz.correct?"rgba(52,211,153,0.06)":"rgba(239,68,68,0.06)",borderColor:quizAns===quiz.correct?"rgba(52,211,153,0.25)":"rgba(239,68,68,0.25)"}}>
              <div style={{fontSize:13,fontWeight:600,color:quizAns===quiz.correct?"#34D399":"#F87171",marginBottom:8}}>{quizAns===quiz.correct?`✓ Correct! +${XP.quizRight} XP`:`✗ Not quite. +${XP.quizWrong} XP anyway`}</div>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.65,marginBottom:12}}>{quiz.explanation}</div>
              <div style={{display:"flex",gap:8}}>
                <Btn onClick={()=>startQuiz(domain,concept)}>Try Another</Btn>
                <Btn onClick={()=>openTutor(domain,concept,"deep")}>Go Deeper</Btn>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

  const ViewPractice=()=>{
    const items=getDue();const idx=srIdx%Math.max(items.length,1);const cur=items[idx];
    return(
      <div style={{padding:"16px",paddingBottom:NAVH+24,maxWidth:MW,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase"}}>Spaced Repetition</div>
          <Pill color="#FBBF24">{items.length} due</Pill>
        </div>
        {items.length===0?(
          <div style={{...card,padding:"40px 20px",textAlign:"center"}}>
            <div style={{fontSize:36,marginBottom:12}}>🎉</div>
            <div style={{fontSize:15,fontWeight:600,marginBottom:8}}>All caught up!</div>
            <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:"rgba(255,255,255,0.32)",lineHeight:1.6}}>No reviews due. Keep studying new concepts.</div>
          </div>
        ):(
          <>
            <div style={{...card,padding:"18px",marginBottom:12,background:`linear-gradient(135deg,${cur.d.color}0e,transparent)`,borderColor:`${cur.d.color}22`}}>
              <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:14}}>
                <span style={{fontSize:22}}>{cur.d.emoji}</span>
                <div>
                  <div style={{...mono,fontSize:9.5,color:cur.d.accent,marginBottom:3}}>{cur.d.label}</div>
                  <div style={{fontSize:16,fontWeight:700,letterSpacing:"-0.02em",marginBottom:6}}>{cur.c.name}</div>
                  <div style={{fontSize:12.5,color:"rgba(255,255,255,0.45)",lineHeight:1.6}}>{cur.c.desc}</div>
                </div>
              </div>
              <div style={{...mono,fontSize:10,color:"rgba(255,255,255,0.3)",marginBottom:10}}>How well do you recall this right now?</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6}}>
                {[{q:1,label:"Blank",color:"#EF4444"},{q:2,label:"Fuzzy",color:"#F97316"},{q:3,label:"OK",color:"#FBBF24"},{q:4,label:"Good",color:"#34D399"},{q:5,label:"Perfect",color:"#60A5FA"}].map(({q,label,color})=>(
                  <button key={q} onClick={()=>rateSR(q)} style={{padding:"10px 4px",background:`${color}14`,border:`1px solid ${color}30`,borderRadius:8,color,fontSize:10.5,fontFamily:"'IBM Plex Mono',monospace",cursor:"pointer",transition:"all 0.15s",lineHeight:1.3}}
                    onMouseEnter={e=>{e.currentTarget.style.background=`${color}28`;}} onMouseLeave={e=>{e.currentTarget.style.background=`${color}14`;}}>{label}</button>
                ))}
              </div>
            </div>
            <div style={{display:"flex",gap:8,marginBottom:16}}>
              <Btn onClick={()=>openTutor(cur.d,cur.c,"explain")} style={{flex:1,textAlign:"center"}}>🎓 Quick Review</Btn>
              <Btn onClick={()=>startQuiz(cur.d,cur.c)} style={{flex:1,textAlign:"center"}}>⚡ Quiz It</Btn>
            </div>
            <div style={{...mono,fontSize:10,color:"rgba(255,255,255,0.2)",textAlign:"center"}}>{idx+1} of {items.length} due</div>
          </>
        )}
      </div>
    );
  };

  const ViewProjects=()=>(
    <div style={{padding:"16px",paddingBottom:NAVH+24,maxWidth:MW,margin:"0 auto"}}>
      <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:14}}>Capstone Projects</div>
      {!projDomain?(
        DOMAINS.map(d=>{
          const pct=domainPct(d);
          return(
            <div key={d.id} style={{...card,padding:"14px 15px",marginBottom:10,cursor:"pointer",transition:"all 0.15s"}} onClick={()=>{setProjDomain(d);setProjFeedback("");setProjNotes("");}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=`${d.accent}35`;e.currentTarget.style.background="rgba(255,255,255,0.045)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.07)";e.currentTarget.style.background="rgba(255,255,255,0.03)";}}>
              <div style={{display:"flex",gap:10,marginBottom:10}}>
                <span style={{fontSize:22,flexShrink:0}}>{d.emoji}</span>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <span style={{fontSize:13,fontWeight:600}}>{d.label}</span>
                    <Pill color={pct>50?d.accent:"rgba(255,255,255,0.3)"}>{pct}% studied</Pill>
                  </div>
                  <div style={{fontSize:12,color:"rgba(255,255,255,0.45)",lineHeight:1.55}}>{d.project.substring(0,110)}…</div>
                </div>
              </div>
              <Btn style={{fontSize:11,padding:"5px 11px",borderColor:`${d.accent}40`}}>Submit Progress +{XP.project} XP →</Btn>
            </div>
          );
        })
      ):(
        <div>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
            <button onClick={()=>setProjDomain(null)} style={{background:"none",border:"none",color:"rgba(255,255,255,0.35)",cursor:"pointer",fontSize:22,padding:0}}>‹</button>
            <div>
              <div style={{fontSize:14,fontWeight:600}}>{projDomain.emoji} {projDomain.label}</div>
              <div style={{...mono,fontSize:9.5,color:projDomain.accent}}>AI Project Evaluation</div>
            </div>
          </div>
          <div style={{...card,padding:"13px 15px",marginBottom:14,background:`${projDomain.color}0c`,borderColor:`${projDomain.color}22`,fontSize:12.5,color:"rgba(255,255,255,0.6)",lineHeight:1.7}}>{projDomain.project}</div>
          <div style={{...mono,fontSize:9,color:"rgba(255,255,255,0.28)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:8}}>Your Progress / Notes</div>
          <textarea value={projNotes} onChange={e=>setProjNotes(e.target.value)} placeholder={"What have you built so far?\nWhat's working? What's stuck?\nWhat surprised you along the way?"}
            style={{width:"100%",minHeight:140,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,padding:"12px 14px",color:"rgba(255,255,255,0.85)",fontSize:13,fontFamily:"inherit",resize:"vertical",outline:"none",lineHeight:1.6,marginBottom:12,display:"block"}}/>
          <Btn onClick={submitProj} disabled={projLoading||!projNotes.trim()} style={{width:"100%",padding:"11px",background:`${projDomain.color}22`,borderColor:`${projDomain.color}44`,fontSize:13,display:"block",textAlign:"center"}}>
            {projLoading?"Evaluating…":`Get AI Feedback +${XP.project} XP`}
          </Btn>
          {projFeedback&&(
            <div style={{...card,padding:"15px",marginTop:14,background:"rgba(52,211,153,0.04)",borderColor:"rgba(52,211,153,0.18)",fontSize:13,color:"rgba(255,255,255,0.75)",lineHeight:1.75,whiteSpace:"pre-wrap"}}>{projFeedback}</div>
          )}
        </div>
      )}
    </div>
  );

  const navItems=[{id:"cmd",icon:"⌘",label:"Dashboard"},{id:"domain",icon:"📖",label:"Learn"},{id:"practice",icon:"🔁",label:"Practice",badge:due.length>0?due.length:null},{id:"projects",icon:"🏗️",label:"Projects"}];
  const navActive={cmd:"cmd",domain:"domain",tutor:"domain",quiz:"domain",practice:"practice",projects:"projects"}[view]||"cmd";
  const handleNav=id=>{if(id==="domain"){if(!domain)setDomain(DOMAINS[0]);setView("domain");}else if(id==="projects"){setProjDomain(null);setView("projects");}else setView(id);};

  return(
    <div style={{background:BG,minHeight:"100vh",color:"rgba(255,255,255,0.88)",fontFamily:"'DM Sans',sans-serif"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;700&display=swap');*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.1);border-radius:2px;}textarea{box-sizing:border-box;}button{-webkit-tap-highlight-color:transparent;}`}</style>
      <div style={{paddingBottom:NAVH}}>
        {view==="cmd"&&<ViewCmd/>}
        {view==="domain"&&<ViewDomain/>}
        {view==="tutor"&&<ViewTutor/>}
        {view==="quiz"&&<ViewQuiz/>}
        {view==="practice"&&<ViewPractice/>}
        {view==="projects"&&<ViewProjects/>}
      </div>
      {toast&&(
        <div style={{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",background:"rgba(20,20,30,0.95)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:20,padding:"7px 16px",fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:"#FBBF24",zIndex:9999,backdropFilter:"blur(8px)",whiteSpace:"nowrap"}}>{toast}</div>
      )}
      <nav style={{position:"fixed",bottom:0,left:0,right:0,height:NAVH,background:"rgba(7,7,15,0.96)",backdropFilter:"blur(16px)",borderTop:"1px solid rgba(255,255,255,0.08)",display:"flex",zIndex:200}}>
        {navItems.map(n=>{
          const active=navActive===n.id;
          return(
            <button key={n.id} onClick={()=>handleNav(n.id)} style={{flex:1,background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:3,position:"relative"}}>
              {n.badge&&<div style={{position:"absolute",top:8,right:"calc(50% - 16px)",background:"#FBBF24",color:"#000",borderRadius:10,fontSize:9,fontWeight:700,padding:"1px 5px",fontFamily:"'IBM Plex Mono',monospace",lineHeight:1.5}}>{n.badge}</div>}
              <span style={{fontSize:19,opacity:active?1:0.38,transition:"opacity 0.15s"}}>{n.icon}</span>
              <span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:active?"rgba(255,255,255,0.75)":"rgba(255,255,255,0.28)",letterSpacing:"0.05em",textTransform:"uppercase"}}>{n.label}</span>
              {active&&<div style={{position:"absolute",bottom:0,left:"30%",right:"30%",height:2,background:"rgba(255,255,255,0.4)",borderRadius:"2px 2px 0 0"}}/>}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
