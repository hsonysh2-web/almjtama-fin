import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "./api";

export default function SectionPage(){
  const { key } = useParams();
  const [list,setList] = useState<any[]>([]);

  useEffect(()=>{
    api.get(`/articles?section=${key}`).then(r=> setList(r.data||[]));
  },[key]);

  return (
    <div className="container">
      <h2 style={{marginTop:0}}>قسم: {key}</h2>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:12}}>
        {list.map(a=>(
          <Link key={a._id} to={`/article/${a.slug || a._id}`} className="card pad" style={{textDecoration:"none", color:"#1F1F1F"}}>
            <b>{a.title}</b>
            <div style={{color:"#666"}}>{(a.summary||"").slice(0,100)}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
