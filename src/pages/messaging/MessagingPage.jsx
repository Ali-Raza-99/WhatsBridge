import React, { useState } from 'react';
import {
  Box,
  Button,
  Grid,
  useTheme,
  Typography,
  Card,
  CardContent,
  LinearProgress
} from '@mui/material';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { AnimatedCard } from '../../components/common/AnimatedCard';
import { StatCard } from '../../components/common/StatCard';
import { FormInput } from '../../components/forms/FormInput';
import { useFormState } from '../../hooks/useFormState';
import { useNotification } from '../../context/NotificationContext';

const MotionBox = motion(Box);

export const MessagingPage = () => {
  const theme = useTheme();
  const { showNotification } = useNotification();
  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);

  const form = useFormState({
    recipientType: 'single',
    phone: '',
    message: '',
    mediaUrl: ''
  });

  const handleSendMessage = async () => {
    if (!form.values.phone || !form.values.message) {
      showNotification('Phone number and message are required', 'error');
      return;
    }

    setSending(true);
    
    // Simulate sending message
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(resolve => setTimeout(resolve, 200));
    }

    setSending(false);
    setProgress(0);
    showNotification('Message sent successfully!', 'success');
    form.reset();
  };

  const stats = [
    {
      title: 'Total Sent',
      value: '5,240',
      trend: '+12.5%',
      icon: () => <Box sx={{ fontSize: 24 }}>📤</Box>
    },
    {
      title: 'Delivered',
      value: '4,956',
      trend: '+8.2%',
      icon: () => <Box sx={{ fontSize: 24 }}>✅</Box>
    },
    {
      title: 'Failed',
      value: '284',
      trend: '-2.1%',
      trendDirection: 'down',
      icon: () => <Box sx={{ fontSize: 24 }}>❌</Box>
    },
    {
      title: 'Pending',
      value: '12',
      trend: 'Real-time',
      icon: () => <Box sx={{ fontSize: 24 }}>⏳</Box>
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
            Bulk Messaging
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Send single or bulk messages to your contacts
          </Typography>
        </Box>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <MotionBox
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <StatCard {...stat} />
              </MotionBox>
            </Grid>
          ))}
        </Grid>

        {/* Messaging Section */}
        <Grid container spacing={3}>
          {/* Send Message Form */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedCard
                title="Send Message"
                subtitle="Send single or bulk messages"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormInput
                    label="Phone Number"
                    placeholder="+1 234 567 8900"
                    value={form.values.phone}
                    onChange={form.handleChange}
                    name="phone"
                  />
                  <FormInput
                    label="Message"
                    multiline
                    rows={5}
                    value={form.values.message}
                    onChange={form.handleChange}
                    name="message"
                  />
                  <FormInput
                    label="Media URL (Optional)"
                    value={form.values.mediaUrl}
                    onChange={form.handleChange}
                    name="mediaUrl"
                  />

                  {sending && (
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption">Sending message...</Typography>
                        <Typography variant="caption">{progress}%</Typography>
                      </Box>
                      <LinearProgress variant="determinate" value={progress} />
                    </Box>
                  )}

                  <Button
                    variant="contained"
                    fullWidth
                    onClick={handleSendMessage}
                    disabled={sending}
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem',
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                    }}
                  >
                    {sending ? `${progress}% Sending...` : '🚀 Send Message'}
                  </Button>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Queue Status */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedCard
                title="Message Queue"
                subtitle="Currently processing messages"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    { id: 1, phone: '+1 234 567 8900', status: 'Sending', progress: 85 },
                    { id: 2, phone: '+1 234 567 8901', status: 'Queued', progress: 0 },
                    { id: 3, phone: '+1 234 567 8902', status: 'Queued', progress: 0 },
                    { id: 4, phone: '+1 234 567 8903', status: 'Failed', progress: 100 }
                  ].map((item) => (
                    <Card
                      key={item.id}
                      sx={{
                        background: theme.palette.mode === 'dark'
                          ? 'rgba(30, 41, 59, 0.5)'
                          : 'rgba(248, 250, 252, 0.5)',
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: '0.75rem'
                      }}
                    >
                      <CardContent sx={{ pb: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {item.phone}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              px: 1.5,
                              py: 0.5,
                              borderRadius: '0.5rem',
                              background: item.status === 'Sending'
                                ? `${theme.palette.warning.main}20`
                                : item.status === 'Failed'
                                ? `${theme.palette.error.main}20`
                                : `${theme.palette.primary.main}20`,
                              color: item.status === 'Sending'
                                ? theme.palette.warning.main
                                : item.status === 'Failed'
                                ? theme.palette.error.main
                                : theme.palette.primary.main,
                              fontWeight: 600
                            }}
                          >
                            {item.status}
                          </Typography>
                        </Box>
                        {item.progress > 0 && (
                          <>
                            <LinearProgress
                              variant="determinate"
                              value={item.progress}
                              sx={{ mb: 1 }}
                            />
                            <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                              {item.progress}% complete
                            </Typography>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>
        </Grid>
      </MotionBox>
    </MainLayout>
  );
};

export default MessagingPage;
