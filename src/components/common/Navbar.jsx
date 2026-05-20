import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  InputBase,
  useTheme,
  useMediaQuery,
  Badge,
  Tooltip
} from '@mui/material';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTheme as useAppTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { signOutUser } from '../../firebase/authService';

const MotionBox = motion(Box);

export const Navbar = ({ onMenuClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, userProfile } = useAuth();
  const { mode, toggleTheme } = useAppTheme();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleNotificationOpen = (event) => setNotificationAnchor(event.currentTarget);
  const handleNotificationClose = () => setNotificationAnchor(null);

  const handleLogout = async () => {
    await signOutUser();
    navigate('/auth/login');
    handleMenuClose();
  };

  return (
    <MotionBox
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <AppBar
        position="sticky"
        sx={{
          background: theme.palette.mode === 'dark'
            ? 'rgba(15, 23, 42, 0.95)'
            : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
          ml: { xs: 0, md: '280px' }
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              onClick={onMenuClick}
              sx={{ mr: 2 }}
            >
              {/* Menu Icon */}
            </IconButton>
          )}

          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              background: theme.palette.mode === 'dark'
                ? 'rgba(30, 41, 59, 0.8)'
                : 'rgba(248, 250, 252, 0.8)',
              borderRadius: '0.5rem',
              px: 2,
              py: 0.75,
              flex: 1,
              maxWidth: 400,
              mr: 3
            }}
          >
            <InputBase
              placeholder="Search..."
              sx={{
                width: '100%',
                '& input': {
                  fontSize: '0.9rem',
                  fontWeight: 500
                }
              }}
            />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Right Side Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Theme Toggle */}
            <Tooltip title={mode === 'light' ? 'Dark mode' : 'Light mode'}>
              <IconButton
                onClick={toggleTheme}
                sx={{
                  color: theme.palette.text.primary,
                  borderRadius: '0.5rem',
                  '&:hover': {
                    background: theme.palette.mode === 'dark'
                      ? 'rgba(30, 41, 59, 0.8)'
                      : 'rgba(248, 250, 252, 0.8)'
                  }
                }}
              >
                {mode === 'light' ? '🌙' : '☀️'}
              </IconButton>
            </Tooltip>

            {/* Notifications */}
            <Tooltip title="Notifications">
              <IconButton
                onClick={handleNotificationOpen}
                sx={{
                  color: theme.palette.text.primary,
                  borderRadius: '0.5rem',
                  '&:hover': {
                    background: theme.palette.mode === 'dark'
                      ? 'rgba(30, 41, 59, 0.8)'
                      : 'rgba(248, 250, 252, 0.8)'
                  }
                }}
              >
                <Badge badgeContent={3} color="error">
                  🔔
                </Badge>
              </IconButton>
            </Tooltip>

            {/* User Avatar Menu */}
            <Tooltip title="Account">
              <IconButton onClick={handleMenuOpen} sx={{ ml: 1 }}>
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  {userProfile?.displayName?.charAt(0)?.toUpperCase() || 'U'}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* User Menu */}
      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            borderRadius: '0.75rem',
            border: `1px solid ${theme.palette.divider}`,
            mt: 1.5
          }
        }}
      >
        <MenuItem
          onClick={() => {
            navigate('/settings');
            handleMenuClose();
          }}
        >
          Settings
        </MenuItem>
        <MenuItem
          onClick={() => {
            navigate('/settings');
            handleMenuClose();
          }}
        >
          Profile
        </MenuItem>
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>

      {/* Notification Menu */}
      <Menu
        anchorEl={notificationAnchor}
        open={!!notificationAnchor}
        onClose={handleNotificationClose}
        PaperProps={{
          sx: {
            borderRadius: '0.75rem',
            border: `1px solid ${theme.palette.divider}`,
            mt: 1.5,
            minWidth: 300
          }
        }}
      >
        <MenuItem>Campaign sent successfully</MenuItem>
        <MenuItem>New contact imported</MenuItem>
        <MenuItem>System update available</MenuItem>
      </Menu>
    </MotionBox>
  );
};

export default Navbar;
