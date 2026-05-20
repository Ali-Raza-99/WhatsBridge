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
  Grid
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
  addContact,
  getContacts,
  updateContact,
  deleteContact
} from '../../firebase/firestoreService';

const MotionBox = motion(Box);

export const ContactsPage = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const form = useFormState({
    name: '',
    phone: '',
    email: '',
    tags: ''
  });

  useEffect(() => {
    fetchContacts();
  }, [user?.uid]);

  const fetchContacts = async () => {
    if (!user?.uid) return;
    setLoading(true);
    const result = await getContacts(user.uid);
    if (result.success) {
      setContacts(result.data || []);
    }
    setLoading(false);
  };

  const handleAddContact = async () => {
    if (!form.values.name || !form.values.phone) {
      showNotification('Name and phone are required', 'error');
      return;
    }

    const contactData = {
      name: form.values.name,
      phone: form.values.phone,
      email: form.values.email,
      tags: form.values.tags.split(',').map(tag => tag.trim())
    };

    if (editingId) {
      const result = await updateContact(user.uid, editingId, contactData);
      if (result.success) {
        showNotification('Contact updated successfully', 'success');
      }
    } else {
      const result = await addContact(user.uid, contactData);
      if (result.success) {
        showNotification('Contact added successfully', 'success');
      }
    }

    form.reset();
    setEditingId(null);
    setDialogOpen(false);
    fetchContacts();
  };

  const handleDeleteContact = async (id) => {
    const result = await deleteContact(user.uid, id);
    if (result.success) {
      showNotification('Contact deleted successfully', 'success');
      fetchContacts();
    }
  };

  const columns = [
    { id: 'name', label: 'Name' },
    { id: 'phone', label: 'Phone Number' },
    { id: 'email', label: 'Email' },
    {
      id: 'tags',
      label: 'Tags',
      render: (row) => row.tags?.join(', ') || '-'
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
              Contacts Management
            </Typography>
            <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
              Manage your messaging contacts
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
            ➕ Add Contact
          </Button>
        </Box>

        {/* Contacts Table */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatedCard title="All Contacts" subtitle={`${contacts.length} total contacts`}>
            <DataTable
              columns={columns}
              rows={contacts}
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
                        phone: row.phone,
                        email: row.email || '',
                        tags: row.tags?.join(', ') || ''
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
                    onClick={() => handleDeleteContact(row.id)}
                    sx={{ textTransform: 'none' }}
                  >
                    Delete
                  </Button>
                </Box>
              )}
            />
          </AnimatedCard>
        </MotionBox>

        {/* Add/Edit Dialog */}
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
            {editingId ? 'Edit Contact' : 'Add New Contact'}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <FormInput
              label="Name"
              name="name"
              value={form.values.name}
              onChange={form.handleChange}
            />
            <FormInput
              label="Phone Number"
              name="phone"
              value={form.values.phone}
              onChange={form.handleChange}
              placeholder="+1 234 567 8900"
            />
            <FormInput
              label="Email"
              name="email"
              type="email"
              value={form.values.email}
              onChange={form.handleChange}
            />
            <FormInput
              label="Tags (comma separated)"
              name="tags"
              value={form.values.tags}
              onChange={form.handleChange}
            />
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button
              onClick={handleAddContact}
              variant="contained"
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`
              }}
            >
              {editingId ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </MotionBox>
    </MainLayout>
  );
};

export default ContactsPage;
