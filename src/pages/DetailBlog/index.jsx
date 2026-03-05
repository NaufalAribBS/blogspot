import React from "react";
import { RegisterBg } from "../../assets";
import "./detailBlog.scss";
import { Gap, Link } from "../../components";
import { useNavigate } from "react-router-dom";

const DetailBLog = () => {
  const navigate = useNavigate();
  return (
    <div className="detail-blog-wrapper">
      <img className="img-cover" src={RegisterBg} alt="thumb" />
      <p className="blog-tittle">tittle</p>
      <p className="blog-author">Author - Date Post</p>
      <p className="blog-body">
        Content Blog Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Totam, ex neque harum sed adipisci exercitationem quis explicabo quam
        tempora maxime.
      </p>
      <Gap height={20} />
      <Link tittle="kembali ke home" onClick={() => navigate("/")} />
    </div>
  );
};

export default DetailBLog;
