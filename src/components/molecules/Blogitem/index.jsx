import React from "react";
import "./blogItem.scss";
import { useNavigate } from "react-router-dom";
import { Button, Gap } from "../../atoms";

const BlogItem = (props) => {
  const navigate = useNavigate();
  const { image, name, date, tittle, body, _id, onDeletee } = props;
  return (
    <div className="blog-item">
      <img className="image-thumb" src={image} alt="post" />
      <div className="content-detail">
        <div className="tittle-wrapper">
          <p className="tittle">{tittle}</p>
          <div className="edit-wrapper">
            <p className="edit" onClick={() => navigate(`/create-blog/${_id}`)}>
              Edit
            </p>
            |{" "}
            <p className="delete" onClick={() => onDeletee(_id)}>
              Delete
            </p>
          </div>
        </div>
        <p className="author">
          {name} - {date}
        </p>
        <p className="body">{body}</p>
        <Gap height={20} />
        <Button
          tittle="View detail"
          onClick={() => navigate(`/detail-blog/${_id}`)}
        />
      </div>
    </div>
  );
};

export default BlogItem;
