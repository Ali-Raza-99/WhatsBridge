import React from 'react';
import {
  Box,
  Typography,
  Button,
  useTheme
} from '@mui/material';

export const EmptyState = ({
  title = 'No data found',
  description = 'There is no data to display',
  icon: Icon,
  action
}) => {
  const theme = useTheme();

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      py={8}
    >
      {Icon && (
        <Box
          sx={{
            fontSize: 80,
            color: theme.palette.text.secondary,
            opacity: 0.5,
            mb: 2
          }}
        >
          <Icon sx={{ fontSize: 80 }} />
        </Box>
      )}
      <Typography
        variant="h5"
        sx={{ fontWeight: 600, mb: 1 }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: theme.palette.text.secondary, mb: 3 }}
      >
        {description}
      </Typography>
      {action && <Box>{action}</Box>}
    </Box>
  );
};

export default EmptyState;
