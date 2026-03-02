import React from "react";
// react-router-dom v6/v7 uses `Routes` instead of `Switch` and `element` prop on Route
import {
  BrowserRouter as Router,
  Routes as RouterRoutes,
  Route,
} from "react-router-dom";
import { Login, MainApp, Register } from "../../pages";

export function Routes() {
  return (
    <Router>
      <RouterRoutes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<MainApp />} />
      </RouterRoutes>
    </Router>
  );
}
