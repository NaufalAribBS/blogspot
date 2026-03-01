import React from "react";
import "./register.scss";
import { RegisterBg } from "../../assets";
import { Input } from "../../components";

export function Register() {
  return (
    <div className="main-page">
      <div className="left">
        <img src={RegisterBg} className="bg-image" alt="imageBg" />
      </div>
      <div className="right">
        <p className="tittle">Register</p>
        <Input label="Full Name" placeholder="Full Name" />
        <Input label="Email" placeholder="Email" />
        <Input label="Password" placeholder="Password" />
      </div>
    </div>
  );
}
