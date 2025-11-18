import React from "react";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Simple React CI/CD Demo</h1>
      <p>
        This is a very simple one-page React application used to practice
        GitHub + Jenkins CI/CD.
      </p>
      <p>
        You can change this text, push it to GitHub, and see Jenkins build
        and deploy the updated version.
      </p>
      <p>
        App Version: <strong>1.0.0</strong>
      </p>
    </div>
  );
}

export default App;
