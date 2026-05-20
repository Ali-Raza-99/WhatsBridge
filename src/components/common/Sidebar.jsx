import React, { useState } from 'react';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

const MotionBox = motion(Box);

export const Sidebar = ({ items, open = true, onClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) {
      onClose?.();
    }
  };

  const sidebarContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: theme.palette.mode === 'dark'
          ? 'rgba(15, 23, 42, 0.95)'
          : 'rgba(248, 250, 252, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRight: `1px solid ${theme.palette.divider}`
      }}
    >
      {/* Logo Section */}
      <Box sx={{ p: 2.5, borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Box
          sx={{
            fontSize: 28,
            fontWeight: 700,
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          📱 Platform
        </Box>
      </Box>

      {/* Navigation Items */}
      <List sx={{ flex: 1, px: 1.5, py: 2 }}>
        {items.map((item, index) => {
          const isActive = location.pathname.includes(item.path);

          return (
            <MotionBox
              key={index}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <ListItem
                button
                onClick={() => handleNavigate(item.path)}
                sx={{
                  borderRadius: '0.75rem',
                  mb: 1,
                  background: isActive
                    ? `linear-gradient(135deg, ${theme.palette.primary.main}22, ${theme.palette.secondary.main}22)`
                    : 'transparent',
                  borderLeft: isActive ? `3px solid ${theme.palette.primary.main}` : 'none',
                  pl: isActive ? '14px' : '16px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}15, ${theme.palette.secondary.main}15)`
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                    minWidth: 40
                  }}
                >
                  <item.icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.95rem',
                      color: isActive ? theme.palette.primary.main : theme.palette.text.primary
                    }
                  }}
                />
              </ListItem>
            </MotionBox>
          );
        })}
      </List>

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: `1px solid ${theme.palette.divider}`,
          textAlign: 'center'
        }}
      >
        <Box sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>
          © 2024 Bulk Messaging Platform
        </Box>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: { width: 280 }
        }}
      >
        {sidebarContent}
      </Drawer>
    );
  }

  return (
    <MotionBox
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      sx={{
        width: 280,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000
      }}
    >
      {sidebarContent}
    </MotionBox>
  );
};

export default Sidebar;
