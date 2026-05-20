import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import Sidebar from '../components/common/Sidebar';
import Navbar from '../components/common/Navbar';
import { useLocation } from 'react-router-dom';

export const MainLayout = ({ children, sidebarItems = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  const defaultSidebarItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: () => <Box sx={{ fontSize: 20 }}>📊</Box>
    },
    {
      label: 'Contacts',
      path: '/contacts',
      icon: () => <Box sx={{ fontSize: 20 }}>👥</Box>
    },
    {
      label: 'Campaigns',
      path: '/campaigns',
      icon: () => <Box sx={{ fontSize: 20 }}>📢</Box>
    },
    {
      label: 'Messaging',
      path: '/messaging',
      icon: () => <Box sx={{ fontSize: 20 }}>💬</Box>
    },
    {
      label: 'Media',
      path: '/media',
      icon: () => <Box sx={{ fontSize: 20 }}>📁</Box>
    },
    {
      label: 'Reports',
      path: '/reports',
      icon: () => <Box sx={{ fontSize: 20 }}>📈</Box>
    },
    {
      label: 'Settings',
      path: '/settings',
      icon: () => <Box sx={{ fontSize: 20 }}>⚙️</Box>
    }
  ];

  const items = sidebarItems.length > 0 ? sidebarItems : defaultSidebarItems;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        background: theme.palette.background.default
      }}
    >
      {/* Sidebar */}
      <Sidebar
        items={items}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          ml: { xs: 0, md: '280px' },
          width: { xs: '100%', md: 'calc(100% - 280px)' }
        }}
      >
        {/* Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Content Area */}
        <Box
          component="main"
          sx={{
            flex: 1,
            p: { xs: 2, sm: 3, md: 4 },
            overflow: 'auto',
            background: theme.palette.background.default
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
