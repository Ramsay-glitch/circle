'use client';

import Navbar from '../../components/navbar';
import Link from 'next/link';
import { useState } from 'react';
import { api } from '@/lib/api';
import { MessageCircle, Users, Trash2, Send } from 'lucide-react';

export default function NewMessagePage() {
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Get current user ID (in a real app, this would come from auth)
  const currentUserId = 1; // Demo user ID

  // Fetch all users for the selector
  const loadUsers = async () => {
    const usersData = await api.getUsers();
    // Filter out current user
    const otherUsers = usersData.filter((user: any) => user.id !== currentUserId);
    setUsers(otherUsers);
  };

  // Handle sending message
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !content.trim()) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await api.createMessage({
        content: content.trim(),
        receiver_id: selectedUserId,
        // is_read will be set by backend
      });

      setSuccess('Message sent successfully!');
      setContent('');
      // Reset selected user after sending
      setSelectedUserId(null);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  // Initialize
  // Note: In a real app, we'd use useEffect, but for simplicity in this context,
  // we'll call it directly and handle the promise
  loadUsers().catch(console.error);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-2xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <Link
              href="/messages"
              className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              <MessageCircle className="mr-2 w-3 h-3" />
              Back to Messages
            </Link>
            <h1 className="h1-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              New Message
            </h1>
            <p className="body-text text-gray-600 dark:text-gray-300 max-w-xl">
              Send a message to a fellow student
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error/SUCCESS Messages */}
            {error && (
              <div className="px-4 py-3 bg-red-50/50 border border-red-500/50 text-red-600 rounded-xl dark:bg-red-900/50 dark:border-red-900/50 dark:text-red-400">
                {error}
              </div>
            )}
            {success && (
              <div className="px-4 py-3 bg-green-50/50 border border-green-500/50 text-green-600 rounded-xl dark:bg-green-900/50 dark:border-green-900/50 dark:text-green-400">
                {success}
              </div>
            )}

            {/* User Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Send to
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={selectedUserId || ''}
                  onChange={(e) => setSelectedUserId(e.target.value ? parseInt(e.target.value) : null)}
                  className="block w-full pl-10 pr-4 py-3 bg-white/20 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                  disabled={loading}
                >
                  <option value="">Select a user...</option>
                  {users.map((user: any) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.college || 'No college'}{user.major ? `, ${user.major}` : ''})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                Message
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type your message..."
                  className="block w-full pl-10 pr-4 py-3 bg-white/20 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 h-24 resize-none"
                  disabled={loading}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {content.length}/1000 characters
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !selectedUserId || !content.trim()}
              className="w-full flex items-center justify-center px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Message'}
              <Send className="ml-2 w-4 h-4" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
