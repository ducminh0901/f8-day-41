// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider as ReduxProvicer } from "react-redux";
import { store } from "./store";

createRoot(document.getElementById("root")).render(
    <ReduxProvicer store={store}>
        <App />
    </ReduxProvicer>
);
