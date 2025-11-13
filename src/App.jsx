import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Category from "./pages/Category";
import Discounts from "./pages/Discounts";
import Products from "./pages/Products";
import Product from "./pages/Product";
import Privacy from "./pages/Privacy";
import Returns from "./pages/Returns";
import About from "./pages/About";
import Sales from "./pages/Sales";
import Terms from "./pages/Terms";
import Faqs from "./pages/Faqs";
import Contact from "./pages/Contact";
import Error from "./pages/Error";

import "./styles/index.css";

function App() {
  const { effectiveTheme } = useSelector((state) => state.theme);

  useEffect(() => {
    // Apply theme changes when effectiveTheme updates
    document.documentElement.setAttribute("data-theme", effectiveTheme);
    document.documentElement.style.colorScheme = effectiveTheme;

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        "content",
        effectiveTheme === "dark" ? "#0a0a0a" : "#ffffff",
      );
    } else {
      // Create meta tag if it doesn't exist
      const meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.content = effectiveTheme === "dark" ? "#0a0a0a" : "#ffffff";
      document.head.appendChild(meta);
    }
  }, [effectiveTheme]);

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}
    >
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Public routes */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<Product />} />
          <Route path="categories" element={<Categories />} />
          <Route path="categories/:id" element={<Category />} />
          <Route path="discounts" element={<Discounts />} />
          <Route path="contact" element={<Contact />} />
          <Route path="sales" element={<Sales />} />

          {/* Legal pages */}
          <Route path="privacy" element={<Privacy />} />
          <Route path="returns" element={<Returns />} />
          <Route path="terms" element={<Terms />} />
          <Route path="faqs" element={<Faqs />} />

          {/* 404 */}
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
