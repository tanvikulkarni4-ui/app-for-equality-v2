import { useState } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────
const P = "#7c6fe0";
const P_LIGHT = "#f5f3ff";
const P_MID = "#ece9fb";
const P_BORDER = "#e8e3ff";
const P_DARK = "#2d2060";
const P_MED = "#9990cc";
const P_SOFT = "#c5bff8";
const WHITE = "#ffffff";
const SUCCESS = "#1d9e75";
const AMBER = "#ba7517";
const CORAL = "#d85a30";

const SECRET = "1234";

// ─── SHARED COMPONENTS ───────────────────────────────────────────
function StatusBar({ light }) {
  return (
    <div style={{
      display:"flex", justifyContent:"space-between", alignItems:"center",
      padding:"12px 20px 6px", fontSize:12, fontWeight:600,
      color: light ? "rgba(255,255,255,0.9)" : P_DARK,
      background: light ? P : P_LIGHT, flexShrink:0,
    }}>
      <span>9:30</span>
      <div style={{display:"flex",gap:6,alignItems:"center"}}>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={light?"rgba(255,255,255,0.8)":P_MED}>
          <rect x="0" y="4" width="3" height="8" rx="1"/><rect x="4.5" y="2.5" width="3" height="9.5" rx="1"/><rect x="9" y="0.5" width="3" height="11.5" rx="1"/>
        </svg>
        <div style={{width:8,height:8,background:light?"rgba(255,255,255,0.8)":P_DARK,borderRadius:"50%"}}/>
      </div>
    </div>
  );
}

