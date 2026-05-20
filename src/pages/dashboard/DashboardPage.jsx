import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Typography,
  useTheme,
  Button
} from '@mui/material';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { StatCard } from '../../components/common/StatCard';
import { AnimatedCard } from '../../components/common/AnimatedCard';
import { SkeletonLoader } from '../../components/common/SkeletonLoader';
import { LineChartComponent, BarChartComponent } from '../../components/charts/Charts';
import { useAuth } from '../../context/AuthContext';

const MotionBox = motion(Box);

export const DashboardPage = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Sample analytics data
  const messageStats = [
    { name: 'Mon', sent: 400, delivered: 350 },
    { name: 'Tue', sent: 500, delivered: 420 },
    { name: 'Wed', sent: 600, delivered: 500 },
    { name: 'Thu', sent: 700, delivered: 600 },
    { name: 'Fri', sent: 800, delivered: 700 },
    { name: 'Sat', sent: 550, delivered: 450 },
    { name: 'Sun', sent: 450, delivered: 380 }
  ];

  const campaignData = [
    { name: 'Successful', value: 65 },
    { name: 'Failed', value: 10 },
    { name: 'Pending', value: 25 }
  ];

  const statsCards = [
    {
      title: 'Total Messages',
      value: '12,450',
      subtitle: 'This month',
      trend: '+12.5%',
      icon: () => <Box sx={{ fontSize: 24 }}>💬</Box>
    },
    {
      title: 'Delivery Rate',
      value: '94.8%',
      subtitle: 'All campaigns',
      trend: '+2.1%',
      icon: () => <Box sx={{ fontSize: 24 }}>✅</Box>
    },
    {
      title: 'Active Contacts',
      value: '2,843',
      subtitle: 'In database',
      trend: '+8.3%',
      icon: () => <Box sx={{ fontSize: 24 }}>👥</Box>
    },
    {
      title: 'Active Campaigns',
      value: '12',
      subtitle: 'Running now',
      trend: '-1.2%',
      trendDirection: 'down',
      icon: () => <Box sx={{ fontSize: 24 }}>📢</Box>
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
            Welcome back, {user?.displayName || 'User'}! 👋
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Here's your messaging dashboard
          </Typography>
        </Box>

        {/* Statistics Cards */}
        {loading ? (
          <SkeletonLoader count={4} variant="card" />
        ) : (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {statsCards.map((card, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <MotionBox
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <StatCard {...card} />
                </MotionBox>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Charts Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Message Analytics */}
          <Grid item xs={12} md={8}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AnimatedCard
                title="Message Analytics"
                subtitle="Messages sent vs delivered (Weekly)"
              >
                <LineChartComponent data={messageStats} dataKey="sent" />
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} md={4}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedCard
                title="Recent Activity"
                subtitle="Last 5 activities"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    { icon: '📤', title: 'Campaign sent', time: '2 hours ago' },
                    { icon: '👤', title: 'Contact added', time: '5 hours ago' },
                    { icon: '✅', title: 'Message delivered', time: '8 hours ago' },
                    { icon: '📊', title: 'Report generated', time: '1 day ago' },
                    { icon: '⚙️', title: 'Settings updated', time: '2 days ago' }
                  ].map((activity, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        pb: idx < 4 ? 2 : 0,
                        borderBottom: idx < 4 ? `1px solid ${theme.palette.divider}` : 'none'
                      }}
                    >
                      <Box sx={{ fontSize: 24 }}>{activity.icon}</Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {activity.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: theme.palette.text.secondary }}
                        >
                          {activity.time}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>
        </Grid>

        {/* Bottom Section */}
        <Grid container spacing={3}>
          {/* Campaign Performance */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedCard
                title="Campaign Performance"
                subtitle="Success rate overview"
              >
                <BarChartComponent data={messageStats} dataKey="delivered" />
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatedCard
                title="Quick Actions"
                subtitle="Start something new"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem',
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
                    }}
                  >
                    🚀 Create Campaign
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
                    👥 Import Contacts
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
                    📊 View Reports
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
                    ⚙️ Settings
                  </Button>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>
        </Grid>
      </MotionBox>
    </MainLayout>
  );
};

export default DashboardPage;
