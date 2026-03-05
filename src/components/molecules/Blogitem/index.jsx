import React from "react";
import { RegisterBg } from "../../../assets";
import "./blogItem.scss";
import { useNavigate } from "react-router-dom";
import { Button, Gap } from "../../atoms";

const BlogItem = () => {
  const navigate = useNavigate();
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
        <Gap height={20} />
        <Button tittle="View detail" onClick={() => navigate("/detail-blog")} />
      </div>
    </div>
  );
};

export default BlogItem;
