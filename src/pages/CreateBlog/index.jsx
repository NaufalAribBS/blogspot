import React from "react";
import { Button, Gap, Input, TextArea, Upload } from "../../components";
import "./createBLog.scss";

const CreateBlog = () => {
  return (
    <div className="blog-post">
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
