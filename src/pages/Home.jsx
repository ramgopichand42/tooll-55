import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="main-buttons">
      <Link to="/tutorials" className="big-btn">Tutorials (Learn)</Link>
      <Link to="/practice" className="big-btn">Practice</Link>
      <Link to="/test" className="big-btn">Test / Games</Link>
      <Link to="/progress" className="big-btn">Progress Report</Link>
    </div>
  );
}

export default Home;
