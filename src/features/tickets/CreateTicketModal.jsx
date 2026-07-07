'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import FileInput from '@/components/ui/FileInput';
import Button from '@/components/ui/Button';
import { TICKET_CATEGORY_LIST, TICKET_PRIORITY_LIST } from '@/constants/enums';
import { useCreateTicket } from './useTickets';

export default function CreateTicketModal({ open, onClose }) {
  const createTicket = useCreateTicket();
  const [attachment, setAttachment] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { subject: '', category: '', description: '', priority: 'Medium' },
  });

  const handleClose = () => {
    reset();
    setAttachment(null);
    onClose();
  };

  const onSubmit = (values) => {
    createTicket.mutate(
      { ...values, attachment },
      {
        onSuccess: () => handleClose(),
      }
    );
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Raise a Support Ticket"
      description="Describe your issue and our IT team will get back to you."
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={createTicket.isPending}>
            Cancel
          </Button>
          <Button onClick={handleSubmit(onSubmit)} loading={createTicket.isPending}>
            Submit Ticket
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Input
          label="Subject"
          required
          placeholder="Brief summary of the issue"
          error={errors.subject?.message}
          {...register('subject', { required: 'Subject is required' })}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Category"
            required
            placeholder="Select a category"
            options={TICKET_CATEGORY_LIST}
            error={errors.category?.message}
            {...register('category', { required: 'Category is required' })}
          />
          <Select label="Priority" options={TICKET_PRIORITY_LIST} {...register('priority')} />
        </div>

        <Textarea
          label="Description"
          required
          rows={5}
          placeholder="Provide as much detail as possible..."
          error={errors.description?.message}
          {...register('description', { required: 'Description is required' })}
        />

        <Controller
          control={control}
          name="attachment"
          render={() => (
            <FileInput
              label="Attachment (optional)"
              hint="Max 5MB. Images, PDFs, and documents supported."
              onChange={setAttachment}
            />
          )}
        />
      </form>
    </Modal>
  );
}
