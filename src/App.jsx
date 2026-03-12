import React from "react";
// import "./App.css";
import { Routes, store } from "./config";
import { Provider } from "react-redux";

const App = () => {
  return (
    <Provider store={store}>
      <Routes />
    </Provider>
  );
};

export default App;
