import React from "react";
import { createRoot } from "react-dom/client";

const App = () => (
  <>
    <p>
      This is the starting template for the second assessment in the Web
      Application Development course
    </p>
    <p>
      <strong>Start here:</strong> open the <code>README.md</code> file in the
      root of this project and work through its steps in order before you
      change any code.
    </p>
  </>
);

const root = createRoot(document.getElementById("root"));
root.render(<App />);
