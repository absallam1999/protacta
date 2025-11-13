import { createSlice } from "@reduxjs/toolkit";

// Theme options
export const THEME_OPTIONS = {
  LIGHT: "light",
  DARK: "dark",
  SYSTEM: "system",
};

const getSystemTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? THEME_OPTIONS.DARK
    : THEME_OPTIONS.LIGHT;
};

const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme && Object.values(THEME_OPTIONS).includes(savedTheme)) {
      return savedTheme;
    }

    // If no saved theme or invalid, default to system
    return THEME_OPTIONS.SYSTEM;
  }
  return THEME_OPTIONS.SYSTEM;
};

const getEffectiveTheme = (theme) => {
  return theme === THEME_OPTIONS.SYSTEM ? getSystemTheme() : theme;
};

// Function to apply theme to document
const applyThemeToDocument = (effectiveTheme) => {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", effectiveTheme);
    document.documentElement.style.colorScheme = effectiveTheme;

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        "content",
        effectiveTheme === "dark" ? "#0a0a0a" : "#ffffff",
      );
    }
  }
};

// Then in each reducer, call applyThemeToDocument(state.effectiveTheme);

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    theme: getInitialTheme(),
    effectiveTheme: getEffectiveTheme(getInitialTheme()),
    systemTheme: getSystemTheme(),
  },
  reducers: {
    toggleTheme: (state) => {
      const themes = Object.values(THEME_OPTIONS);
      const currentIndex = themes.indexOf(state.theme);
      const nextIndex = (currentIndex + 1) % themes.length;

      state.theme = themes[nextIndex];
      state.effectiveTheme = getEffectiveTheme(state.theme);
      localStorage.setItem("theme", state.theme);

      // Apply theme immediately
      applyThemeToDocument(state.effectiveTheme);
    },

    setTheme: (state, action) => {
      if (Object.values(THEME_OPTIONS).includes(action.payload)) {
        state.theme = action.payload;
        state.effectiveTheme = getEffectiveTheme(state.theme);
        localStorage.setItem("theme", state.theme);

        // Apply theme immediately
        applyThemeToDocument(state.effectiveTheme);
      }
    },

    setLightTheme: (state) => {
      state.theme = THEME_OPTIONS.LIGHT;
      state.effectiveTheme = THEME_OPTIONS.LIGHT;
      localStorage.setItem("theme", THEME_OPTIONS.LIGHT);

      // Apply theme immediately
      applyThemeToDocument(state.effectiveTheme);
    },

    setDarkTheme: (state) => {
      state.theme = THEME_OPTIONS.DARK;
      state.effectiveTheme = THEME_OPTIONS.DARK;
      localStorage.setItem("theme", THEME_OPTIONS.DARK);

      // Apply theme immediately
      applyThemeToDocument(state.effectiveTheme);
    },

    setSystemTheme: (state) => {
      state.theme = THEME_OPTIONS.SYSTEM;
      state.effectiveTheme = getSystemTheme();
      state.systemTheme = getSystemTheme();
      localStorage.setItem("theme", THEME_OPTIONS.SYSTEM);

      // Apply theme immediately
      applyThemeToDocument(state.effectiveTheme);
    },

    updateSystemTheme: (state) => {
      const newSystemTheme = getSystemTheme();
      state.systemTheme = newSystemTheme;

      if (state.theme === THEME_OPTIONS.SYSTEM) {
        state.effectiveTheme = newSystemTheme;
        // Apply theme immediately
        applyThemeToDocument(state.effectiveTheme);
      }
    },

    // Initialize theme on app start
    initializeTheme: (state) => {
      const savedTheme = getInitialTheme();
      state.theme = savedTheme;
      state.effectiveTheme = getEffectiveTheme(savedTheme);
      state.systemTheme = getSystemTheme();

      // Apply theme immediately on initialization
      applyThemeToDocument(state.effectiveTheme);
    },
  },
});

// Export theme detection utility
export const detectSystemThemeChange = () => {
  if (typeof window !== "undefined") {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e) => {
      // Dispatch the action directly
      if (typeof window !== "undefined" && window.store) {
        window.store.dispatch(updateSystemTheme());
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    // Cleanup function
    return () => mediaQuery.removeEventListener("change", handleChange);
  }
};

// Export theme helpers
export const themeHelpers = {
  getThemeDisplayName: (theme) => {
    const names = {
      [THEME_OPTIONS.LIGHT]: "فاتح",
      [THEME_OPTIONS.DARK]: "داكن",
      [THEME_OPTIONS.SYSTEM]: "النظام",
    };
    return names[theme] || theme;
  },

  getThemeIcon: (theme) => {
    const icons = {
      [THEME_OPTIONS.LIGHT]: "☀️",
      [THEME_OPTIONS.DARK]: "🌙",
      [THEME_OPTIONS.SYSTEM]: "💻",
    };
    return icons[theme] || "⚡";
  },

  getNextTheme: (currentTheme) => {
    const themes = Object.values(THEME_OPTIONS);
    const currentIndex = themes.indexOf(currentTheme);
    return themes[(currentIndex + 1) % themes.length];
  },

  // Helper to apply theme immediately
  applyTheme: (theme) => {
    const effectiveTheme =
      theme === THEME_OPTIONS.SYSTEM ? getSystemTheme() : theme;
    applyThemeToDocument(effectiveTheme);
  },
};

export const {
  toggleTheme,
  setTheme,
  setLightTheme,
  setDarkTheme,
  setSystemTheme,
  updateSystemTheme,
  initializeTheme,
} = themeSlice.actions;

export default themeSlice.reducer;
