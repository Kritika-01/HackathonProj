
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./index.css";
  import { GoogleOAuthProvider } from "@react-oauth/google";

  createRoot(document.getElementById("root")!).render(
    <GoogleOAuthProvider clientId="500801423518-8brvj49hvq2bukaij7flir1km1aoickb.apps.googleusercontent.com">
  <App />
  </GoogleOAuthProvider>
  
);
  