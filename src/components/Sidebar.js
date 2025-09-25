import React, { Component } from "react";
import{ Link } from "react-router-dom";
class Sidebar extends Component {
  render() {
    const { isOpen } = this.props;
    return (
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <h2 className="sidebar-title">Dashboard</h2>
        <ul>
          <Link to="/general" style={{ textDecoration: 'none', color: 'white' }}><li>🏠 General</li></Link>
          <Link to="/sports"style={{ textDecoration: 'none', color: 'white' }}><li>👤 Sports</li></Link>
          <Link to="/health"style={{ textDecoration: 'none', color: 'white' }}><li>⚙️ Health</li></Link>
          <Link to="/business"style={{ textDecoration: 'none', color: 'white' }}><li>📊 Business</li></Link>
          <Link to="/entertainment"style={{ textDecoration: 'none', color: 'white' }}><li>🎨 Entertainment</li></Link>
          <Link to="/science"style={{ textDecoration: 'none', color: 'white' }}><li>🔬 Science</li></Link>
          <Link to="/technology"style={{ textDecoration: 'none', color: 'white' }}><li>🌍 Technology</li></Link>
        </ul>
      </aside>
    );
  }
}

export default Sidebar;
