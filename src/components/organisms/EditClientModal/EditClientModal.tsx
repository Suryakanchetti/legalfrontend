import { useState, FormEvent, useEffect } from 'react';
import { Modal } from '@/components/molecules';
import { Button, Input } from '@/components/atoms';
import { useClients } from '@/contexts';
import type { Client } from '@/types/common';
import type { UpdateClientRequest } from '@/services/clientService';
import styles from './EditClientModal.module.scss';

export interface EditClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: Client | null;
}

const EditClientModal = ({ isOpen, onClose, client }: EditClientModalProps) => {
  const { updateClient } = useClients();
  const [isUpdating, setIsUpdating] = useState(false);
  const [formData, setFormData] = useState<UpdateClientRequest>({
    reference: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (client) {
      setFormData({
        reference: client.reference || '',
        name: client.name || '',
        email: client.email || '',
        phone: client.phone || '',
        notes: client.notes || '',
      });
      setFormErrors({});
    }
  }, [client]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name?.trim()) {
      errors.name = 'Name is required';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!client || !validateForm()) return;

    try {
      setIsUpdating(true);
      await updateClient(client.id, formData);
      handleClose();
    } catch (error) {
      // Error is handled by context
    } finally {
      setIsUpdating(false);
    }
  };

  const handleClose = () => {
    setFormData({ name: '', email: '', phone: '', address: '' });
    setFormErrors({});
    onClose();
  };

  if (!client) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Edit Client" size="md">
      <form onSubmit={handleSubmit} className={styles.form}>
        <Input
          label="Reference"
          value={formData.reference || ''}
          onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
          fullWidth
        />
        <Input
          label="Client Name *"
          value={formData.name || ''}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={formErrors.name}
          fullWidth
          required
          autoFocus
        />
        <Input
          label="Email"
          type="email"
          value={formData.email || ''}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={formErrors.email}
          fullWidth
        />
        <Input
          label="Phone"
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          fullWidth
        />
        <Input
          label="Notes"
          value={formData.notes || ''}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          fullWidth
        />
        <div className={styles.actions}>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isUpdating}>
            Update Client
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditClientModal;

