import type { FormEvent } from 'react';
import { useState } from 'react';
import { Modal } from '@/components/molecules';
import { Button, Input } from '@/components/atoms';
import { useClients } from '@/contexts';
import type { CreateClientRequest } from '@/services/clientService';
import styles from './CreateClientModal.module.scss';

export interface CreateClientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateClientModal = ({ isOpen, onClose }: CreateClientModalProps) => {
  const { createClient } = useClients();
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<CreateClientRequest>({
    reference: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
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
    if (!validateForm()) return;

    try {
      setIsCreating(true);
      await createClient(formData);
      handleClose();
    } catch (error) {
      // Error is handled by context
    } finally {
      setIsCreating(false);
    }
  };

  const handleClose = () => {
    setFormData({ reference: '', name: '', email: '', phone: '', notes: '' });
    setFormErrors({});
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Client" size="md">
      <form onSubmit={handleSubmit} className={styles.form}>
        <Input
          label="Reference *"
          value={formData.reference}
          onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
          fullWidth
          required
        />
        <Input
          label="Client Name *"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={formErrors.name}
          fullWidth
          required
          autoFocus
        />
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={formErrors.email}
          fullWidth
        />
        <Input
          label="Phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          fullWidth
        />
        <Input
          label="Address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          fullWidth
        />
        <div className={styles.actions}>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isCreating}>
            Create Client
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateClientModal;

