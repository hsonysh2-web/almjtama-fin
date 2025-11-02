import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Ticker from "./Ticker";
import LoginModal from "./LoginModal";

export default function App(){
  const [user,setUser] = useState<any>(()=> {
    const s = localStorage.getItem("user"); return s? JSON.parse(s): null;
  });
  const [openLogin,setOpenLogin] = useState(false);

  return (
    <div>
      <Header user={user} onLoginClick={()=> setOpenLogin(true)} onLogout={()=>{ localStorage.removeItem("token"); localStorage.removeItem("user"); setUser(null); }}/>
      <Ticker />
      <Outlet />
      {openLogin && <LoginModal onClose={()=> setOpenLogin(false)} onSuccess={(u:any)=> { setUser(u); }}/>}      
    </div>
  );
}
