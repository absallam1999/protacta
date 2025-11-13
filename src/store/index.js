import { configureStore } from "@reduxjs/toolkit";
import themeSlice, {
  initializeTheme,
  detectSystemThemeChange,
} from "./slices/themeSlice";
import authSlice from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    theme: themeSlice,
    auth: authSlice,
  },
});

// Initialize theme immediately
store.dispatch(initializeTheme());

// Set up system theme change detection
detectSystemThemeChange(store);

// Make store available globally for theme detection
if (typeof window !== "undefined") {
  window.store = store;
}
