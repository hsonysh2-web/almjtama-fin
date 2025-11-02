import React, { useState, useEffect } from "react";
import { api } from "./api";

export default function LoginModal({ onClose, onSuccess }: any){
  const [mode,setMode] = useState<"login"|"register">("login");
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirm,setConfirm] = useState("");
  const [err,setErr] = useState("");

  useEffect(()=>{
    // global callback for Google
    // @ts-ignore
    window.onGoogleSignIn = async (resp:any)=>{
      try{
        const r = await api.post("/auth/google",{ credential: resp.credential });
        localStorage.setItem("token", r.data.token);
        localStorage.setItem("user", JSON.stringify(r.data.user));
        onSuccess(r.data.user);
        onClose();
      }catch(e:any){
        setErr(e.response?.data?.message || "Google login error");
      }
    };
  },[]);

  const submit = async ()=>{
    try{
      setErr("");
      if(mode==="register"){
        const r = await api.post("/auth/register",{ name,email,password,confirmPassword:confirm });
        if(r.data.success || r.data.user){ setMode("login"); }
      }else{
        const r = await api.post("/auth/login",{ email,password });
        localStorage.setItem("token", r.data.token);
        localStorage.setItem("user", JSON.stringify(r.data.user));
        onSuccess(r.data.user);
        onClose();
      }
    }catch(e:any){ setErr(e.response?.data?.message || "Error"); }
  };

  return (
    <div style={{position:"fixed", inset:0, background:"rgba(0,0,0,.4)", display:"grid", placeItems:"center", zIndex:1200}}>
      <div style={{background:"#F4F1EB", width:420, borderRadius:12, padding:20}}>
        <h2 style={{marginTop:0, textAlign:"center"}}>{mode==="login"?"تسجيل الدخول":"إنشاء حساب"}</h2>

        {mode==="register" && (
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="الاسم" style={iStyle}/>
        )}
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="الإيميل" style={iStyle}/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="كلمة المرور" style={iStyle}/>
        {mode==="register" && (
          <input value={confirm} onChange={e=>setConfirm(e.target.value)} type="password" placeholder="تأكيد كلمة المرور" style={iStyle}/>
        )}

        {err && <div style={{color:"crimson"}}>{err}</div>}

        <div style={{display:"flex", gap:8, marginTop:12}}>
          <button onClick={submit} style={btnMain}>تم</button>
          <button onClick={onClose} style={btnGhost}>إلغاء</button>
          <button onClick={()=> setMode(mode==="login"?"register":"login")} style={btnGhost}>
            {mode==="login"?"إنشاء حساب":"لدي حساب"}
          </button>
        </div>

        {/* Google Sign-in */}
        <div style={{marginTop:16, display:"grid", placeItems:"center"}}>
          <div id="g_id_onload"
               data-client_id={import.meta.env.VITE_GOOGLE_CLIENT_ID}
               data-callback="onGoogleSignIn"></div>
          <div className="g_id_signin" data-type="standard"></div>
        </div>
      </div>
    </div>
  );
}
const iStyle: React.CSSProperties = { width:"100%", padding:10, borderRadius:8, border:"1px solid #ddd", margin:"6px 0" };
const btnMain: React.CSSProperties = { background:"#C69C59", color:"#004D45", border:"none", borderRadius:8, padding:"8px 14px", fontWeight:800, cursor:"pointer" };
const btnGhost: React.CSSProperties = { background:"transparent", color:"#004D45", border:"1px solid #004D45", borderRadius:8, padding:"8px 14px", cursor:"pointer" };
