import React, { Component } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar.js";
import "./App.css";
import { Home } from "./components/Home.js";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer.js";
import NewsPage from "./components/NewsPage.js";
import About from "./components/About.js";
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false
    };
  }

  toggleSidebar = () => {
    this.setState((prevState) => ({
      isOpen: !prevState.isOpen
    }));
  };

  render() {
    return (
      <Router>
        <div className="app">
          {/* Sidebar */}
          <Sidebar isOpen={this.state.isOpen} />

          {/* Main content */}
          <div className="main">
            <Navbar toggleSidebar={this.toggleSidebar} />
            <div className="spacer"></div>

            {/* Routes */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/About" element={<About/>} />  
              <Route path="/general"  element={<NewsPage key="general" category="general"/>} />
              <Route path="/sports"  element={<NewsPage key="sports"  category="sports"/>} />
              <Route path="/health"  element={<NewsPage  key="health" category="health"/>} />
              <Route path="/business" element={<NewsPage  key="business" category="business"/>} />
              <Route path="/entertainment"  element={<NewsPage  key="entertainment" category="entertainment"/>} />
              <Route path="/science"element={<NewsPage key="science"   category="science"/>} />
              <Route path="/technology" element={<NewsPage key="technology"  category="technology"/>} /> 
            </Routes>

            {/* Footer (always visible) */}
            <Footer />
          </div>
        </div>
      </Router>
    );
  }
}


export default App;