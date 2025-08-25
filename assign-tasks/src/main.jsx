
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

import "bootstrap/dist/css/bootstrap.min.css";
import { UserProvider, UsersContext } from "./Context/UsersContext";
import { AuthProvider } from "./Context/AuthContext";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    
       <AuthProvider>
         <UserProvider>
          <App />
          </UserProvider>    
       </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
