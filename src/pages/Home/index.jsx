import React from "react";
import { BlogItem, Button, Gap } from "../../components";
import "./home.scss";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

const Home = () => {
  // const [dataBlog, setDataBlog] = useState([]);

  const { dataBlogs, name } = useSelector((state) => state);
  const dispatch = useDispatch();

  // console.log('state global', stateGlobal);
  console.log("data blog global", dataBlogs);
  useEffect(() => {
    setTimeout(() => {
      dispatch({ type: "UPDATE_NAME" });
    }, 3000);
    axios
      .get("http://localhost:4000/v1/blog/posts")
      .then((result) => {
        console.log("data API", result.data);
        const responseAPI = result.data;
        // setDataBlog(responseAPI.data);
        dispatch({ type: "UPDATE_DATA_BLOG", payload: responseAPI.data });
      })
      .catch((err) => {
        console.log("error", err);
      });
  }, []);

  const navigate = useNavigate();
  return (
    <div className="home-page-wrapper">
      <div className="create-wrapper">
        <Button tittle="create blog" onClick={() => navigate("/create-blog")} />
      </div>
      <p>{name}</p>
      <Gap height={20} />
      <div className="content-wrapper">
        {dataBlogs.map((blog) => {
          return (
            <BlogItem
              key={blog._id}
              image={`http://localhost:4000/${blog.images}`}
              tittle={blog.tittle}
              body={blog.body}
              name={blog.author.name}
              date={blog.createdAt}
            />
          );
        })}
      </div>
      <div className="pagination">
        <Button tittle="Previous" />
        <Gap width={20} />
        <Button tittle="Next" />
      </div>
      <Gap height={20} />
    </div>
  );
};

export default Home;
