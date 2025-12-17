import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css"; // Your global styles
import App from "./App";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
    <BrowserRouter
    future={{
      v7_relativeSplatPath:true,
      v7_startTransition:true
    }}>
      <App />
    </BrowserRouter>
);
