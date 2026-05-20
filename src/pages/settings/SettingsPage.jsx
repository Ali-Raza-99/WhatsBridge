import React, { useState } from 'react';
import {
  Box,
  Grid,
  useTheme,
  Typography,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Card,
  CardContent
} from '@mui/material';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { AnimatedCard } from '../../components/common/AnimatedCard';
import { FormInput } from '../../components/forms/FormInput';
import { useFormState } from '../../hooks/useFormState';
import { useAuth } from '../../context/AuthContext';
import { useTheme as useAppTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import { updateUserProfile } from '../../firebase/firestoreService';

const MotionBox = motion(Box);

export const SettingsPage = () => {
  const theme = useTheme();
  const { user, userProfile } = useAuth();
  const { mode, toggleTheme } = useAppTheme();
  const { showNotification } = useNotification();
  const [saving, setSaving] = useState(false);

  const form = useFormState({
    displayName: userProfile?.displayName || '',
    email: user?.email || '',
    notifications: true,
    emailNotifications: true,
    whatsappApiKey: '',
    whatsappApiUrl: ''
  });

  const handleSaveProfile = async () => {
    setSaving(true);

    const updates = {
      displayName: form.values.displayName,
      notifications: form.values.notifications
    };

    const result = await updateUserProfile(user.uid, updates);
    
    if (result.success) {
      showNotification('Settings saved successfully!', 'success');
    } else {
      showNotification(result.error || 'Failed to save settings', 'error');
    }

    setSaving(false);
  };

  const settingsSections = [
    {
      title: 'Profile Settings',
      description: 'Manage your account information',
      fields: [
        {
          label: 'Display Name',
          name: 'displayName',
          type: 'text'
        },
        {
          label: 'Email Address',
          name: 'email',
          type: 'email',
          disabled: true
        }
      ]
    },
    {
      title: 'Notifications',
      description: 'Control how you receive notifications',
      toggles: [
        { label: 'Push Notifications', name: 'notifications' },
        { label: 'Email Notifications', name: 'emailNotifications' }
      ]
    }
  ];

  return (
    <MainLayout>
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Settings
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Manage your account and preferences
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Profile Settings */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <AnimatedCard
                title="Profile Settings"
                subtitle="Update your account information"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormInput
                    label="Display Name"
                    name="displayName"
                    value={form.values.displayName}
                    onChange={form.handleChange}
                  />
                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.values.email}
                    onChange={form.handleChange}
                    disabled
                  />

                  <Button
                    variant="contained"
                    onClick={handleSaveProfile}
                    disabled={saving}
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem',
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      mt: 2
                    }}
                  >
                    {saving ? 'Saving...' : '💾 Save Changes'}
                  </Button>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Preferences */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AnimatedCard
                title="Preferences"
                subtitle="Customize your experience"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      Theme
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Typography variant="body2">
                        {mode === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}
                      </Typography>
                      <Button
                        variant="outlined"
                        onClick={toggleTheme}
                        sx={{
                          borderRadius: '0.5rem',
                          textTransform: 'none',
                          fontWeight: 500
                        }}
                      >
                        Switch to {mode === 'light' ? 'Dark' : 'Light'}
                      </Button>
                    </Box>
                  </Box>

                  <Divider />

                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 2 }}>
                      Notifications
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={form.values.notifications}
                            onChange={(e) => form.setFieldValue('notifications', e.target.checked)}
                          />
                        }
                        label="Push Notifications"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={form.values.emailNotifications}
                            onChange={(e) => form.setFieldValue('emailNotifications', e.target.checked)}
                          />
                        }
                        label="Email Notifications"
                      />
                    </Box>
                  </Box>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Messaging API Settings */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedCard
                title="Messaging API"
                subtitle="Configure your Messaging API credentials"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormInput
                    label="API Key"
                    name="whatsappApiKey"
                    type="password"
                    value={form.values.whatsappApiKey}
                    onChange={form.handleChange}
                  />
                  <FormInput
                    label="API URL"
                    name="whatsappApiUrl"
                    value={form.values.whatsappApiUrl}
                    onChange={form.handleChange}
                  />

                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem'
                    }}
                  >
                    🔗 Get API Credentials
                  </Button>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Security Settings */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedCard
                title="Security"
                subtitle="Keep your account secure"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem'
                    }}
                  >
                    🔐 Change Password
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem'
                    }}
                  >
                    🔑 Two-Factor Authentication
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem'
                    }}
                  >
                    🚪 Logout from all devices
                  </Button>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Billing */}
          <Grid item xs={12}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatedCard
                title="Billing & Subscription"
                subtitle="Manage your plan and billing"
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Card
                      sx={{
                        background: theme.palette.mode === 'dark'
                          ? 'rgba(30, 41, 59, 0.5)'
                          : 'rgba(248, 250, 252, 0.5)',
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: '0.75rem'
                      }}
                    >
                      <CardContent>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                          Current Plan
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                          Professional
                        </Typography>
                        <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                          $99/month
                        </Typography>
                        <Button
                          variant="outlined"
                          fullWidth
                          sx={{
                            py: 1,
                            fontWeight: 600,
                            borderRadius: '0.5rem',
                            mt: 2,
                            textTransform: 'none'
                          }}
                        >
                          Upgrade Plan
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Card
                      sx={{
                        background: theme.palette.mode === 'dark'
                          ? 'rgba(30, 41, 59, 0.5)'
                          : 'rgba(248, 250, 252, 0.5)',
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: '0.75rem'
                      }}
                    >
                      <CardContent>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                          Next Billing Date
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                          Feb 19, 2024
                        </Typography>
                        <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                          Auto-renewal enabled
                        </Typography>
                        <Button
                          variant="outlined"
                          fullWidth
                          sx={{
                            py: 1,
                            fontWeight: 600,
                            borderRadius: '0.5rem',
                            mt: 2,
                            textTransform: 'none'
                          }}
                        >
                          Manage Billing
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </AnimatedCard>
            </MotionBox>
          </Grid>
        </Grid>
      </MotionBox>
    </MainLayout>
  );
};

export default SettingsPage;
