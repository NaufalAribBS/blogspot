import React from "react";
import { RegisterBg } from "../../../assets";
import "./blogItem.scss";

const BlogItem = () => {
  return (
    <div className="blog-item">
      <img className="image-thumb" src={RegisterBg} alt="post" />
      <div className="content-detail">
        <p className="tittle">Tittle Blog</p>
        <p className="author">Author - Date post</p>
        <p className="body">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas maiores
          laboriosam aperiam officiis similique.
        </p>
      </div>
    </div>
  );
};

export default BlogItem;
