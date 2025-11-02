import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const sections = [
  { key:"top",       name:"أبرز الأخبار" },
  { key:"politics",  name:"السياسة" },
  { key:"economy",   name:"اقتصاد وتنمية" },
  { key:"tech",      name:"التكنولوجيا" },
  { key:"society",   name:"مشاكل المجتمع" },
  { key:"religion",  name:"الدين" },
  { key:"weather",   name:"الطقس والطالع" },
];

export default function Header({ user, onLoginClick, onLogout }: any) {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const onDoc = (e:MouseEvent)=>{
      if(menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return ()=> document.removeEventListener("click", onDoc);
  },[]);

  const toggleLang = ()=>{
    const lang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(lang);
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
  };

  return (
    <header style={{
      background:"#004D45", color:"#F4F1EB", padding:"10px 16px",
      display:"flex", alignItems:"center", justifyContent:"space-between",
      position:"sticky", top:0, zIndex:1000
    }}>
      <div style={{cursor:"pointer"}} onClick={()=> nav("/")}>
        <div style={{textAlign:"right"}}>
          <h1 style={{margin:0, fontSize:32, color:"#C69C59", fontWeight:800}}>المجتمع</h1>
          <span style={{fontSize:14, color:"#F4F1EB"}}>Al-Mujtama</span>
        </div>
      </div>

      <div style={{display:"flex", alignItems:"center", gap:10}}>
        <div style={{ position:"relative" }} ref={menuRef}>
          <button onClick={()=> setOpen(v=>!v)} style={{
            background:"#C69C59", color:"#004D45", border:"none",
            borderRadius:8, padding:"6px 12px", cursor:"pointer", fontWeight:700
          }}>
            الأقسام
          </button>
          {open && (
            <div style={{
              position:"absolute", top:"120%", right:0, minWidth:220,
              background:"#004D45", borderRadius:10, overflow:"hidden",
              boxShadow:"0 8px 20px rgba(0,0,0,.25)"
            }}>
              {sections.map(s=>(
                <Link key={s.key} to={`/section/${s.key}`} onClick={()=> setOpen(false)}
                  style={{display:"block", padding:"12px 16px", color:"#F4F1EB", textDecoration:"none"}}
                  onMouseOver={e=> (e.currentTarget.style.background="#C69C59")}
                  onMouseOut={e=> (e.currentTarget.style.background="#004D45")}
                >
                  {s.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <button onClick={toggleLang} style={{
          background:"#C69C59", color:"#004D45", border:"none",
          borderRadius:8, padding:"6px 12px", cursor:"pointer", fontWeight:700
        }}>{i18n.language === "ar" ? "EN" : "AR"}</button>

        {user?.role === "admin" && (
          <Link to="/dashboard" style={{
            background:"#C69C59", color:"#004D45", borderRadius:8, padding:"6px 12px",
            textDecoration:"none", fontWeight:700
          }}>لوحة التحكم</Link>
        )}

        {user ? (
          <button onClick={onLogout} style={{
            background:"transparent", border:"1px solid #C69C59", color:"#C69C59",
            borderRadius:8, padding:"6px 12px", cursor:"pointer", fontWeight:700
          }}>تسجيل الخروج</button>
        ) : (
          <button onClick={onLoginClick} style={{
            background:"#C69C59", color:"#004D45", border:"none",
            borderRadius:8, padding:"6px 12px", cursor:"pointer", fontWeight:700
          }}>تسجيل الدخول</button>
        )}
      </div>
    </header>
  );
}
