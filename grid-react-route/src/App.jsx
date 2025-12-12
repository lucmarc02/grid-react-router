import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "./styles.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";

const App = () => {
  return (
    <Router>
      <div className="dashboard">
        <Sidebar />
        <div className="content">
          <Header />
          <Main />
        </div>
      </div>
    </Router>
  );
};

export default App;
