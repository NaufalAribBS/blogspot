import React from "react";
import { BlogItem, Button, Gap } from "../../components";
import "./home.scss";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setDataBlog } from "../../config/redux/action";
import { useState } from "react";

const Home = () => {
  const [counter, setCounter] = useState(1);
  const { dataBlog, page } = useSelector((state) => state.homeReducer);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    dispatch(setDataBlog(counter));
  }, [dispatch, counter]);

  const previous = () => {
    setCounter((prev) => (prev <= 1 ? 1 : prev - 1));
  };

  const next = () => {
    setCounter((prev) => (prev >= page.totalPage ? page.totalPage : prev + 1));
  };
  return (
    <div className="home-page-wrapper">
      <div className="create-wrapper">
        <Button tittle="create blog" onClick={() => navigate("/create-blog")} />
      </div>
      <Gap height={20} />
      <div className="content-wrapper">
        {dataBlog.map((blog) => {
          return (
            <BlogItem
              key={blog._id}
              image={`http://localhost:4000/${blog.images}`}
              tittle={blog.tittle}
              body={blog.body}
              name={blog.author.name}
              date={blog.createdAt}
              _id={blog._id}
            />
          );
        })}
      </div>
      <div className="pagination">
        <Button tittle="Previous" onClick={previous} />
        <Gap width={20} />
        <p className="text-page">
          {page.currentPage}/{page.totalPage}
        </p>
        <Gap width={20} />
        <Button tittle="Next" onClick={next} />
      </div>
      <Gap height={20} />
    </div>
  );
};

export default Home;
