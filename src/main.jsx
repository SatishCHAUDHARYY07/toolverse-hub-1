
import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <div style={{
      fontFamily: "Arial",
      textAlign: "center",
      padding: "50px"
    }}>
      <h1>ToolVerse Hub</h1>
      <p>Free Online Calculators, PDF, Image & Text Utilities</p>
      <h2>Website is working!</h2>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
