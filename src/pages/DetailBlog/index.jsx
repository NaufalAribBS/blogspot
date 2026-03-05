import React from "react";
import { RegisterBg } from "../../assets";
import "./detailBlog.scss";

const DetailBLog = () => {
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
    </div>
  );
};

export default DetailBLog;
