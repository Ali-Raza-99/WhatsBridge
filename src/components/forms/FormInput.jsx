import React from 'react';
import {
  Box,
  TextField,
  FormHelperText,
  useTheme
} from '@mui/material';

export const FormInput = ({
  label,
  error = false,
  helperText,
  fullWidth = true,
  ...props
}) => {
  const theme = useTheme();

  return (
    <Box sx={{ mb: 2 }}>
      <TextField
        label={label}
        error={error}
        fullWidth={fullWidth}
        variant="outlined"
        {...props}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '0.5rem',
            transition: 'all 0.3s ease',
            backgroundColor: theme.palette.mode === 'dark'
              ? 'rgba(30, 41, 59, 0.5)'
              : 'rgba(248, 250, 252, 0.5)',
            '&:hover': {
              boxShadow: `0 4px 12px ${theme.palette.mode === 'dark'
                ? 'rgba(108, 99, 255, 0.15)'
                : 'rgba(108, 99, 255, 0.1)'}`
            },
            '&.Mui-focused': {
              boxShadow: `0 4px 20px ${theme.palette.mode === 'dark'
                ? 'rgba(108, 99, 255, 0.25)'
                : 'rgba(108, 99, 255, 0.15)'}`
            }
          }
        }}
      />
      {helperText && (
        <FormHelperText error={error}>{helperText}</FormHelperText>
      )}
    </Box>
  );
};

export default FormInput;
