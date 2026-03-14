import React from "react";
import { Button, Gap, Input, Link, TextArea, Upload } from "../../components";
import "./createBLog.scss";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const CreateBlog = () => {
  const [tittle, setTittle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const onSubmit = () => {
    console.log("tittle", tittle);
    console.log("body", body);
    console.log("image", image);

    const data = new FormData();
    data.append("tittle", tittle);
    data.append("body", body);
    data.append("images", image);

    axios
      .post("http://localhost:4000/v1/blog/post", data, {
        headers: {
          "content-type": "multipart/form-data",
        },
      })
      .then((res) => {
        console.log("post success", res);
      })
      .catch((err) => {
        console.log("err:", err);
      });
  };

  const onImageUpload = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };
  return (
    <div className="blog-post">
      <Link tittle="kembali" onClick={() => navigate("/")} />
      <p className="tittle">Create New Blog Post</p>
      <Input
        label="Post Tittle"
        value={tittle}
        onChange={(e) => setTittle(e.target.value)}
      />
      <Upload onChange={(e) => onImageUpload(e)} img={imagePreview} />
      <TextArea value={body} onChange={(e) => setBody(e.target.value)} />
      <Gap height={20} />
      <div className="button-action">
        <Button tittle="save" onClick={onSubmit} />
      </div>
    </div>
  );
};

export default CreateBlog;
