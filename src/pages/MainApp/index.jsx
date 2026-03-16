import React from "react";
import {
  BrowserRouter as Router,
  Routes as RouterRoutes,
  Route,
} from "react-router-dom";
import CreateBlog from "../CreateBlog";
import DetailBLog from "../DetailBlog";
import Home from "../Home";
import { Footer, Header } from "../../components";
import "./mainApp.scss";

const MainApp = () => {
  return (
    <div className="main-app-wrapper">
      <Header />
      <div className="content-wrapper">
        <RouterRoutes>
          <Route path="/create-blog/:id?" element={<CreateBlog />} />
          <Route path="/detail-blog/:id" element={<DetailBLog />} />
          <Route index element={<Home />} />
        </RouterRoutes>
      </div>
      <Footer />
    </div>
  );
};

export default MainApp;
