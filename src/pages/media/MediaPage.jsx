import React, { useState } from 'react';
import {
  Box,
  Button,
  Grid,
  useTheme,
  Typography,
  LinearProgress,
  Card,
  CardContent
} from '@mui/material';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { AnimatedCard } from '../../components/common/AnimatedCard';
import { ImageUpload } from '../../components/forms/ImageUpload';
import { uploadImage } from '../../services/cloudinaryService';
import { useNotification } from '../../context/NotificationContext';

const MotionBox = motion(Box);

export const MediaPage = () => {
  const theme = useTheme();
  const { showNotification } = useNotification();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState(null);
  const [media, setMedia] = useState([
    { id: 1, name: 'campaign-banner.jpg', size: '2.4 MB', url: 'https://via.placeholder.com/400x300' },
    { id: 2, name: 'product-image.png', size: '1.8 MB', url: 'https://via.placeholder.com/400x300' },
    { id: 3, name: 'promotional.jpg', size: '3.2 MB', url: 'https://via.placeholder.com/400x300' }
  ]);

  const handleImageUpload = async (file) => {
    setUploading(true);

    try {
      const result = await uploadImage(file, (percent) => {
        setProgress(percent);
      });

      if (result.success) {
        setPreview(result.url);
        setMedia([
          ...media,
          {
            id: media.length + 1,
            name: file.name,
            size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
            url: result.url
          }
        ]);
        showNotification('Image uploaded successfully!', 'success');
      } else {
        showNotification(result.error || 'Upload failed', 'error');
      }
    } catch (error) {
      showNotification(error.message, 'error');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleRemoveMedia = (id) => {
    setMedia(media.filter(m => m.id !== id));
    setPreview(null);
    showNotification('Media deleted', 'info');
  };

  return (
    <MainLayout>
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Media Library
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Upload and manage media files for your campaigns
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Upload Section */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <AnimatedCard
                title="Upload Media"
                subtitle="Drag and drop or click to select"
              >
                <ImageUpload
                  onUpload={handleImageUpload}
                  loading={uploading}
                  progress={progress}
                  preview={preview}
                  onRemove={() => setPreview(null)}
                />
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Storage Stats */}
          <Grid item xs={12} md={6}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AnimatedCard
                title="Storage Usage"
                subtitle="Cloud storage information"
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        Used Space
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        2.5 GB / 10 GB
                      </Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={25} sx={{ height: 8, borderRadius: '4px' }} />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                    <Card
                      sx={{
                        background: theme.palette.mode === 'dark'
                          ? 'rgba(30, 41, 59, 0.5)'
                          : 'rgba(248, 250, 252, 0.5)',
                        border: `1px solid ${theme.palette.divider}`,
                        textAlign: 'center',
                        p: 2
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {media.length}
                      </Typography>
                      <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                        Media Files
                      </Typography>
                    </Card>

                    <Card
                      sx={{
                        background: theme.palette.mode === 'dark'
                          ? 'rgba(30, 41, 59, 0.5)'
                          : 'rgba(248, 250, 252, 0.5)',
                        border: `1px solid ${theme.palette.divider}`,
                        textAlign: 'center',
                        p: 2
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                        7.5 GB
                      </Typography>
                      <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                        Available Space
                      </Typography>
                    </Card>
                  </Box>

                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      borderRadius: '0.75rem'
                    }}
                  >
                    Upgrade Plan
                  </Button>
                </Box>
              </AnimatedCard>
            </MotionBox>
          </Grid>

          {/* Media Library */}
          <Grid item xs={12}>
            <MotionBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <AnimatedCard
                title="Media Library"
                subtitle={`${media.length} files uploaded`}
              >
                <Box sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: 2
                }}>
                  {media.map((item) => (
                    <Card
                      key={item.id}
                      sx={{
                        borderRadius: '0.75rem',
                        overflow: 'hidden',
                        border: `1px solid ${theme.palette.divider}`,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)'
                        }
                      }}
                    >
                      <Box
                        sx={{
                          width: '100%',
                          height: 150,
                          background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}20)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden'
                        }}
                      >
                        <Box
                          component="img"
                          src={item.url}
                          alt={item.name}
                          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </Box>
                      <CardContent>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            mb: 0.5,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: theme.palette.text.secondary, display: 'block', mb: 2 }}
                        >
                          {item.size}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            variant="outlined"
                            fullWidth
                            sx={{ textTransform: 'none' }}
                          >
                            Copy
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            fullWidth
                            onClick={() => handleRemoveMedia(item.id)}
                            sx={{ textTransform: 'none' }}
                          >
                            Delete
                          </Button>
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

export default MediaPage;
