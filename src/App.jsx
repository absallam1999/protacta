import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import { store } from './store';

import { initializeTheme, detectSystemThemeChange } from './store/slices/themeSlice';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Categories from './pages/Categories';
import Products from './pages/Products';
import Cookies from './pages/Cookies';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Help from './pages/Help';
import Contact from './pages/Contact';
import Error from './pages/Error';

import './styles/index.css';

function App() {
  const dispatch = useDispatch();
  const { effectiveTheme } = useSelector(state => state.theme);

  useEffect(() => {
    // Initialize theme on app start
    dispatch(initializeTheme());
  }, [dispatch]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', effectiveTheme);
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'ar';
  }, [effectiveTheme]);

  useEffect(() => {
    // Setup system theme change listener
    const cleanup = detectSystemThemeChange(store);
    
    return cleanup;
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Public routes */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="contact" element={<Contact />} />

          {/* Legal pages */}
          <Route path="help" element={<Help />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="cookies" element={<Cookies />} />
          
          {/* 404 */}
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;