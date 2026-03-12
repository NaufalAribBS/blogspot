import React from "react";
import { RegisterBg } from "../../../assets";
import "./blogItem.scss";
import { useNavigate } from "react-router-dom";
import { Button, Gap } from "../../atoms";

const BlogItem = (props) => {
  const navigate = useNavigate();
  const { image, name, date, tittle, body } = props;
  return (
    <div className="blog-item">
      <img className="image-thumb" src={image} alt="post" />
      <div className="content-detail">
        <p className="tittle">{tittle}</p>
        <p className="author">
          {name} - {date}
        </p>
        <p className="body">{body}</p>
        <Gap height={20} />
        <Button tittle="View detail" onClick={() => navigate("/detail-blog")} />
      </div>
    </div>
  );
};

export default BlogItem;
