import React, { useState } from "react";
import data from "./data.js";
import SingleQuestion from "./Question";
import "./App.css";

function App() {
  return (
    <main>
      <div className="container">
        <h3>FAQ</h3>
        <section className="info">
          {data.map((q) => {
            return <SingleQuestion title={q.title} info={q.info} key={q.id} />;
          })}
        </section>
      </div>
    </main>
  );
}

export default App;
