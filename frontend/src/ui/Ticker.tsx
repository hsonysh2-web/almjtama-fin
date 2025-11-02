import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api";

export default function Ticker(){
  const [items,setItems] = useState<any[]>([]);
  const [x,setX] = useState(0);

  useEffect(()=>{ api.get("/articles/urgent").then(r=> setItems(r.data||[])); },[]);
  useEffect(()=>{ const id = setInterval(()=> setX(p=> (p-1)%5000), 20); return ()=> clearInterval(id); },[]);

  return (
    <div style={{
      position:"sticky", top:64, zIndex:900,
      background:"#01594B", color:"#F4F1EB", height:38, borderTop:"2px solid #d6cfc4", borderBottom:"2px solid #d6cfc4",
      display:"flex", alignItems:"center", overflow:"hidden"
    }}>
      <div style={{background:"#00473E", padding:"4px 10px", borderRadius:6, marginInline:10, fontWeight:800}}>عاجل</div>
      <div style={{ transform:`translateX(${x}px)`, whiteSpace:"nowrap", display:"inline-flex", gap:48 }}>
        {(items.length? items: [{_id:"none", title:"لا توجد أخبار عاجلة حالياً"}]).map((a:any)=>(
          <Link key={a._id} to={`/article/${a.slug || a._id}`} style={{color:"#F4F1EB", textDecoration:"none", fontWeight:700}}>
            {a.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
