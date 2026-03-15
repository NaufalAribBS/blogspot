import React, { useEffect, useState } from "react";
import { RegisterBg } from "../../assets";
import "./detailBlog.scss";
import { Gap, Link } from "../../components";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const DetailBLog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    axios
      .get(`http://localhost:4000/v1/blog/post/${id}`)
      .then((res) => {
        // Ubah sesuai struktur respons API
        const data = res.data?.data || res.data;
        setBlog(data);
      })
      .catch((err) => {
        setError(
          err.response?.data?.message || err.message || "Terjadi kesalahan",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading detail blog...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!blog) return <p>Blog tidak ditemukan.</p>;

  return (
    <div className="detail-blog-wrapper">
      <img
        className="img-cover"
        src={blog.images ? `http://localhost:4000/${blog.images}` : RegisterBg}
        alt="thumb"
      />
      <p className="blog-tittle">
        {blog.tittle || blog.title || "(judul tidak tersedia)"}
      </p>
      <p className="blog-author">
        {blog.author?.name || "Penulis tidak ada"} -{" "}
        {new Date(
          blog.createdAt || blog.created_at || Date.now(),
        ).toLocaleDateString()}
      </p>
      <p className="blog-body">
        {blog.body || blog.content || "(isi tidak tersedia)"}
      </p>
      <Gap height={20} />
      <Link tittle="kembali ke home" onClick={() => navigate("/")} />
    </div>
  );
};

export default DetailBLog;
