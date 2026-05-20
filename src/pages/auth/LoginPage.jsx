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
import { signInUser } from '../../firebase/authService';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { FormInput } from '../../components/forms/FormInput';
import { useFormState } from '../../hooks/useFormState';

const MotionBox = motion(Box);

export const LoginPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);

  const form = useFormState({
    email: '',
    password: ''
  });

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.values.email || !form.values.password) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    setLoading(true);

    try {
      const result = await signInUser(form.values.email, form.values.password);

      if (result.success) {
        showNotification('Login successful!', 'success');
        navigate('/dashboard');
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
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mt: 1 }}>
                Bulk Messaging Platform
              </Typography>
            </Box>

            {/* Form Title */}
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, textAlign: 'center' }}>
              Welcome Back
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary, mb: 3, textAlign: 'center' }}
            >
              Sign in to your account to continue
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

              <FormInput
                label="Password"
                type="password"
                name="password"
                value={form.values.password}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />

              {/* Forgot Password Link */}
              <Box sx={{ textAlign: 'right', mb: 3 }}>
                <Link
                  component={RouterLink}
                  to="/auth/forgot-password"
                  sx={{
                    color: theme.palette.primary.main,
                    textDecoration: 'none',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    '&:hover': {
                      textDecoration: 'underline'
                    }
                  }}
                >
                  Forgot password?
                </Link>
              </Box>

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
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 12px 30px ${theme.palette.primary.main}50`
                  },
                  mb: 2
                }}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Sign In'}
              </Button>

              {/* Sign Up Link */}
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Don't have an account?{' '}
                  <Link
                    component={RouterLink}
                    to="/auth/register"
                    sx={{
                      color: theme.palette.primary.main,
                      textDecoration: 'none',
                      fontWeight: 600,
                      '&:hover': {
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    Sign up
                  </Link>
                </Typography>
              </Box>
            </form>
          </Box>
        </Container>
      </MotionBox>
    </Box>
  );
};

export default LoginPage;
