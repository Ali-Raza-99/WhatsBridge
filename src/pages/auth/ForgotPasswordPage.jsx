import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Link,
  CircularProgress,
  useTheme
} from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { resetPassword } from '../../firebase/authService';
import { useNotification } from '../../context/NotificationContext';
import { FormInput } from '../../components/forms/FormInput';
import { useFormState } from '../../hooks/useFormState';

const MotionBox = motion(Box);

export const ForgotPasswordPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useFormState({
    email: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.values.email) {
      showNotification('Please enter your email', 'error');
      return;
    }

    setLoading(true);

    try {
      const result = await resetPassword(form.values.email);

      if (result.success) {
        setSubmitted(true);
        showNotification('Password reset email sent! Check your inbox.', 'success');
        setTimeout(() => navigate('/auth/login'), 3000);
      } else {
        showNotification(result.error, 'error');
      }
    } catch (error) {
      showNotification(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${theme.palette.primary.main}15, ${theme.palette.secondary.main}15)`,
        p: 2
      }}
    >
      <MotionBox
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Container maxWidth="sm">
          <Box
            sx={{
              background: theme.palette.background.paper,
              borderRadius: '1.5rem',
              p: 4,
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
              border: `1px solid ${theme.palette.divider}`
            }}
          >
            {/* Logo */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  fontSize: 48,
                  fontWeight: 700,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                📱
              </Box>
            </Box>

            {!submitted ? (
              <>
                {/* Form Title */}
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
                  Reset Password
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, mb: 3, textAlign: 'center' }}
                >
                  Enter your email address and we'll send you a password reset link
                </Typography>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                  <FormInput
                    label="Email Address"
                    type="email"
                    name="email"
                    value={form.values.email}
                    onChange={form.handleChange}
                    onBlur={form.handleBlur}
                  />

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      fontSize: '1rem',
                      borderRadius: '0.75rem',
                      boxShadow: `0 8px 20px ${theme.palette.primary.main}40`,
                      mb: 2
                    }}
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Send Reset Link'}
                  </Button>

                  {/* Back to Login */}
                  <Box sx={{ textAlign: 'center' }}>
                    <Link
                      component={RouterLink}
                      to="/auth/login"
                      sx={{
                        color: theme.palette.primary.main,
                        textDecoration: 'none',
                        fontWeight: 500,
                        '&:hover': {
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      Back to login
                    </Link>
                  </Box>
                </form>
              </>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Box sx={{ fontSize: 64, mb: 2 }}>✉️</Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Check Your Email
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, mb: 3 }}
                >
                  We've sent a password reset link to {form.values.email}
                </Typography>
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                  Redirecting to login page...
                </Typography>
              </Box>
            )}
          </Box>
        </Container>
      </MotionBox>
    </Box>
  );
};

export default ForgotPasswordPage;
