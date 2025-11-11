import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import App from "./App";

// Theme initialization before renders
const initializeApp = () => {
  const savedTheme = localStorage.getItem('theme') || 'system';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const effectiveTheme = savedTheme === 'system' ? systemTheme : savedTheme;
  
  document.documentElement.setAttribute('data-theme', effectiveTheme);
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
  document.body.classList.add('bg-white', 'dark:bg-gray-900');
};

initializeApp();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);