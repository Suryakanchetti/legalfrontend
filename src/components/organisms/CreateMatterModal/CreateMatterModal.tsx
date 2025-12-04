import type { FormEvent } from 'react';
import { useState } from 'react';
import { Modal } from '@/components/molecules';
import { Button, Input } from '@/components/atoms';
import styles from './CreateMatterModal.module.scss';

export interface CreateMatterModalProps<TMatter> {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (matter: TMatter) => void;
}

export interface CreateMatterFormValues {
  reference: string;
  client_name: string;
  description: string;
  fee_earner_email: string;
  status: string;
}

const CreateMatterModal = <TMatter,>({
  isOpen,
  onClose,
  onCreate,
}: CreateMatterModalProps<TMatter>) => {
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<CreateMatterFormValues>({
    reference: '',
    client_name: '',
    description: '',
    fee_earner_email: '',
    status: 'open',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.reference.trim() || !formData.client_name.trim()) {
      return;
    }

    try {
      setIsCreating(true);
      const nowIso = new Date().toISOString();
      const newMatter: any = {
        id: `${Date.now()}`,
        client_id: '',
        fee_earner_id: '',
        client_name: formData.client_name,
        client_reference: formData.reference,
        fee_earner_email: formData.fee_earner_email,
        reference: formData.reference,
        description: formData.description,
        status: formData.status,
        status_display: formData.status === 'open' ? 'Open' : 'Closed',
        created_at: nowIso,
        updated_at: nowIso,
      };

      onCreate(newMatter);
      handleClose();
    } finally {
      setIsCreating(false);
    }
  };

  const handleClose = () => {
    setFormData({
      reference: '',
      client_name: '',
      description: '',
      fee_earner_email: '',
      status: 'open',
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Matter" size="md">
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
          value={formData.client_name}
          onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
          fullWidth
          required
        />
        <Input
          label="Fee Earner Email"
          type="email"
          value={formData.fee_earner_email}
          onChange={(e) => setFormData({ ...formData, fee_earner_email: e.target.value })}
          fullWidth
        />
        <Input
          label="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          fullWidth
        />
        <div className={styles.actions}>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isCreating}>
            Create Matter
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateMatterModal;


