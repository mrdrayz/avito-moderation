import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import { useThemeStore } from '@/store';
import { lightTheme, darkTheme } from '@/theme';

import ListPage from '@/pages/ListPage';
import ItemPage from '@/pages/ItemPage';
import StatsPage from '@/pages/StatsPage';

import Layout from '@/components/common/Layout';

function App() {
  const { isDarkMode } = useThemeStore();
  const location = useLocation();

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Layout>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Navigate to="/list" replace />} />
            <Route path="/list" element={<ListPage />} />
            <Route path="/item/:id" element={<ItemPage />} />
            <Route path="/stats" element={<StatsPage />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </ThemeProvider>
  );
}

export default App;