'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ticketsApi } from './tickets.api';
import { getErrorMessage } from '@/utils/errorMessage';

export const useTicketsList = (params) =>
  useQuery({
    queryKey: ['tickets', params],
    queryFn: () => ticketsApi.list(params),
    placeholderData: (prev) => prev,
  });

export const useTicket = (id) =>
  useQuery({
    queryKey: ['tickets', id],
    queryFn: () => ticketsApi.getById(id),
    enabled: !!id,
  });

export const useCreateTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketsApi.create,
    onSuccess: () => {
      toast.success('Ticket submitted successfully');
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useUpdateTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketsApi.update,
    onSuccess: (_, vars) => {
      toast.success('Ticket updated successfully');
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['tickets', vars.id] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useDeleteTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketsApi.remove,
    onSuccess: () => {
      toast.success('Ticket deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useChangeTicketStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketsApi.changeStatus,
    onSuccess: (_, vars) => {
      toast.success('Ticket status updated');
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['tickets', vars.id] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useAssignTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketsApi.assign,
    onSuccess: (_, vars) => {
      toast.success('Ticket assigned successfully');
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      queryClient.invalidateQueries({ queryKey: ['tickets', vars.id] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};

export const useTicketComments = (id) =>
  useQuery({
    queryKey: ['tickets', id, 'comments'],
    queryFn: () => ticketsApi.listComments(id),
    enabled: !!id,
  });

export const useAddComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ticketsApi.addComment,
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ['tickets', vars.id, 'comments'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
};
