import React, { useEffect, useState } from "react";
import { api } from "./api";

export default function Comments({ articleId, onLogin }: { articleId: string; onLogin: ()=>void }){
  const [list,setList] = useState<any[]>([]);
  const [text,setText] = useState("");

  const isAuthed = !!localStorage.getItem("token");
  const load = ()=> api.get(`/comments/${articleId}`).then(r=> setList(r.data||[]));
  useEffect(()=>{ load(); },[articleId]);

  const submit = async ()=>{
    if(!isAuthed){ onLogin(); return; }
    if(!text.trim()) return;
    await api.post(`/comments/${articleId}`, { text });
    setText("");
    load();
  };

  return (
    <div style={{marginTop:24}}>
      <h3>التعليقات</h3>
      <div style={{display:"flex", gap:8, marginBottom:12}}>
        <textarea value={text} onChange={(e)=>setText(e.target.value)} placeholder={isAuthed ? "اكتب تعليقك..." : "سجّل الدخول لكتابة تعليق"} style={{flex:1, minHeight:80, padding:10, borderRadius:8, border:"1px solid #ddd"}}/>
        <button onClick={submit} style={{background:"#C69C59", color:"#004D45", border:"none", borderRadius:8, padding:"8px 14px", fontWeight:800, cursor:"pointer"}}>إرسال</button>
      </div>
      <div style={{display:"grid", gap:10}}>
        {list.map((c)=>(
          <div key={c._id} style={{border:"1px solid #eee", borderRadius:8, padding:12, background:"#fff"}}>
            <div style={{fontWeight:700, marginBottom:6}}>{c.name || "مستخدم"}</div>
            <div style={{whiteSpace:"pre-wrap"}}>{c.text}</div>
            <div style={{fontSize:12, color:"#666", marginTop:6}}>{new Date(c.createdAt).toLocaleString()}</div>
          </div>
        ))}
        {list.length===0 && <div style={{color:"#666"}}>لا توجد تعليقات بعد.</div>}
      </div>
    </div>
  )
}
