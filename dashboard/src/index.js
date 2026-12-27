import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import "./index.css";
import Home from "./components/Home";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0f766e",
      dark: "#0b5e57",
    },
    secondary: {
      main: "#f59e0b",
    },
    background: {
      default: "#f8faf9",
    },
  },
  shape: {
    borderRadius: 10,
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