function BottomNav({ active, onNav }) {
  const items = [
    { id:"home", label:"Home", icon:<HomeIcon/> },
    { id:"goals", label:"Goals", icon:<GoalsIcon/> },
    { id:"rewards", label:"Rewards", icon:<RewardsIcon/> },
    { id:"messages", label:"Messages", icon:<MsgIcon/>, badge:10 },
  ];
  return (
    <div style={{background:WHITE,borderTop:`0.5px solid ${P_BORDER}`,display:"flex",padding:"8px 0 18px",flexShrink:0}}>
      {items.map(item=>(
        <button key={item.id} onClick={()=>onNav(item.id)} style={{
          flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,
          cursor:"pointer",border:"none",background:"none",position:"relative",fontFamily:"inherit",
          padding:0,
        }}>
          {item.badge&&<span style={{position:"absolute",top:-2,right:14,background:"#e24b4a",color:WHITE,fontSize:9,fontWeight:700,padding:"1px 5px",borderRadius:8}}>{item.badge}</span>}
          <div style={{
            width:32,height:32,borderRadius:10,
            background:active===item.id?P_MID:"transparent",
            display:"flex",alignItems:"center",justifyContent:"center",
            color:active===item.id?P:P_MED,
          }}>{item.icon}</div>
          <span style={{fontSize:10,color:active===item.id?P:P_MED,fontWeight:active===item.id?600:400}}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

function HomeIcon(){return<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>}
function GoalsIcon(){return<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>}
function RewardsIcon(){return<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
function MsgIcon(){return<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}

function CircleProgress({ pct, size=72, stroke=7, color=P, label }) {
  const r = (size-stroke*2)/2;
  const circ = 2*Math.PI*r;
  const dash = (pct/100)*circ;
  return (
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={P_LIGHT} strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontSize:14,fontWeight:700,color:P_DARK}}>{pct}%</span>
        {label&&<span style={{fontSize:8,color:P_MED,marginTop:1}}>{label}</span>}
      </div>
    </div>
  );
}

function Card({ children, style={} }) {
  return (
    <div style={{background:WHITE,borderRadius:18,padding:16,border:`0.5px solid ${P_BORDER}`,...style}}>
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return <div style={{fontSize:11,fontWeight:700,color:P,textTransform:"uppercase",letterSpacing:0.8,marginBottom:10}}>{children}</div>;
}

// ─── SCREEN 1: CALCULATOR ────────────────────────────────────────
function CalculatorScreen({ onUnlock }) {
  const [display, setDisplay] = useState("0");
  const [expr, setExpr] = useState("");
  const [justCalc, setJustCalc] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const press = (val) => {
    if (val==="AC"){setDisplay("0");setExpr("");setJustCalc(false);return;}
    if (val==="+/-"){setDisplay(d=>d.startsWith("-")?d.slice(1):"-"+d);return;}
    if (val==="%"){setDisplay(d=>String(parseFloat(d)/100));return;}
    if (["÷","×","−","+"].includes(val)){setExpr(display+" "+val);setDisplay("0");setJustCalc(false);return;}
    if (val==="."){setDisplay(d=>d.includes(".")?d:d+".");return;}
    setDisplay(d=>(d==="0"||justCalc)?val:d+val);
    setJustCalc(false);
  };

  const calcEquals = () => {
    if (!expr) return;
    const parts=expr.trim().split(" ");
    const a=parseFloat(parts[0]),op=parts[1],b=parseFloat(display);
    let res=op==="+"?a+b:op==="−"?a-b:op==="×"?a*b:b!==0?a/b:"Error";
    setDisplay(String(Math.round(res*1e10)/1e10));
    setExpr("");setJustCalc(true);
  };

  const tryEnter = () => {
    if (display===SECRET){
      setUnlocking(true);
      setTimeout(()=>{setUnlocking(false);onUnlock();},900);
    } else calcEquals();
  };

  const rows = [
    [["AC","util"],["+/-","util"],["%","util"],["÷","op"]],
    [["7","num"],["8","num"],["9","num"],["×","op"]],
    [["4","num"],["5","num"],["6","num"],["−","op"]],
    [["1","num"],["2","num"],["3","num"],["+","op"]],
    [["0","num wide"],[".","num"],["=","op"]],
  ];

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",background:P_LIGHT,position:"relative"}}>
      <StatusBar light={false}/>
      {unlocking&&(
        <div style={{position:"absolute",inset:0,background:P,zIndex:20,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,borderRadius:0}}>
          <div style={{fontSize:48}}>🔓</div>
          <div style={{color:WHITE,fontSize:18,fontWeight:600}}>Unlocking…</div>
        </div>
      )}
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"flex-end",alignItems:"flex-end",padding:"8px 20px 16px"}}>
        <div style={{fontSize:13,color:P_MED,minHeight:20,marginBottom:4}}>{expr}</div>
        <div style={{fontSize:52,fontWeight:300,color:P_DARK,letterSpacing:-2}}>{display}</div>
      </div>
      <div style={{padding:"0 14px 14px",display:"flex",flexDirection:"column",gap:10}}>
        {rows.map((row,ri)=>(
          <div key={ri} style={{display:"grid",gridTemplateColumns:row.length===3?"2fr 1fr 1fr":"repeat(4,1fr)",gap:10}}>
            {row.map(([lbl,type])=>(
              <button key={lbl} onClick={()=>lbl==="="?calcEquals():press(lbl)}
                style={{height:66,borderRadius:20,border:type==="num"?`0.5px solid ${P_BORDER}`:"none",cursor:"pointer",fontSize:20,fontWeight:400,fontFamily:"inherit",
                  background:type==="num"?WHITE:type==="op"?P_MID:P_LIGHT,
                  color:type==="num"?P_DARK:type==="op"?P:P_MED,
                  transition:"transform 0.08s",
                }}
                onMouseDown={e=>e.currentTarget.style.transform="scale(0.93)"}
                onMouseUp={e=>e.currentTarget.style.transform="scale(1)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
              >{lbl}</button>
            ))}
          </div>
        ))}
        <button onClick={tryEnter} style={{width:"100%",height:56,borderRadius:18,border:"none",background:P,color:WHITE,fontSize:16,fontWeight:600,fontFamily:"inherit",cursor:"pointer",letterSpacing:0.5}}>Enter</button>
      </div>
    </div>
  );
}

// ─── SCREEN 2: HOME ──────────────────────────────────────────────
function HomeScreen({ onNav }) {
  const days=["M","T","W","Th","F","Sa","Su"];
  const eventDays=[2,5];
  const [activeDay,setActiveDay]=useState(2);

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:P_LIGHT}}>
      <div style={{background:WHITE,flexShrink:0}}>
        <StatusBar light={false}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 20px 14px"}}>
          <button style={{width:36,height:36,borderRadius:10,background:P_LIGHT,border:"none",color:P_MED,fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>☰</button>
          <span style={{fontSize:16,fontWeight:700,color:P_DARK}}>App for Equality</span>
          <button style={{width:36,height:36,borderRadius:10,background:P_LIGHT,border:"none",color:P_MED,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"14px 16px",display:"flex",flexDirection:"column",gap:12}}>

        {/* Profile */}
        <Card style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{position:"relative"}}>
            <div style={{width:56,height:56,borderRadius:"50%",background:"#f5c842",border:`3px solid ${P_MID}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>👩</div>
            <div style={{position:"absolute",bottom:-2,right:-2,width:20,height:20,background:P,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:WHITE}}>✎</div>
          </div>
          <div>
            <div style={{fontSize:12,color:P_MED}}>Welcome back</div>
            <div style={{fontSize:17,fontWeight:700,color:P_DARK}}>Sarita Mehta</div>
            <div style={{fontSize:11,color:P_SOFT,marginTop:2,display:"flex",alignItems:"center",gap:5}}>
              <span>Membership ID: ××××1234</span>
              <span style={{cursor:"pointer"}}>👁</span>
            </div>
          </div>
          <div style={{marginLeft:"auto"}}>
            <div style={{background:P_MID,borderRadius:10,padding:"4px 8px",display:"flex",alignItems:"center",gap:4}}>
              <span style={{fontSize:11,color:P_DARK,fontWeight:500}}>अ</span>
              <span style={{fontSize:11,color:P_DARK,fontWeight:500}}>A</span>
            </div>
          </div>
        </Card>

        {/* Events this week */}
        <Card>
          <SectionLabel>Events this week</SectionLabel>
          <div style={{display:"flex",gap:5,marginBottom:14}}>
            {days.map((d,i)=>(
              <button key={d} onClick={()=>setActiveDay(i)} style={{
                flex:1,padding:"7px 2px",borderRadius:12,border:"none",cursor:"pointer",
                background:activeDay===i?P:P_LIGHT,textAlign:"center",
              }}>
                <div style={{fontSize:10,color:activeDay===i?"rgba(255,255,255,0.75)":P_MED,marginBottom:3}}>{d}</div>
                {eventDays.includes(i)&&<div style={{fontSize:9,color:activeDay===i?WHITE:P,fontWeight:600,lineHeight:1.2}}>1<br/>event:<br/>12pm</div>}
              </button>
            ))}
          </div>

          {/* Two event cards side by side */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div style={{background:P,borderRadius:14,padding:12}}>
              <div style={{fontSize:10,fontWeight:700,color:"rgba(255,255,255,0.7)",marginBottom:4}}>Event:</div>
              <div style={{fontSize:13,fontWeight:700,color:WHITE,marginBottom:2}}>Coffee talks</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.8)"}}>12pm Today</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.7)"}}>Brewers Coffee shop</div>
              <div style={{display:"flex",gap:8,marginTop:10}}>
                <div style={{background:"rgba(255,255,255,0.2)",borderRadius:20,padding:"5px 10px",fontSize:10,color:WHITE,fontWeight:500}}>In 12 min</div>
                <div style={{background:"rgba(255,255,255,0.2)",borderRadius:20,padding:"5px 8px",fontSize:10,color:WHITE}}>📍</div>
              </div>
            </div>
            <div style={{background:P_LIGHT,borderRadius:14,padding:12,border:`0.5px solid ${P_BORDER}`}}>
              <div style={{fontSize:10,fontWeight:700,color:P_MED,marginBottom:4}}>Event:</div>
              <div style={{fontSize:13,fontWeight:700,color:P_DARK,marginBottom:2}}>Coffee talks</div>
              <div style={{fontSize:11,color:P_MED}}>4pm Saturday</div>
              <div style={{fontSize:11,color:P_SOFT}}>Brewers Coffee shop</div>
              <div style={{display:"flex",gap:8,marginTop:10}}>
                <div style={{background:WHITE,borderRadius:20,padding:"5px 10px",fontSize:10,color:P_MED,fontWeight:500,border:`0.5px solid ${P_BORDER}`}}>Set Reminder</div>
                <div style={{background:WHITE,borderRadius:20,padding:"5px 8px",fontSize:10,color:P_MED,border:`0.5px solid ${P_BORDER}`}}>🔔</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Feed */}
        <Card>
          <SectionLabel>Feed</SectionLabel>
          <div style={{padding:"10px 12px",background:P_LIGHT,borderRadius:12,marginBottom:8,borderLeft:`3px solid ${P}`}}>
            <div style={{fontSize:11,fontWeight:700,color:P,marginBottom:3}}>Today's Motivation Story:</div>
            <div style={{fontSize:12,color:P_DARK,lineHeight:1.4}}>"you can do more than you ever thought possible…"</div>
          </div>
          <div style={{padding:"10px 12px",background:P_LIGHT,borderRadius:12,borderLeft:`3px solid ${P_SOFT}`}}>
            <div style={{fontSize:12,color:P_DARK}}>How to run a baking business</div>
          </div>
        </Card>

        {/* Goals preview */}
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <SectionLabel>Goals</SectionLabel>
            <button onClick={()=>onNav("goals")} style={{fontSize:11,color:P,border:"none",background:"none",cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>See all →</button>
          </div>
          {[["Emergency Fund",70,P],["Self-defence",75,SUCCESS]].map(([name,pct,color])=>(
            <div key={name} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
              <CircleProgress pct={pct} size={52} stroke={5} color={color}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600,color:P_DARK}}>{name}</div>
                <div style={{height:5,background:P_LIGHT,borderRadius:3,marginTop:5,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:3}}/>
                </div>
              </div>
            </div>
          ))}
        </Card>

      </div>
      <BottomNav active="home" onNav={onNav}/>
    </div>
  );
}

// ─── SCREEN 3: GOALS ─────────────────────────────────────────────
function GoalsScreen({ onNav }) {
  const [tab,setTab]=useState("active");
  const [showModal,setShowModal]=useState(false);
  const [selCat,setSelCat]=useState("Health");

  const activeGoals=[
    {name:"Emergency Fund",sub:"Monthly",detail:"7000 of 10,000",info:"INR1000 deposited Sept",next:"Next Deposit 1st Oct",nextDate:"Oct 1st",pct:70,color:P},
    {name:"Self-defence classes",sub:"",detail:"Lessons",info:"Lesson 1 completed",next:"",nextDate:"",pct:75,color:SUCCESS},
    {name:"Learn to Drive",sub:"",detail:"12 of 18 lessons",info:"",next:"Next lesson Thu",nextDate:"Apr 18",pct:65,color:AMBER},
  ];

  const completedGoals=[
    {name:"Open savings account",sub:"Completed Mar 2024",pct:100,color:SUCCESS},
    {name:"Join community group",sub:"Completed Jan 2024",pct:100,color:P},
  ];

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:P_LIGHT,position:"relative"}}>
      <div style={{background:WHITE,flexShrink:0}}>
        <StatusBar light={false}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 20px 14px"}}>
          <button style={{width:36,height:36,borderRadius:10,background:P_LIGHT,border:"none",color:P_MED,fontSize:18,cursor:"pointer"}}>☰</button>
          <span style={{fontSize:16,fontWeight:700,color:P_DARK}}>App for Equality</span>
          <div style={{width:36}}/>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"14px 16px",display:"flex",flexDirection:"column",gap:12}}>

        {/* Success streak card */}
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
            <div>
              <div style={{fontSize:12,color:P_MED,fontWeight:500}}>Success Streak</div>
              <div style={{fontSize:28,fontWeight:800,color:P_DARK}}>70%</div>
            </div>
            <div style={{background:"#e8f7f2",borderRadius:20,padding:"4px 10px",display:"flex",alignItems:"center",gap:4}}>
              <span style={{color:SUCCESS,fontSize:12}}>↗</span>
              <span style={{fontSize:11,color:SUCCESS,fontWeight:600}}>+5%</span>
            </div>
          </div>
          <div style={{height:8,background:P_LIGHT,borderRadius:4,overflow:"hidden",marginBottom:14}}>
            <div style={{height:"100%",width:"70%",background:P,borderRadius:4}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div style={{background:P_MID,borderRadius:14,padding:"12px 14px",textAlign:"center"}}>
              <div style={{fontSize:22,fontWeight:800,color:P_DARK}}>3:</div>
              <div style={{fontSize:12,color:P,fontWeight:500}}>Active</div>
            </div>
            <div style={{background:P_LIGHT,borderRadius:14,padding:"12px 14px",textAlign:"center",border:`0.5px solid ${P_BORDER}`}}>
              <div style={{fontSize:22,fontWeight:800,color:P_DARK}}>12:</div>
              <div style={{fontSize:12,color:P_MED,fontWeight:500}}>Completed!</div>
            </div>
          </div>
        </Card>

        {/* Tab toggle */}
        <div style={{background:WHITE,borderRadius:30,padding:4,display:"flex",border:`0.5px solid ${P_BORDER}`}}>
          {["active","completed"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{
              flex:1,padding:"9px 0",borderRadius:26,border:"none",cursor:"pointer",fontFamily:"inherit",
              background:tab===t?P:"transparent",color:tab===t?WHITE:P_MED,fontSize:13,fontWeight:600,
              transition:"all 0.2s",
            }}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>

        {/* Goal cards */}
        {(tab==="active"?activeGoals:completedGoals).map(g=>(
          <Card key={g.name}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:P_DARK}}>Goal: {g.name}</div>
                {g.sub&&<div style={{background:P_MID,borderRadius:20,padding:"2px 10px",display:"inline-block",fontSize:10,color:P,fontWeight:500,marginTop:4}}>{g.sub}</div>}
              </div>
              <button style={{background:"none",border:"none",color:P_MED,fontSize:18,cursor:"pointer",padding:0}}>⋯</button>
            </div>
            <div style={{background:P_LIGHT,borderRadius:14,padding:12,display:"flex",gap:12,alignItems:"center",marginBottom:tab==="active"&&g.next?10:0}}>
              <CircleProgress pct={g.pct} size={72} stroke={7} color={g.color}/>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:P_DARK,marginBottom:3}}>{g.detail}</div>
                {g.info&&<div style={{fontSize:11,color:P_MED,marginBottom:2}}>{g.info}</div>}
                {g.next&&<div style={{fontSize:11,color:P_SOFT}}>{g.next}</div>}
              </div>
            </div>
            {tab==="active"&&g.next&&(
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",background:P_LIGHT,borderRadius:12,border:`0.5px solid ${P_BORDER}`}}>
                <div>
                  <div style={{fontSize:10,color:P_MED,fontWeight:500}}>Next Step</div>
                  <div style={{fontSize:12,fontWeight:600,color:P_DARK}}>Deposit INR 1000</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:P_MED}}>
                  <span>📅</span><span>{g.nextDate}</span>
                </div>
              </div>
            )}
          </Card>
        ))}

        {tab==="active"&&(
          <button onClick={()=>setShowModal(true)} style={{
            width:"100%",background:WHITE,border:`1.5px dashed ${P_SOFT}`,borderRadius:18,
            padding:"16px",display:"flex",alignItems:"center",gap:12,cursor:"pointer",fontFamily:"inherit",
          }}>
            <div style={{width:36,height:36,borderRadius:"50%",background:P_LIGHT,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,color:P}}>+</div>
            <div style={{textAlign:"left"}}>
              <div style={{fontSize:13,fontWeight:600,color:P_MED}}>Add new goal</div>
              <div style={{fontSize:11,color:P_SOFT,marginTop:1}}>Track something that matters to you</div>
            </div>
          </button>
        )}
      </div>

      {showModal&&(
        <div style={{position:"absolute",inset:0,background:"rgba(45,32,96,0.5)",display:"flex",alignItems:"flex-end",zIndex:10}}>
          <div style={{background:WHITE,borderRadius:"24px 24px 0 0",padding:"20px 20px 32px",width:"100%"}}>
            <div style={{width:32,height:4,background:P_BORDER,borderRadius:2,margin:"0 auto 16px"}}/>
            <div style={{fontSize:15,fontWeight:700,color:P_DARK,marginBottom:16}}>Add a new goal</div>
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,fontWeight:700,color:P_MED,textTransform:"uppercase",letterSpacing:0.4,marginBottom:5}}>Goal name</div>
              <input placeholder="e.g. Learn to cook" style={{width:"100%",background:P_LIGHT,border:`0.5px solid ${P_BORDER}`,borderRadius:12,padding:"10px 12px",fontSize:13,color:P_DARK,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>
            </div>
            <div style={{marginBottom:16}}>
              <div style={{fontSize:11,fontWeight:700,color:P_MED,textTransform:"uppercase",letterSpacing:0.4,marginBottom:5}}>Category</div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {["Health","Skills","Finance","Social","Career"].map(c=>(
                  <button key={c} onClick={()=>setSelCat(c)} style={{padding:"5px 12px",borderRadius:20,fontSize:11,fontWeight:600,cursor:"pointer",border:`0.5px solid ${P_BORDER}`,fontFamily:"inherit",background:selCat===c?P:P_LIGHT,color:selCat===c?WHITE:P_MED,transition:"all 0.15s"}}>{c}</button>
                ))}
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              <button onClick={()=>setShowModal(false)} style={{padding:11,borderRadius:12,border:`0.5px solid ${P_BORDER}`,background:WHITE,fontSize:13,fontWeight:600,color:P_MED,cursor:"pointer",fontFamily:"inherit"}}>Cancel</button>
              <button onClick={()=>setShowModal(false)} style={{padding:11,borderRadius:12,border:"none",background:P,color:WHITE,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Save goal</button>
            </div>
          </div>
        </div>
      )}

      <BottomNav active="goals" onNav={onNav}/>
    </div>
  );
}

// ─── SCREEN 4: REWARDS ───────────────────────────────────────────
function RewardsScreen({ onNav }) {
  const [activeTab,setActiveTab]=useState("redeem");
  const [activeCat,setActiveCat]=useState("All");
  const cats=["All","Wellness","Groceries","Cafe","Household","Online Shopping"];
  const partners=[
    {name:"Zen Den Yoga",detail:"Free introductory class",dist:"0.3 mi",pts:500,emoji:"🧘"},
    {name:"Hope Cafe",detail:"10% off your order",dist:"0.5 mi",pts:200,emoji:"☕"},
    {name:"Fresh Basket",detail:"Free delivery on first order",dist:"1.1 mi",pts:350,emoji:"🛒"},
    {name:"BookNook",detail:"Free bookmark + 5% off",dist:"0.8 mi",pts:150,emoji:"📚"},
  ];

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:P_LIGHT}}>
      <div style={{background:WHITE,flexShrink:0}}>
        <StatusBar light={false}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 20px 14px"}}>
          <button style={{width:36,height:36,borderRadius:10,background:P_LIGHT,border:"none",color:P_MED,fontSize:18,cursor:"pointer"}}>☰</button>
          <span style={{fontSize:16,fontWeight:700,color:P_DARK}}>App for Equality</span>
          <div style={{width:36}}/>
        </div>
      </div>

      <div style={{flex:1,overflowY:"auto",padding:"14px 16px",display:"flex",flexDirection:"column",gap:12}}>

        {/* Points hero */}
        <Card style={{background:P,textAlign:"center",padding:"24px 16px"}}>
          <div style={{width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",fontSize:22}}>⭐</div>
          <div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,0.7)",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Available Points</div>
          <div style={{fontSize:42,fontWeight:800,color:WHITE,letterSpacing:-1}}>2,450</div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,marginTop:6}}>
            <span style={{color:"rgba(255,255,255,0.7)",fontSize:14}}>↗</span>
            <span style={{fontSize:12,color:"rgba(255,255,255,0.8)",fontWeight:500}}>+150 earned this week</span>
          </div>
        </Card>

        {/* Redeem / History toggle */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[["redeem","Redeem","▦"],["history","History","↺"]].map(([id,lbl,icon])=>(
            <button key={id} onClick={()=>setActiveTab(id)} style={{
              padding:"12px",borderRadius:14,border:`0.5px solid ${P_BORDER}`,fontFamily:"inherit",
              background:activeTab===id?P:WHITE,color:activeTab===id?WHITE:P_MED,
              fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:7,
              transition:"all 0.2s",
            }}>
              <span style={{fontSize:16}}>{icon}</span>{lbl}
            </button>
          ))}
        </div>

        {/* Category filters */}
        <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setActiveCat(c)} style={{
              padding:"6px 14px",borderRadius:20,fontSize:11,fontWeight:600,cursor:"pointer",
              border:`0.5px solid ${P_BORDER}`,fontFamily:"inherit",
              background:activeCat===c?P:WHITE,color:activeCat===c?WHITE:P_MED,
              transition:"all 0.15s",
            }}>{c}</button>
          ))}
        </div>

        {/* Partner listings */}
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {partners.map(p=>(
            <Card key={p.name} style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:52,height:52,borderRadius:14,background:P_LIGHT,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{p.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:700,color:P_DARK}}>{p.name}</div>
                <div style={{fontSize:11,color:P_MED,marginBottom:5}}>{p.detail}</div>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:12,color:P,fontWeight:700}}>⭐ {p.pts}</span>
                  <span style={{fontSize:10,color:P_SOFT}}>•</span>
                  <span style={{fontSize:11,color:P_SOFT}}>{p.dist}</span>
                </div>
              </div>
              <button style={{background:P_MID,border:"none",borderRadius:20,padding:"7px 14px",fontSize:11,fontWeight:700,color:P,cursor:"pointer",fontFamily:"inherit",flexShrink:0}}>Redeem</button>
            </Card>
          ))}
        </div>
      </div>
      <BottomNav active="rewards" onNav={onNav}/>
    </div>
  );
}

// ─── SCREEN 5: MESSAGES ──────────────────────────────────────────
function MessagesScreen({ onNav }) {
  const convos=[
    {name:"Safety Circle",msg:"Priya: I'm home safe ✓",time:"2m",unread:3,emoji:"🛡️",online:true},
    {name:"Anita Sharma",msg:"See you at the meetup!",time:"14m",unread:1,emoji:"👩",online:true},
    {name:"Community Support",msg:"New resource shared: Legal aid...",time:"1h",unread:0,emoji:"🤝",online:false},
    {name:"Driving Buddy",msg:"Good luck at your test!",time:"2h",unread:0,emoji:"🚗",online:false},
    {name:"Wellness Group",msg:"Today's session was great",time:"5h",unread:0,emoji:"🧘",online:false},
    {name:"App for Equality",msg:"You've earned 150 new points!",time:"1d",unread:0,emoji:"⭐",online:false},
  ];

  const [active,setActive]=useState(null);
  const [input,setInput]=useState("");
  const [msgs,setMsgs]=useState(["Hi! Are you coming to the meetup on Wednesday?","It's at Corner Cafe, 12pm 😊"]);

  if(active!==null){
    const c=convos[active];
    return (
      <div style={{flex:1,display:"flex",flexDirection:"column",background:WHITE}}>
        <div style={{background:WHITE,borderBottom:`0.5px solid ${P_BORDER}`,flexShrink:0}}>
          <StatusBar light={false}/>
          <div style={{display:"flex",alignItems:"center",gap:12,padding:"8px 16px 14px"}}>
            <button onClick={()=>setActive(null)} style={{background:P_LIGHT,border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:P,fontSize:16}}>←</button>
            <div style={{width:36,height:36,borderRadius:"50%",background:P_MID,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{c.emoji}</div>
            <div>
              <div style={{fontSize:14,fontWeight:700,color:P_DARK}}>{c.name}</div>
              {c.online&&<div style={{fontSize:11,color:SUCCESS}}>● Online</div>}
            </div>
          </div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:16,display:"flex",flexDirection:"column",gap:10,background:P_LIGHT}}>
          {msgs.map((m,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"flex-start"}}>
              <div style={{background:WHITE,borderRadius:"16px 16px 16px 4px",padding:"10px 14px",maxWidth:"75%",border:`0.5px solid ${P_BORDER}`}}>
                <div style={{fontSize:13,color:P_DARK,lineHeight:1.4}}>{m}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:WHITE,borderTop:`0.5px solid ${P_BORDER}`,padding:"10px 16px 20px",display:"flex",gap:10,flexShrink:0}}>
          <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Type a message…" style={{flex:1,background:P_LIGHT,border:`0.5px solid ${P_BORDER}`,borderRadius:24,padding:"10px 16px",fontSize:13,color:P_DARK,outline:"none",fontFamily:"inherit"}}/>
          <button onClick={()=>{if(input.trim()){setMsgs(m=>[...m,input.trim()]);setInput("");}}} style={{width:40,height:40,borderRadius:"50%",background:P,border:"none",color:WHITE,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>↑</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:P_LIGHT}}>
      <div style={{background:WHITE,flexShrink:0}}>
        <StatusBar light={false}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 20px 14px"}}>
          <span style={{fontSize:16,fontWeight:700,color:P_DARK}}>Messages</span>
          <button style={{background:P,border:"none",borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:WHITE,fontSize:18}}>+</button>
        </div>
        <div style={{padding:"0 16px 12px"}}>
          <div style={{background:P_LIGHT,borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:8,border:`0.5px solid ${P_BORDER}`}}>
            <span style={{color:P_MED,fontSize:14}}>🔍</span>
            <span style={{fontSize:13,color:P_SOFT}}>Search conversations…</span>
          </div>
        </div>
      </div>
      <div style={{flex:1,overflowY:"auto"}}>
        {convos.map((c,i)=>(
          <button key={i} onClick={()=>setActive(i)} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"12px 16px",background:WHITE,border:"none",borderBottom:`0.5px solid ${P_LIGHT}`,cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
            <div style={{position:"relative",flexShrink:0}}>
              <div style={{width:46,height:46,borderRadius:"50%",background:P_MID,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{c.emoji}</div>
              {c.online&&<div style={{position:"absolute",bottom:1,right:1,width:10,height:10,background:SUCCESS,borderRadius:"50%",border:"2px solid white"}}/>}
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontSize:14,fontWeight:700,color:P_DARK}}>{c.name}</span>
                <span style={{fontSize:11,color:P_SOFT}}>{c.time}</span>
              </div>
              <div style={{fontSize:12,color:P_MED,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{c.msg}</div>
            </div>
            {c.unread>0&&<div style={{width:20,height:20,borderRadius:"50%",background:P,color:WHITE,fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{c.unread}</div>}
          </button>
        ))}
      </div>
      <BottomNav active="messages" onNav={onNav}/>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("calculator");
  const handleNav = (id) => setScreen(id);

  return (
    <div style={{width:375,height:"100vh",background:P_LIGHT,display:"flex",flexDirection:"column",fontFamily:"'DM Sans', system-ui, sans-serif",overflow:"hidden"}}>
      {screen==="calculator"&&<CalculatorScreen onUnlock={()=>setScreen("home")}/>}
      {screen==="home"&&<HomeScreen onNav={handleNav}/>}
      {screen==="goals"&&<GoalsScreen onNav={handleNav}/>}
      {screen==="rewards"&&<RewardsScreen onNav={handleNav}/>}
      {screen==="messages"&&<MessagesScreen onNav={handleNav}/>}
    </div>
  );
}
