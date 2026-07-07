'use client';

import { useState } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import Avatar from '@/components/ui/Avatar';
import Spinner from '@/components/ui/Spinner';
import EmptyState from '@/components/ui/EmptyState';
import Button from '@/components/ui/Button';
import { useTicketComments, useAddComment } from './useTickets';
import { timeAgo } from '@/utils/formatters';
import { useAuthStore } from '@/store/authStore';

export default function CommentThread({ ticketId }) {
  const { data: comments, isLoading } = useTicketComments(ticketId);
  const addComment = useAddComment();
  const currentUser = useAuthStore((s) => s.user);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    addComment.mutate(
      { id: ticketId, message: message.trim() },
      { onSuccess: () => setMessage('') }
    );
  };

  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-gray-900">Comments</h3>

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      ) : !comments?.length ? (
        <EmptyState title="No comments yet" description="Be the first to add an update on this ticket." />
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => {
            const isOwn = comment.author?._id === currentUser?._id;
            return (
              <li key={comment._id} className="flex gap-3">
                <Avatar name={comment.author?.fullName} size="sm" />
                <div className="min-w-0 flex-1">
                  <div
                    className={`rounded-xl px-4 py-2.5 ${
                      isOwn ? 'bg-brand-50' : 'bg-gray-50'
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-gray-800">
                        {comment.author?.fullName}
                        <span className="ml-1.5 text-xs font-normal text-gray-400">
                          {comment.author?.role}
                        </span>
                      </p>
                      <p className="shrink-0 text-xs text-gray-400">{timeAgo(comment.createdAt)}</p>
                    </div>
                    <p className="whitespace-pre-wrap text-sm text-gray-700">{comment.message}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <form onSubmit={handleSubmit} className="mt-5 flex items-end gap-3 border-t border-gray-100 pt-5">
        <div className="flex-1">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            placeholder="Write a comment..."
            className="block w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus-ring"
          />
        </div>
        <Button type="submit" icon={PaperAirplaneIcon} loading={addComment.isPending}>
          Send
        </Button>
      </form>
    </div>
  );
}
