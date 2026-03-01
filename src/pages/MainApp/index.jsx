import React from "react";
import {
  BrowserRouter as Router,
  Routes as RouterRoutes,
  Route,
} from "react-router-dom";
import CreateBlog from "../CreateBlog";
import DetailBLog from "../DetailBlog";
import Home from "../Home";

const MainApp = () => {
  return (
    <div>
      <p>Header</p>
      <Router>
        <RouterRoutes>
          <Route path="/create-blog" element={<CreateBlog />} />
          <Route path="/detail-blog" element={<DetailBLog />} />
          <Route path="/" element={<Home />} />
        </RouterRoutes>
      </Router>
      <p>Footer</p>
    </div>
  );
};

export default MainApp;
