import React from "react";
import { Button, Gap, Input, Link, TextArea, Upload } from "../../components";
import "./createBLog.scss";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  postToAPI,
  setForm,
  setImgPreview,
  updateToAPI,
} from "../../config/redux/action";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const CreateBlog = () => {
  const { id } = useParams();

  const { form, imgPreview } = useSelector((state) => state.createBlogReducer);
  const { tittle, body } = form;
  const [isUpdate, setIsUpdate] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setIsUpdate(true);
      axios
        .get(`http://localhost:4000/v1/blog/post/${id}`)
        .then((res) => {
          const data = res.data.data;
          console.log("res:", data);
          dispatch(setForm("tittle", data.tittle));
          dispatch(setForm("body", data.body));
          dispatch(setImgPreview(`http://localhost:4000/${data.images}`));
        })
        .catch((err) => {
          console.log("err:", err);
        });
    }
  }, []);

  const onSubmit = () => {
    if (isUpdate) {
      console.log("Update data");
      updateToAPI(form, id);
    } else {
      console.log("Create data");
      postToAPI(form);
    }
  };

  const onImageUpload = (e) => {
    const file = e.target.files[0];
    dispatch(setForm("images", file));
    dispatch(setImgPreview(URL.createObjectURL(file)));
  };
  return (
    <div className="blog-post">
      <Link tittle="kembali" onClick={() => navigate("/")} />
      <p className="tittle">{isUpdate ? "Update" : "Create New"} Blog Post</p>
      <Input
        label="Post Tittle"
        value={tittle}
        onChange={(e) => dispatch(setForm("tittle", e.target.value))}
      />
      <Upload onChange={(e) => onImageUpload(e)} img={imgPreview} />
      <TextArea
        value={body}
        onChange={(e) => dispatch(setForm("body", e.target.value))}
      />
      <Gap height={20} />
      <div className="button-action">
        <Button tittle={isUpdate ? "Update" : "Simpan"} onClick={onSubmit} />
      </div>
    </div>
  );
};

export default CreateBlog;
