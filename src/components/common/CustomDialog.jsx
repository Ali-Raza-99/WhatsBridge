import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  useTheme
} from '@mui/material';
import { motion } from 'framer-motion';

const MotionDialog = motion(Dialog);

export const CustomDialog = ({
  open,
  onClose,
  title,
  children,
  actions,
  maxWidth = 'sm'
}) => {
  const theme = useTheme();

  return (
    <MotionDialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '1rem',
          backdropFilter: 'blur(10px)',
          border: `1px solid ${theme.palette.divider}`
        }
      }}
    >
      {title && <DialogTitle sx={{ fontWeight: 600 }}>{title}</DialogTitle>}
      <DialogContent>{children}</DialogContent>
      {actions && <DialogActions>{actions}</DialogActions>}
    </MotionDialog>
  );
};

export default CustomDialog;
