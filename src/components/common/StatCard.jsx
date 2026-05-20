import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Skeleton,
  useTheme
} from '@mui/material';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

export const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  loading = false,
  trend,
  trendDirection = 'up'
}) => {
  const theme = useTheme();

  if (loading) {
    return (
      <Card sx={{ borderRadius: '1rem', p: 2 }}>
        <CardContent>
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="100%" sx={{ my: 1 }} />
          <Skeleton variant="text" width="40%" />
        </CardContent>
      </Card>
    );
  }

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -8 }}
      transition={{ duration: 0.3 }}
      sx={{
        borderRadius: '1rem',
        border: `1px solid ${theme.palette.divider}`,
        background: theme.palette.mode === 'dark'
          ? 'rgba(30, 41, 59, 0.8)'
          : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(10px)',
        height: '100%'
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1}>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.text.secondary,
                fontWeight: 500,
                mb: 1
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1
              }}
            >
              {value}
            </Typography>
            {(trend || subtitle) && (
              <Typography
                variant="caption"
                sx={{
                  color: trendDirection === 'up' ? '#10B981' : '#EF4444'
                }}
              >
                {trend && (
                  <>
                    {trendDirection === 'up' ? '▲' : '▼'} {trend}
                  </>
                )}
                {subtitle && ` ${subtitle}`}
              </Typography>
            )}
          </Box>
          {Icon && (
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: '0.75rem',
                background: `linear-gradient(135deg, ${theme.palette.primary.main}22, ${theme.palette.secondary.main}22)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                ml: 2
              }}
            >
              <Icon sx={{ color: theme.palette.primary.main, fontSize: 28 }} />
            </Box>
          )}
        </Box>
      </CardContent>
    </MotionCard>
  );
};

export default StatCard;
