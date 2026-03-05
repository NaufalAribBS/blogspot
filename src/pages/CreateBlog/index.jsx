import React from "react";
import { Button, Gap, Input, Link, TextArea, Upload } from "../../components";
import "./createBLog.scss";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const navigate = useNavigate();
  return (
    <div className="blog-post">
      <Link tittle="kembali" onClick={() => navigate("/")} />
      <p className="tittle">Create New Blog Post</p>
      <Input label="Post Tittle" />
      <Upload />
      <TextArea />
      <Gap height={20} />
      <div className="button-action">
        <Button tittle="save" />
      </div>
    </div>
  );
};

export default CreateBlog;
