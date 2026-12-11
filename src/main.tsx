
import React from "react";
import ReactDOM from "react-dom/client";

import { themeClass } from "./styles/theme.css";

import App from "./App";

import "./index.css";
import "./styles/global.css.ts";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <div className={themeClass}>
      <App />
    </div>
  </React.StrictMode>
);
