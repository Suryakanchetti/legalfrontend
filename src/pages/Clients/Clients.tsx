import { useState, useEffect } from 'react';
import { Button, IconButton, EditIcon, DeleteIcon } from '@/components/atoms';
import { CreateClientModal, EditClientModal } from '@/components/organisms';
import { ConfirmDialog } from '@/components/molecules';
import { useClients } from '@/contexts';
import type { Client } from '@/types/common';
import styles from './Clients.module.scss';

const Clients = () => {
  const { clients, isLoading, error, loadClients, deleteClient } = useClients();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const handleEdit = (client: Client) => {
    setSelectedClient(client);
    setIsEditModalOpen(true);
  };

  const handleDelete = (client: Client) => {
    setSelectedClient(client);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedClient) return;
    try {
      setIsDeleting(true);
      await deleteClient(selectedClient.id);
      setIsDeleteDialogOpen(false);
      setSelectedClient(null);
    } catch (error) {
      // Error is handled by context
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={styles.clients}>
      <div className={styles.header}>
        <div>
          <h1>Clients</h1>
          <p className={styles.subtitle}>Manage your firm's clients</p>
        </div>
        <Button variant="primary" onClick={() => setIsCreateModalOpen(true)}>
          + Add Client
        </Button>
      </div>

      <CreateClientModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
      <EditClientModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedClient(null);
        }}
        client={selectedClient}
      />
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setSelectedClient(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Client"
        message={`Are you sure you want to delete "${selectedClient?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />

      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className={styles.loading}>Loading clients...</div>
      ) : clients.length === 0 ? (
        <div className={styles.empty}>
          <p>No clients found. Create your first client to get started.</p>
        </div>
      ) : (
        <div className={styles.clientList}>
          <table className={styles.table}>
            <thead>
              <tr>
                    <th>Reference</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                    <th>Notes</th>
                    <th>Firm</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id}>
                  <td>{client.reference || '—'}</td>
                  <td className={styles.nameCell}>
                    <strong>{client.name}</strong>
                  </td>
                  <td>{client.email || '—'}</td>
                  <td>{client.phone || '—'}</td>
                  <td>{client.notes || '—'}</td>
                  <td>{client.firm_name || '—'}</td>
                  <td>{new Date(client.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className={styles.actions}>
                      <IconButton
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(client)}
                        aria-label={`Edit ${client.name}`}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(client)}
                        className={styles.deleteButton}
                        aria-label={`Delete ${client.name}`}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Clients;
