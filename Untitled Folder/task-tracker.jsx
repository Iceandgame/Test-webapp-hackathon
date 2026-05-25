import { useState, useMemo } from "react";

const initialTasks = [
  { id: 1, title: "Finalize Project Presentation", description: "Prepare slides and script for the demo day.", category: "Work", priority: "High", status: "In-Progress", dueDate: "2026-06-01" },
  { id: 2, title: "Buy groceries", description: "Milk, eggs, and bread.", category: "Personal", priority: "Low", status: "To-Do", dueDate: "2026-05-28" },
  { id: 3, title: "Review pull requests", description: "Check open PRs and leave feedback.", category: "Work", priority: "High", status: "To-Do", dueDate: "2026-05-27" },
  { id: 4, title: "Morning run", description: "5km jog around the park.", category: "Health", priority: "Medium", status: "Done", dueDate: "2026-05-25" },
  { id: 5, title: "Read design system docs", description: "Review updated Figma component library.", category: "Work", priority: "Medium", status: "Done", dueDate: "2026-05-24" },
  { id: 6, title: "Call dentist", description: "Schedule annual checkup.", category: "Personal", priority: "Low", status: "In-Progress", dueDate: "2026-05-30" },
];

const COLUMNS = ["To-Do", "In-Progress", "Done"];
const PRIORITY_COLORS = {
  High:   { bg: "#fee2e2", text: "#dc2626", border: "#fca5a5" },
  Medium: { bg: "#fef9c3", text: "#ca8a04", border: "#fde68a" },
  Low:    { bg: "#dcfce7", text: "#16a34a", border: "#86efac" },
};
const CATEGORY_COLORS = {
  Work:     { bg: "#ede9fe", text: "#7c3aed", border: "#c4b5fd" },
  Personal: { bg: "#fce7f3", text: "#be185d", border: "#f9a8d4" },
  Health:   { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
};
const COL_CONFIG = {
  "To-Do":       { accent: "#94a3b8", light: "#f8fafc", icon: "○", badge: "#e2e8f0", badgeText: "#64748b" },
  "In-Progress": { accent: "#6366f1", light: "#eef2ff", icon: "◑", badge: "#e0e7ff", badgeText: "#4338ca" },
  Done:          { accent: "#10b981", light: "#f0fdf4", icon: "●", badge: "#d1fae5", badgeText: "#065f46" },
};

function PieChart({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter(t => t.status === "Done").length;
  const inProg = tasks.filter(t => t.status === "In-Progress").length;
  const todo = tasks.filter(t => t.status === "To-Do").length;
  const pct = n => total === 0 ? 0 : (n / total) * 100;
  const r = 40, cx = 52, cy = 52, circ = 2 * Math.PI * r;
  const arc = (s, l) => { const st = (s/100)*circ, ln = (l/100)*circ; return { strokeDasharray: `${ln} ${circ-ln}`, strokeDashoffset: -st }; };
  const dp = pct(done), ip = pct(inProg), tp = pct(todo);
  const dA = arc(0,dp), iA = arc(dp,ip), tA = arc(dp+ip,tp);
  const origin = `${cx}px ${cy}px`;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <svg width={104} height={104} viewBox="0 0 104 104">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth={13} />
        {tp>0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#cbd5e1" strokeWidth={13} strokeDasharray={tA.strokeDasharray} strokeDashoffset={tA.strokeDashoffset} strokeLinecap="round" style={{transform:"rotate(-90deg)",transformOrigin:origin,transition:"all 0.6s ease"}} />}
        {ip>0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#818cf8" strokeWidth={13} strokeDasharray={iA.strokeDasharray} strokeDashoffset={iA.strokeDashoffset} strokeLinecap="round" style={{transform:"rotate(-90deg)",transformOrigin:origin,transition:"all 0.6s ease"}} />}
        {dp>0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#34d399" strokeWidth={13} strokeDasharray={dA.strokeDasharray} strokeDashoffset={dA.strokeDashoffset} strokeLinecap="round" style={{transform:"rotate(-90deg)",transformOrigin:origin,transition:"all 0.6s ease"}} />}
        <text x={cx} y={cy-5} textAnchor="middle" fill="#0f172a" fontSize="17" fontWeight="700" fontFamily="DM Mono, monospace">{total===0?"0":Math.round(dp)}%</text>
        <text x={cx} y={cy+11} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="DM Mono, monospace">DONE</text>
      </svg>
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {[{label:"Done",count:done,color:"#10b981"},{label:"In Progress",count:inProg,color:"#6366f1"},{label:"To-Do",count:todo,color:"#94a3b8"}].map(({label,count,color})=>(
          <div key={label} style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:color,flexShrink:0}} />
            <span style={{color:"#64748b",fontSize:12,fontFamily:"DM Mono, monospace",minWidth:80}}>{label}</span>
            <span style={{color:"#0f172a",fontSize:12,fontWeight:700,fontFamily:"DM Mono, monospace"}}>{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressBars({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter(t=>t.status==="Done").length;
  const inProg = tasks.filter(t=>t.status==="In-Progress").length;
  const high = tasks.filter(t=>t.priority==="High").length;
  const bars = [
    {label:"Completion",value:total?(done/total)*100:0,color:"#10b981",track:"#d1fae5",sub:`${done} of ${total} tasks`},
    {label:"In Flight",value:total?(inProg/total)*100:0,color:"#6366f1",track:"#e0e7ff",sub:`${inProg} active`},
    {label:"High Priority",value:total?(high/total)*100:0,color:"#ef4444",track:"#fee2e2",sub:`${high} urgent`},
  ];
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14,minWidth:200}}>
      {bars.map(({label,value,color,track,sub})=>(
        <div key={label}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
            <span style={{color:"#64748b",fontSize:11,fontFamily:"DM Mono, monospace",textTransform:"uppercase",letterSpacing:"0.06em"}}>{label}</span>
            <span style={{color,fontSize:11,fontFamily:"DM Mono, monospace",fontWeight:700}}>{Math.round(value)}%</span>
          </div>
          <div style={{height:7,borderRadius:99,background:track,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${value}%`,borderRadius:99,background:color,transition:"width 0.7s cubic-bezier(0.34,1.56,0.64,1)"}} />
          </div>
          <div style={{color:"#94a3b8",fontSize:10,fontFamily:"DM Mono, monospace",marginTop:3}}>{sub}</div>
        </div>
      ))}
    </div>
  );
}

function TaskCard({ task, onMove }) {
  const pri = PRIORITY_COLORS[task.priority];
  const cat = CATEGORY_COLORS[task.category] || {bg:"#f1f5f9",text:"#475569",border:"#e2e8f0"};
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "Done";
  return (
    <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:12,padding:"14px 15px",marginBottom:10,position:"relative",overflow:"hidden",transition:"transform 0.18s ease, box-shadow 0.18s ease",boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,0.09)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 1px 3px rgba(0,0,0,0.04)";}}
    >
      <div style={{position:"absolute",top:0,left:0,width:3,height:"100%",background:cat.text,borderRadius:"12px 0 0 12px",opacity:0.7}} />
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
        <span style={{color:"#0f172a",fontFamily:"Sora, sans-serif",fontSize:13,fontWeight:600,lineHeight:1.35,paddingRight:8,flex:1}}>{task.title}</span>
        <span style={{background:pri.bg,color:pri.text,border:`1px solid ${pri.border}`,fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:99,fontFamily:"DM Mono, monospace",textTransform:"uppercase",letterSpacing:"0.07em",flexShrink:0}}>{task.priority}</span>
      </div>
      <p style={{color:"#64748b",fontSize:11,fontFamily:"Sora, sans-serif",margin:"0 0 10px",lineHeight:1.55}}>{task.description}</p>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <span style={{background:cat.bg,color:cat.text,border:`1px solid ${cat.border}`,fontSize:10,padding:"2px 8px",borderRadius:99,fontFamily:"DM Mono, monospace"}}>{task.category}</span>
        <span style={{color:isOverdue?"#ef4444":"#94a3b8",fontSize:10,fontFamily:"DM Mono, monospace",display:"flex",alignItems:"center",gap:3}}>
          {isOverdue && <span>⚠</span>}{task.dueDate}
        </span>
      </div>
      <div style={{display:"flex",gap:6,marginTop:10}}>
        {COLUMNS.filter(c=>c!==task.status).map(col=>(
          <button key={col} onClick={()=>onMove(task.id,col)} style={{flex:1,padding:"4px 0",borderRadius:6,border:"1px solid #e2e8f0",background:"#f8fafc",color:"#64748b",fontSize:10,fontFamily:"DM Mono, monospace",cursor:"pointer",transition:"all 0.15s"}}
            onMouseEnter={e=>{e.currentTarget.style.background="#f1f5f9";e.currentTarget.style.borderColor="#cbd5e1";e.currentTarget.style.color="#334155";}}
            onMouseLeave={e=>{e.currentTarget.style.background="#f8fafc";e.currentTarget.style.borderColor="#e2e8f0";e.currentTarget.style.color="#64748b";}}
          >→ {col==="In-Progress"?"In Prog.":col}</button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [priorityFilter, setPriorityFilter] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState(null);
  const categories = [...new Set(initialTasks.map(t=>t.category))];
  const filtered = useMemo(()=>tasks.filter(t=>{
    if(priorityFilter && t.priority!==priorityFilter) return false;
    if(categoryFilter && t.category!==categoryFilter) return false;
    return true;
  }),[tasks,priorityFilter,categoryFilter]);
  const moveTask = (id,s) => setTasks(p=>p.map(t=>t.id===id?{...t,status:s}:t));
  const addTask = () => {
    const title = prompt("Task title?");
    if(!title) return;
    setTasks(p=>[...p,{id:Date.now(),title,description:"New task",category:"Work",priority:"Medium",status:"To-Do",dueDate:new Date().toISOString().slice(0,10)}]);
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f8fafc; }
        ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:#f1f5f9;} ::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:99px;}
      `}</style>
      <div style={{minHeight:"100vh",background:"#f8fafc",padding:"28px 24px",fontFamily:"Sora, sans-serif"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          <div>
            <h1 style={{color:"#0f172a",fontSize:26,fontWeight:700,letterSpacing:"-0.03em",fontFamily:"Sora, sans-serif"}}>Task<span style={{color:"#6366f1"}}>.</span>Board</h1>
            <p style={{color:"#94a3b8",fontSize:12,fontFamily:"DM Mono, monospace",marginTop:3}}>{tasks.length} tasks · {tasks.filter(t=>t.status==="Done").length} completed</p>
          </div>
          <button onClick={addTask} style={{background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",border:"none",borderRadius:10,padding:"9px 18px",fontSize:13,fontWeight:600,fontFamily:"Sora, sans-serif",cursor:"pointer",boxShadow:"0 4px 14px rgba(99,102,241,0.35)",transition:"all 0.2s"}}
            onMouseEnter={e=>e.currentTarget.style.transform="scale(1.04)"}
            onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
          >+ New Task</button>
        </div>
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:16,padding:"20px 24px",marginBottom:20,display:"flex",gap:32,alignItems:"center",flexWrap:"wrap",boxShadow:"0 1px 4px rgba(0,0,0,0.05)"}}>
          <div>
            <p style={{color:"#94a3b8",fontSize:10,fontFamily:"DM Mono, monospace",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Overview</p>
            <PieChart tasks={tasks} />
          </div>
          <div style={{width:1,height:80,background:"#e2e8f0",flexShrink:0}} />
          <div style={{flex:1,minWidth:200}}>
            <p style={{color:"#94a3b8",fontSize:10,fontFamily:"DM Mono, monospace",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>Metrics</p>
            <ProgressBars tasks={tasks} />
          </div>
        </div>
        <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:20,alignItems:"center"}}>
          <span style={{color:"#94a3b8",fontSize:11,fontFamily:"DM Mono, monospace",marginRight:2}}>FILTER:</span>
          {["High","Medium","Low"].map(p=>{
            const active=priorityFilter===p, pri=PRIORITY_COLORS[p];
            return <button key={p} onClick={()=>setPriorityFilter(active?null:p)} style={{padding:"5px 13px",borderRadius:99,border:`1px solid ${active?pri.border:"#e2e8f0"}`,background:active?pri.bg:"#fff",color:active?pri.text:"#64748b",fontSize:11,fontFamily:"DM Mono, monospace",cursor:"pointer",transition:"all 0.15s",fontWeight:active?600:400}}>{p} Priority</button>;
          })}
          <div style={{width:1,height:20,background:"#e2e8f0"}} />
          {categories.map(cat=>{
            const active=categoryFilter===cat, c=CATEGORY_COLORS[cat]||{bg:"#f1f5f9",text:"#475569",border:"#e2e8f0"};
            return <button key={cat} onClick={()=>setCategoryFilter(active?null:cat)} style={{padding:"5px 13px",borderRadius:99,border:`1px solid ${active?c.border:"#e2e8f0"}`,background:active?c.bg:"#fff",color:active?c.text:"#64748b",fontSize:11,fontFamily:"DM Mono, monospace",cursor:"pointer",transition:"all 0.15s",fontWeight:active?600:400}}>{cat}</button>;
          })}
          {(priorityFilter||categoryFilter)&&<button onClick={()=>{setPriorityFilter(null);setCategoryFilter(null);}} style={{padding:"5px 13px",borderRadius:99,border:"1px solid #fecaca",background:"#fff",color:"#ef4444",fontSize:11,fontFamily:"DM Mono, monospace",cursor:"pointer"}}>✕ Clear</button>}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
          {COLUMNS.map(col=>{
            const {accent,light,icon,badge,badgeText}=COL_CONFIG[col];
            const colTasks=filtered.filter(t=>t.status===col);
            return (
              <div key={col} style={{background:light,border:"1px solid #e2e8f0",borderTop:`2px solid ${accent}`,borderRadius:14,padding:"16px 14px",minHeight:300,boxShadow:"0 1px 3px rgba(0,0,0,0.04)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <div style={{display:"flex",alignItems:"center",gap:7}}>
                    <span style={{color:accent,fontSize:15}}>{icon}</span>
                    <h2 style={{color:"#1e293b",fontSize:13,fontWeight:600,fontFamily:"Sora, sans-serif"}}>{col}</h2>
                  </div>
                  <span style={{background:badge,color:badgeText,fontSize:11,fontWeight:700,fontFamily:"DM Mono, monospace",padding:"2px 9px",borderRadius:99}}>{colTasks.length}</span>
                </div>
                {colTasks.length===0
                  ?<div style={{textAlign:"center",padding:"32px 0",color:"#cbd5e1",fontSize:12,fontFamily:"DM Mono, monospace",borderRadius:8,border:"1px dashed #e2e8f0"}}>No tasks here</div>
                  :colTasks.map(task=><TaskCard key={task.id} task={task} onMove={moveTask} />)
                }
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
