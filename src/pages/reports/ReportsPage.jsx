import React, { useState } from 'react';
import {
  Box,
  Grid,
  useTheme,
  Typography,
  Button,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup
} from '@mui/material';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { AnimatedCard } from '../../components/common/AnimatedCard';
import { StatCard } from '../../components/common/StatCard';
import { LineChartComponent, BarChartComponent, PieChartComponent } from '../../components/charts/Charts';

const MotionBox = motion(Box);

export const ReportsPage = () => {
  const theme = useTheme();
  const [period, setPeriod] = useState('week');

  const dailyData = [
    { name: 'Mon', sent: 400, delivered: 350, failed: 50 },
    { name: 'Tue', sent: 500, delivered: 420, failed: 80 },
    { name: 'Wed', sent: 600, delivered: 500, failed: 100 },
    { name: 'Thu', sent: 700, delivered: 600, failed: 100 },
    { name: 'Fri', sent: 800, delivered: 700, failed: 100 },
    { name: 'Sat', sent: 550, delivered: 450, failed: 100 },
    { name: 'Sun', sent: 450, delivered: 380, failed: 70 }
  ];

  const campaignStats = [
    { name: 'Successful', value: 65, fill: '#10B981' },
    { name: 'Failed', value: 10, fill: '#EF4444' },
    { name: 'Pending', value: 25, fill: '#F59E0B' }
  ];

  const stats = [
    {
      title: 'Total Messages',
      value: '45,240',
      trend: '+24.5%',
      icon: () => <Box sx={{ fontSize: 24 }}>💬</Box>
    },
    {
      title: 'Delivery Rate',
      value: '96.2%',
      trend: '+3.2%',
      icon: () => <Box sx={{ fontSize: 24 }}>✅</Box>
    },
    {
      title: 'Failed Messages',
      value: '1,720',
      trend: '-5.4%',
      trendDirection: 'down',
      icon: () => <Box sx={{ fontSize: 24 }}>❌</Box>
    },
    {
      title: 'Campaigns',
      value: '156',
      trend: '+18.7%',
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
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Reports & Analytics
            </Typography>
            <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
              Comprehensive analytics and reporting dashboard
            </Typography>
          </Box>
          <ToggleButtonGroup
            value={period}
            exclusive
            onChange={(e, newPeriod) => setPeriod(newPeriod)}
            sx={{
              background: theme.palette.mode === 'dark'
                ? 'rgba(30, 41, 59, 0.8)'
                : 'rgba(248, 250, 252, 0.8)',
              borderRadius: '0.75rem',
              border: `1px solid ${theme.palette.divider}`
            }}
          >
            <ToggleButton value="day" sx={{ textTransform: 'none' }}>
              Daily
            </ToggleButton>
            <ToggleButton value="week" sx={{ textTransform: 'none' }}>
              Weekly
            </ToggleButton>
            <ToggleButton value="month" sx={{ textTransform: 'none' }}>
              Monthly
            </ToggleButton>
          </ToggleButtonGroup>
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

        {/* Charts */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Message Trends */}
          <Grid item xs={12} lg={8}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedCard
                title="Message Trends"
                subtitle="Sent vs Delivered messages"
              >
                <LineChartComponent data={dailyData} dataKey="sent" />
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Campaign Success Rate */}
          <Grid item xs={12} lg={4}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatedCard
                title="Campaign Success Rate"
                subtitle="Overall performance"
              >
                <PieChartComponent data={campaignStats} dataKey="value" nameKey="name" />
              </AnimatedCard>
            </MotionBox>
          </Grid>
        </Grid>

        {/* Detailed Analytics */}
        <Grid container spacing={3}>
          {/* Daily Performance */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <AnimatedCard
                title="Daily Performance"
                subtitle="Last 7 days"
              >
                <BarChartComponent data={dailyData} dataKey="delivered" />
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Top Campaigns */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <AnimatedCard
                title="Top Campaigns"
                subtitle="Best performing campaigns"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    { name: 'Summer Sale 2024', messages: 5240, rate: '98.5%' },
                    { name: 'Product Launch', messages: 4320, rate: '96.2%' },
                    { name: 'Customer Feedback', messages: 3890, rate: '94.1%' },
                    { name: 'Newsletter Jan', messages: 3450, rate: '91.8%' },
                    { name: 'Holiday Promo', messages: 2890, rate: '89.3%' }
                  ].map((campaign, idx) => (
                    <Card
                      key={idx}
                      sx={{
                        background: theme.palette.mode === 'dark'
                          ? 'rgba(30, 41, 59, 0.5)'
                          : 'rgba(248, 250, 252, 0.5)',
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: '0.75rem'
                      }}
                    >
                      <CardContent sx={{ py: 1.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {campaign.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                              {campaign.messages.toLocaleString()} messages
                            </Typography>
                          </Box>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700,
                              color: theme.palette.success.main
                            }}
                          >
                            {campaign.rate}
                          </Typography>
                        </Box>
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

export default ReportsPage;
