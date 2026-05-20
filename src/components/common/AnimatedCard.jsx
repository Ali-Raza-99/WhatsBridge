import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme,
  Divider
} from '@mui/material';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

export const AnimatedCard = ({
  title,
  subtitle,
  children,
  action,
  loading = false,
  sx = {}
}) => {
  const theme = useTheme();

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -4 }}
      transition={{ duration: 0.3 }}
      sx={{
        borderRadius: '1rem',
        border: `1px solid ${theme.palette.divider}`,
        background: theme.palette.mode === 'dark'
          ? 'rgba(30, 41, 59, 0.8)'
          : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(10px)',
        overflow: 'hidden',
        ...sx
      }}
    >
      {(title || subtitle || action) && (
        <>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Box>
                {title && (
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {title}
                  </Typography>
                )}
                {subtitle && (
                  <Typography
                    variant="caption"
                    sx={{ color: theme.palette.text.secondary, mt: 0.5, display: 'block' }}
                  >
                    {subtitle}
                  </Typography>
                )}
              </Box>
              {action && <Box>{action}</Box>}
            </Box>
          </CardContent>
          <Divider />
        </>
      )}
      <CardContent>{children}</CardContent>
    </MotionCard>
  );
};

export default AnimatedCard;
