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

import avitoLogoLight from '@/assets/avito-logo.png';
import avitoLogoDark from '@/assets/avito-logo-dark.png';

const Header: React.FC = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const location = useLocation();
  const theme = useTheme();

  const currentLogo = isDarkMode ? avitoLogoDark : avitoLogoLight;

  const navItems = [
    { path: '/list', label: 'Объявления', icon: <ListIcon /> },
    { path: '/stats', label: 'Статистика', icon: <StatsIcon /> },
  ];

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Box
          component={RouterLink}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
            mr: 4,
            transition: 'opacity 0.2s',
            '&:hover': {
              opacity: 0.85,
            },
          }}
        >
          <Box
            component="img"
            src={currentLogo}
            alt="Авито"
            sx={{
              width: 36,
              height: 36,
              objectFit: 'contain',
              transition: 'opacity 0.3s ease',
            }}
          />
          <Box>
            <Typography
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 900,
                fontSize: '1.2rem',
                lineHeight: 1.1,
              }}
            >
              Avito
            </Typography>
            <Typography
              sx={{
                color: theme.palette.text.secondary,
                fontSize: '0.65rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}
            >
              Модерация
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.path}
              component={RouterLink}
              to={item.path}
              startIcon={item.icon}
              variant={location.pathname === item.path ? 'contained' : 'text'}
              color="primary"
              size="small"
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