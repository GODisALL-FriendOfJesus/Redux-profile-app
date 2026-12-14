import React from "react";
import Profile from "../src/components/Login";
import Login from "../src/userstate/Profile";
function App() {
  return (
    <div className="app-container">
      <div className="app-layout">
        <div className="card">
          <Profile />
        </div>
        <div className="card">
          <Login />
        </div>
      </div>
    </div>
  );
}

export default App;