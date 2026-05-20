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
import { signUpUser } from '../../firebase/authService';
import { createUserProfile } from '../../firebase/firestoreService';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import { FormInput } from '../../components/forms/FormInput';
import { useFormState } from '../../hooks/useFormState';

const MotionBox = motion(Box);

export const RegisterPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);

  const form = useFormState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { displayName, email, password, confirmPassword } = form.values;

    // Validation
    if (!displayName || !email || !password || !confirmPassword) {
      showNotification('Please fill in all fields', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showNotification('Passwords do not match', 'error');
      return;
    }

    if (password.length < 6) {
      showNotification('Password must be at least 6 characters', 'error');
      return;
    }

    setLoading(true);

    try {
      const result = await signUpUser(email, password);

      if (result.success) {
        // Create user profile in Firestore
        await createUserProfile(result.user.uid, {
          email,
          displayName,
          photoURL: null,
          theme: 'light',
          notifications: true
        });

        showNotification('Registration successful! Welcome to our platform', 'success');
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
              Create Account
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.secondary, mb: 3, textAlign: 'center' }}
            >
              Create an account and start sending bulk messages
            </Typography>

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <FormInput
                label="Full Name"
                name="displayName"
                value={form.values.displayName}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />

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

              <FormInput
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                value={form.values.confirmPassword}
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
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 12px 30px ${theme.palette.primary.main}50`
                  },
                  mb: 2
                }}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Create Account'}
              </Button>

              {/* Sign In Link */}
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Already have an account?{' '}
                  <Link
                    component={RouterLink}
                    to="/auth/login"
                    sx={{
                      color: theme.palette.primary.main,
                      textDecoration: 'none',
                      fontWeight: 600,
                      '&:hover': {
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    Sign in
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

export default RegisterPage;
