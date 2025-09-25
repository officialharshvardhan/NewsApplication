import React, { Component } from "react";
import{ Link } from "react-router-dom";
class Navbar extends Component {
  render() {
    return (
      <nav className="navbar">
        <h1 className="logo">NewsOn</h1>
        <div className="nav-links">
        <Link to="/" style={{ textDecoration: 'none', color: 'white' }}><div className ="link Home">Home</div></Link>
        <Link to="/About" style={{ textDecoration: 'none', color: 'white' }}><div className =" link About">About</div></Link>
        <button className="menu-btn" onClick={this.props.toggleSidebar}>
          ☰
        </button>
        </div>
      </nav>
    );
  }
}

export default Navbar;
