import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  Typography,
  TextField,
  MenuItem
} from '@mui/material';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts/MainLayout';
import { AnimatedCard } from '../../components/common/AnimatedCard';
import { DataTable } from '../../components/tables/DataTable';
import { FormInput } from '../../components/forms/FormInput';
import { useFormState } from '../../hooks/useFormState';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import {
  createCampaign,
  getCampaigns,
  updateCampaign,
  deleteCampaign
} from '../../firebase/firestoreService';

const MotionBox = motion(Box);

export const CampaignsPage = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const form = useFormState({
    name: '',
    message: '',
    status: 'draft',
    scheduledDate: '',
    recipientCount: ''
  });

  useEffect(() => {
    fetchCampaigns();
  }, [user?.uid]);

  const fetchCampaigns = async () => {
    if (!user?.uid) return;
    setLoading(true);
    const result = await getCampaigns(user.uid);
    if (result.success) {
      setCampaigns(result.data || []);
    }
    setLoading(false);
  };

  const handleSaveCampaign = async () => {
    if (!form.values.name || !form.values.message) {
      showNotification('Campaign name and message are required', 'error');
      return;
    }

    const campaignData = {
      name: form.values.name,
      message: form.values.message,
      status: form.values.status,
      scheduledDate: form.values.scheduledDate,
      recipientCount: parseInt(form.values.recipientCount) || 0
    };

    if (editingId) {
      const result = await updateCampaign(user.uid, editingId, campaignData);
      if (result.success) {
        showNotification('Campaign updated successfully', 'success');
      }
    } else {
      const result = await createCampaign(user.uid, campaignData);
      if (result.success) {
        showNotification('Campaign created successfully', 'success');
      }
    }

    form.reset();
    setEditingId(null);
    setDialogOpen(false);
    fetchCampaigns();
  };

  const handleDeleteCampaign = async (id) => {
    const result = await deleteCampaign(user.uid, id);
    if (result.success) {
      showNotification('Campaign deleted successfully', 'success');
      fetchCampaigns();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent':
        return '#10B981';
      case 'scheduled':
        return '#F59E0B';
      case 'draft':
        return '#6B7280';
      case 'failed':
        return '#EF4444';
      default:
        return '#6C63FF';
    }
  };

  const columns = [
    { id: 'name', label: 'Campaign Name' },
    {
      id: 'status',
      label: 'Status',
      render: (row) => (
        <Box
          sx={{
            display: 'inline-block',
            px: 2,
            py: 0.5,
            borderRadius: '0.5rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            background: `${getStatusColor(row.status)}20`,
            color: getStatusColor(row.status),
            textTransform: 'capitalize'
          }}
        >
          {row.status}
        </Box>
      )
    },
    { id: 'recipientCount', label: 'Recipients' },
    {
      id: 'message',
      label: 'Message Preview',
      render: (row) => row.message?.substring(0, 50) + '...'
    }
  ];

  return (
    <MainLayout>
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Campaigns
            </Typography>
            <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
              Manage and schedule your messaging campaigns
            </Typography>
          </Box>
          <Button
            variant="contained"
            onClick={() => {
              setEditingId(null);
              form.reset();
              setDialogOpen(true);
            }}
            sx={{
              borderRadius: '0.75rem',
              fontWeight: 600,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
            }}
          >
            🚀 New Campaign
          </Button>
        </Box>

        {/* Campaigns Table */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatedCard title="All Campaigns" subtitle={`${campaigns.length} total campaigns`}>
            <DataTable
              columns={columns}
              rows={campaigns}
              loading={loading}
              selectable
              actions={(row) => (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      setEditingId(row.id);
                      form.setValues({
                        name: row.name,
                        message: row.message,
                        status: row.status,
                        scheduledDate: row.scheduledDate || '',
                        recipientCount: row.recipientCount?.toString() || ''
                      });
                      setDialogOpen(true);
                    }}
                    sx={{ textTransform: 'none' }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => handleDeleteCampaign(row.id)}
                    sx={{ textTransform: 'none' }}
                  >
                    Delete
                  </Button>
                </Box>
              )}
            />
          </AnimatedCard>
        </MotionBox>

        {/* Create/Edit Campaign Dialog */}
        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: '1rem',
              border: `1px solid ${theme.palette.divider}`
            }
          }}
        >
          <DialogTitle sx={{ fontWeight: 600 }}>
            {editingId ? 'Edit Campaign' : 'Create New Campaign'}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <FormInput
              label="Campaign Name"
              name="name"
              value={form.values.name}
              onChange={form.handleChange}
            />
            <FormInput
              label="Message"
              name="message"
              multiline
              rows={4}
              value={form.values.message}
              onChange={form.handleChange}
            />
            <TextField
              select
              label="Status"
              name="status"
              fullWidth
              value={form.values.status}
              onChange={form.handleChange}
              sx={{ mb: 2 }}
            >
              <MenuItem value="draft">Draft</MenuItem>
              <MenuItem value="scheduled">Scheduled</MenuItem>
              <MenuItem value="sent">Sent</MenuItem>
            </TextField>
            <FormInput
              label="Scheduled Date (Optional)"
              name="scheduledDate"
              type="datetime-local"
              value={form.values.scheduledDate}
              onChange={form.handleChange}
            />
            <FormInput
              label="Number of Recipients"
              name="recipientCount"
              type="number"
              value={form.values.recipientCount}
              onChange={form.handleChange}
            />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleSaveCampaign}
              variant="contained"
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
              }}
            >
              {editingId ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      </MotionBox>
    </MainLayout>
  );
};

export default CampaignsPage;
