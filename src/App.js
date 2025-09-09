import React from "react";
import JumpGameIX from "./JumpGameIX";
import './JumpGameIX.css'

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Jump Game IX - Interactive Solution</h1>
        <p>Find the maximum value reachable from each index</p>
      </header>
      <JumpGameIX />
    </div>
  );
};

export default App;
