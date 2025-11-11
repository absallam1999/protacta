import { createSlice } from '@reduxjs/toolkit';


// Theme options
export const THEME_OPTIONS = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
};

const getSystemTheme = () => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? THEME_OPTIONS.DARK : THEME_OPTIONS.LIGHT;
};

const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('theme');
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

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    theme: getInitialTheme(),
    effectiveTheme: getEffectiveTheme(getInitialTheme()),
    systemTheme: getSystemTheme()
  },
  reducers: {
    toggleTheme: (state) => {
      const themes = Object.values(THEME_OPTIONS);
      const currentIndex = themes.indexOf(state.theme);
      const nextIndex = (currentIndex + 1) % themes.length;
      
      state.theme = themes[nextIndex];
      state.effectiveTheme = getEffectiveTheme(state.theme);
      localStorage.setItem('theme', state.theme);
    },
    
    setTheme: (state, action) => {
      if (Object.values(THEME_OPTIONS).includes(action.payload)) {
        state.theme = action.payload;
        state.effectiveTheme = getEffectiveTheme(state.theme);
        localStorage.setItem('theme', state.theme);
      }
    },
    
    setLightTheme: (state) => {
      state.theme = THEME_OPTIONS.LIGHT;
      state.effectiveTheme = THEME_OPTIONS.LIGHT;
      localStorage.setItem('theme', THEME_OPTIONS.LIGHT);
    },
    
    setDarkTheme: (state) => {
      state.theme = THEME_OPTIONS.DARK;
      state.effectiveTheme = THEME_OPTIONS.DARK;
      localStorage.setItem('theme', THEME_OPTIONS.DARK);
    },
    
    setSystemTheme: (state) => {
      state.theme = THEME_OPTIONS.SYSTEM;
      state.effectiveTheme = getSystemTheme();
      state.systemTheme = getSystemTheme();
      localStorage.setItem('theme', THEME_OPTIONS.SYSTEM);
    },
    
    updateSystemTheme: (state) => {
      const newSystemTheme = getSystemTheme();
      state.systemTheme = newSystemTheme;
      
      if (state.theme === THEME_OPTIONS.SYSTEM) {
        state.effectiveTheme = newSystemTheme;
      }
    },
    
    // Initialize theme on app start
    initializeTheme: (state) => {
      const savedTheme = getInitialTheme();
      state.theme = savedTheme;
      state.effectiveTheme = getEffectiveTheme(savedTheme);
      state.systemTheme = getSystemTheme();
    }
  },
});

// Export theme detection utility
export const detectSystemThemeChange = (store) => {
  if (typeof window !== 'undefined') {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      store.dispatch(updateSystemTheme());
      
      // Update document attribute for CSS
      const effectiveTheme = getEffectiveTheme(store.getState().theme.theme);
      document.documentElement.setAttribute('data-theme', effectiveTheme);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Cleanup function
    return () => mediaQuery.removeEventListener('change', handleChange);
  }
};

// Export theme helpers
export const themeHelpers = {
  getThemeDisplayName: (theme) => {
    const names = {
      [THEME_OPTIONS.LIGHT]: 'فاتح',
      [THEME_OPTIONS.DARK]: 'داكن',
      [THEME_OPTIONS.SYSTEM]: 'النظام'
    };
    return names[theme] || theme;
  },
  
  getThemeIcon: (theme) => {
    const icons = {
      [THEME_OPTIONS.LIGHT]: '☀️',
      [THEME_OPTIONS.DARK]: '🌙',
      [THEME_OPTIONS.SYSTEM]: '💻'
    };
    return icons[theme] || '⚡';
  },
  
  getNextTheme: (currentTheme) => {
    const themes = Object.values(THEME_OPTIONS);
    const currentIndex = themes.indexOf(currentTheme);
    return themes[(currentIndex + 1) % themes.length];
  }
};

export const { 
  toggleTheme, 
  setTheme, 
  setLightTheme, 
  setDarkTheme, 
  setSystemTheme, 
  updateSystemTheme,
  initializeTheme 
} = themeSlice.actions;

export default themeSlice.reducer;