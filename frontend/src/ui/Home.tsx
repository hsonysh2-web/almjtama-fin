import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api";
import { useTranslation } from "react-i18next";

export default function Home() {
  const [articles, setArticles] = useState<any[]>([]);
  const [most, setMost] = useState<any[]>([]);
  const { t } = useTranslation();

  useEffect(()=>{
    api.get("/articles").then(r=> setArticles(r.data||[]));
    api.get("/articles/most?limit=5").then(r=> setMost(r.data||[]));
  },[]);

  const hero = articles[0];
  const rest = articles.slice(1, 7);

  return (
    <div className="container">
      <div style={{ display:"grid", gridTemplateColumns:"1.5fr .8fr", gap:16 }}>
        <div className="card grad pad">
          {hero ? (
            <div>
              <h1 style={{ fontSize: 38, marginTop: 90 }}>{hero.title}</h1>
              <p style={{ color:"#EDE9E3" }}>{(hero.summary || hero.content || "").slice(0, 160)}...</p>
              <Link to={`/article/${hero.slug || hero._id}`} className="btn">{t('readMore')}</Link>
            </div>
          ) : <div style={{ height: 220 }} />}
        </div>

        <div className="card pad" style={{ background:"#F4F1EB" }}>
          <h2 style={{ marginTop:0 }}>{t('headlines')}</h2>
          <div style={{ display:"grid", gap:10 }}>
            {rest.map(a=>(
              <Link key={a._id} to={`/article/${a.slug || a._id}`} className="card pad" style={{ border:"1px solid #eef2f7", textDecoration:"none", color:"#1F1F1F" }}>
                {a.title}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* الأكثر مشاهدة */}
      <div className="card pad" style={{marginTop:16}}>
        <h3 style={{marginTop:0}}>الأكثر مشاهدة</h3>
        <ul style={{paddingInlineStart:18}}>
          {most.map(x=> <li key={x._id} style={{marginBottom:6}}>{x.title}</li>)}
        </ul>
      </div>
    </div>
  );
}
