import React from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  useTheme,
} from '@mui/material';
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  List as ListIcon,
  BarChart as StatsIcon,
} from '@mui/icons-material';
import { useThemeStore } from '@/store';

const Header: React.FC = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const location = useLocation();
  const theme = useTheme();

  const navItems = [
    { path: '/list', label: 'Объявления', icon: <ListIcon /> },
    { path: '/stats', label: 'Статистика', icon: <StatsIcon /> },
  ];

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            textDecoration: 'none',
            color: theme.palette.primary.main,
            fontWeight: 700,
            mr: 4,
          }}
        >
          Авито Модерация
        </Typography>

        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.path}
              component={RouterLink}
              to={item.path}
              startIcon={item.icon}
              variant={location.pathname === item.path ? 'contained' : 'text'}
              color="primary"
            >
              {item.label}
            </Button>
          ))}
        </Box>

        <IconButton onClick={toggleTheme} color="inherit">
          {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;