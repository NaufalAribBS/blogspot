import React from "react";
import { Button, Gap, Input, Link, TextArea, Upload } from "../../components";
import "./createBLog.scss";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { postToAPI, setForm, setImgPreview } from "../../config/redux/action";

const CreateBlog = () => {
  const { form, imgPreview } = useSelector((state) => state.createBlogReducer);
  const { tittle, body } = form;
  const dispatch = useDispatch();
  // const [tittle, setTittle] = useState("");
  // const [body, setBody] = useState("");
  // const [image, setImage] = useState("");
  // const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const onSubmit = () => {
    postToAPI(form);
  };

  const onImageUpload = (e) => {
    const file = e.target.files[0];
    dispatch(setForm("images", file));
    dispatch(setImgPreview(URL.createObjectURL(file)));
  };
  return (
    <div className="blog-post">
      <Link tittle="kembali" onClick={() => navigate("/")} />
      <p className="tittle">Create New Blog Post</p>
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
        <Button tittle="save" onClick={onSubmit} />
      </div>
    </div>
  );
};

export default CreateBlog;
