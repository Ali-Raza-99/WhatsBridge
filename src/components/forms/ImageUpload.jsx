import React, { useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  LinearProgress,
  useTheme
} from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';

const MotionPaper = motion(Paper);

export const ImageUpload = ({
  onUpload,
  loading = false,
  progress = 0,
  preview = null,
  onRemove
}) => {
  const theme = useTheme();

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      onUpload(file);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    disabled: loading
  });

  return (
    <Box>
      {!preview ? (
        <MotionPaper
          {...getRootProps()}
          whileHover={{ scale: 1.02 }}
          sx={{
            border: `2px dashed ${isDragActive
              ? theme.palette.primary.main
              : theme.palette.divider}`,
            borderRadius: '1rem',
            p: 4,
            textAlign: 'center',
            cursor: loading ? 'not-allowed' : 'pointer',
            background: theme.palette.mode === 'dark'
              ? 'rgba(30, 41, 59, 0.4)'
              : 'rgba(248, 250, 252, 0.4)',
            transition: 'all 0.3s ease',
            opacity: loading ? 0.6 : 1
          }}
        >
          <input {...getInputProps()} />
          <Box sx={{ mb: 2, fontSize: 40 }}>📁</Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {isDragActive ? 'Drop image here' : 'Drag & drop image'}
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            or click to select from computer
          </Typography>

          {loading && (
            <Box sx={{ mt: 3 }}>
              <LinearProgress variant="determinate" value={progress} />
              <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                {progress}% uploaded
              </Typography>
            </Box>
          )}
        </MotionPaper>
      ) : (
        <Box sx={{ position: 'relative' }}>
          <MotionPaper
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            sx={{
              borderRadius: '1rem',
              overflow: 'hidden',
              background: theme.palette.mode === 'dark'
                ? 'rgba(30, 41, 59, 0.4)'
                : 'rgba(248, 250, 252, 0.4)'
            }}
          >
            <Box
              component="img"
              src={preview}
              alt="preview"
              sx={{
                width: '100%',
                maxHeight: 400,
                objectFit: 'cover'
              }}
            />
          </MotionPaper>
          {onRemove && (
            <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
              <button
                onClick={onRemove}
                style={{
                  background: theme.palette.error.main,
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  fontWeight: 500
                }}
              >
                Remove
              </button>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default ImageUpload;
