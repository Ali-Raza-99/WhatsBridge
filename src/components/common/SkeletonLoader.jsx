import React from 'react';
import {
  Box,
  Skeleton,
  Card,
  CardContent
} from '@mui/material';

export const SkeletonLoader = ({ count = 3, variant = 'card' }) => {
  if (variant === 'text') {
    return (
      <Box>
        {Array.from({ length: count }).map((_, i) => (
          <Skeleton key={i} variant="text" sx={{ my: 1 }} />
        ))}
      </Box>
    );
  }

  if (variant === 'card') {
    return (
      <Box display="grid" gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))" gap={2}>
        {Array.from({ length: count }).map((_, i) => (
          <Card key={i} sx={{ borderRadius: '1rem' }}>
            <CardContent>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" sx={{ my: 1 }} />
              <Skeleton variant="text" width="40%" />
            </CardContent>
          </Card>
        ))}
      </Box>
    );
  }

  return null;
};

export default SkeletonLoader;
