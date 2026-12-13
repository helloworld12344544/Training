import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Workspace from "./Workspace";
import "./styles.css";
import "./workspace.css";

const isWorkspace = new URLSearchParams(window.location.search).get("workspace") === "1";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>{isWorkspace ? <Workspace /> : <App />}</React.StrictMode>
);
