import React from "react";
import { LoginBg } from "../../assets";
import { Button, Gap, Input, Link } from "../../components";
import { useNavigate } from "react-router-dom";

export function Login() {
  const navigate = useNavigate();
  return (
    <div className="main-page">
      <div className="left">
        <img src={LoginBg} className="bg-image" alt="imageBg" />
      </div>
      <div className="right">
        <p className="tittle">Login</p>
        <Input label="Email" placeholder="Email" />
        <Gap height={18} />
        <Input label="Password" placeholder="Password" />
        <Gap height={50} />
        <Button tittle="Login" onClick={() => navigate("/")} />
        <Gap height={100} />
        <Link
          tittle="Belum punya akun, silhakan daftar"
          onClick={() => navigate("/register")}
        />
      </div>
    </div>
  );
}
