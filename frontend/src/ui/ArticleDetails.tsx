import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "./api";
import LoginModal from "./LoginModal";
import Comments from "./Comments";

function readingMinutes(txt:string){ const words = (txt||"").split(/\s+/).filter(Boolean).length; return Math.max(1, Math.ceil(words/200)); }

export default function ArticleDetails(){
  const { id } = useParams(); // slug or id
  const [a,setA] = useState<any>(null);
  const [openLogin,setOpenLogin] = useState(false);

  useEffect(()=>{ api.get(`/articles/${id}`).then(r=> setA(r.data)); },[id]);
  if(!a) return <div className="container">جارِ التحميل...</div>;

  const authorName   = (a.author_name||"").trim() || "هيئة التحرير";
  const authorAvatar = (a.author_avatar||"").trim() || "https://ui-avatars.com/api/?name=%D9%87%D9%8A%D8%A6%D8%A9+%D8%A7%D9%84%D8%AA%D8%AD%D8%B1%D9%8A%D8%B1&background=004D45&color=fff";

  return (
    <div className="container" style={{display:"grid", gridTemplateColumns:"1.1fr .7fr", gap:24}}>
      <article className="card pad" style={{background:"#F4F1EB"}}>
        <h1 style={{marginTop:0}}>{a.title}</h1>
        <div style={{display:"flex", alignItems:"center", gap:10, color:"#444"}}>
          <img src={authorAvatar} alt="" width={32} height={32} style={{borderRadius:"50%"}}/>
          <b>{authorName}</b>
          <span>• {new Date(a.createdAt).toLocaleDateString()}</span>
          <span>• {readingMinutes(a.content)} دقيقة قراءة</span>
        </div>
        {a.image_url && <img src={a.image_url} alt="" style={{width:"100%", borderRadius:12, margin:"12px 0"}}/>}
        <p style={{whiteSpace:"pre-wrap", lineHeight:1.9}}>{a.content}</p>

        <Comments articleId={a._id} onLogin={()=> setOpenLogin(true)} />
      </article>

      <aside>
        <MostViewed />
      </aside>

      {openLogin && <LoginModal onClose={()=>setOpenLogin(false)} onSuccess={()=> setOpenLogin(false)} />}
    </div>
  )
}

function MostViewed(){
  const [list,setList] = useState<any[]>([]);
  useEffect(()=>{ api.get("/articles/most?limit=5").then(r=> setList(r.data||[])); },[]);
  return (
    <div className="card pad">
      <h3 style={{marginTop:0}}>الأكثر مشاهدة</h3>
      <ul style={{paddingInlineStart:18}}>
        {list.map((x:any)=> <li key={x._id} style={{marginBottom:8}}>{x.title}</li>)}
      </ul>
    </div>
  )
}
