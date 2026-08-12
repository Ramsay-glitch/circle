'use client';

import Navbar from '../../components/navbar';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { MessageCircle, Users, ChevronLeft, Send, Heart } from 'lucide-react';

export default function MessageConversationPage({ params }: { params: any }) {
  const recipientId = parseInt(params.userId);
  const [messages, setMessages] = useState<any[]>([]);
  const [recipient, setRecipient] = useState<any>(null);
  const [senderId, setSenderId] = useState<number>(1); // Current user ID (demo)
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch conversation messages and recipient info
  const loadConversation = async () => {
    setLoading(true);
    try {
      // Get recipient info
      const users = await api.getUsers();
      const recipientData = users.find((u: any) => u.id === recipientId);
      setRecipient(recipientData || null);

      // Get all messages and filter for this conversation
      const allMessages = await api.getMessages();
      const conversationMessages = allMessages.filter(
        (msg: any) =>
          (msg.sender_id === senderId && msg.receiver_id === recipientId) ||
          (msg.sender_id === recipientId && msg.receiver_id === senderId)
      ).sort((a: any, b: any) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      );

      setMessages(conversationMessages);
    } catch (err) {
      setError('Failed to load conversation');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Send new message
  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !recipient) return;

    setLoading(true);
    setError(null);

    try {
      await api.createMessage({
        content: content.trim(),
        receiver_id: recipientId,
        // is_read will be set by backend
      });

      setContent('');
      // Reload conversation to include new message
      await loadConversation();
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  // Load conversation on mount and when recipientId changes
  useEffect(() => {
    loadConversation();
  }, [recipientId]);

  if (loading && !recipient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Loading conversation...</h2>
          </div>
        </main>
      </div>
    );
  }

  if (!recipient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Conversation not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The user you're trying to message doesn't exist.
            </p>
            <Link
              href="/messages"
              className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
            >
              Back to Messages
              <ChevronLeft className="ml-2 w-3 h-3" />
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-3xl mx-auto py-12 sm:py-16 lg:py-20 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between space-x-6">
            <div className="flex items-center space-x-4">
              <Link
                href="/messages"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                <ChevronLeft className="mr-2 w-3 h-3" />
                Back to Messages
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-medium">{recipient.name.charAt(0)}</span>
                </div>
                <div>
                  <h2 className="h2-heading flex items-center space-x-2">
                    {recipient.name}
                    <span className="w-2 h-2 bg-green-500 rounded-full ml-1" />
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {recipient.college} {/*{recipient.major ? ` • ${recipient.major}` : ''}*/}
                  </p>
                </div>
              </div>
            </div>
            <div className="text-right space-x-3">
              <button className="p-2 bg-white/20 border border-white/20 rounded-hover text-gray-600 hover:text-gray-900 hover:bg-white/30 transition-all duration-200 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10">
                <Heart className="w-4 h-4" />
              </button>
              <button className="p-2 bg-white/20 border border-white/20 rounded-hover text-gray-600 hover:text-gray-900 hover:bg-white/30 transition-all duration-200 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10">
                <Users className="w-4 h-4" /> {/* For video call or add participants */}
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex flex-col h-[60vh]">
            {/* Messages List */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              {messages.length > 0 ? (
                messages.map((msg: any) => (
                  <div key={msg.id} className={`flex ${msg.sender_id === senderId ? 'justify-end' : 'justify-start'} mb-2`}>
                    <div className={`max-w-[70%] px-4 py-3 rounded-xl ${
                      msg.sender_id === senderId
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
                        : 'bg-white/20 border border-white/20 text-gray-900 dark:text-white'
                    }`}>
                      <p className="text-sm leading-relaxed break-words whitespace-normal">
                        {msg.content}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs opacity-70">
                          {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        {!msg.is_read && msg.receiver_id === senderId && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full ml-2" />
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-16 h-16 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-indigo-500" />
                  </div>
                  <p className="body-text text-gray-500 dark:text-gray-400">
                    No messages yet. Start the conversation!
                  </p>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10 dark:border-gray-800/10 backdrop-blur-sm">
              <div className="relative flex-1">
                <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type a message..."
                  className="block w-full pl-10 pr-4 py-2 bg-transparent border-none focus:outline-none focus:ring-0 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 h-10 resize-none"
                  disabled={loading}
                />
              </div>
              <button
                type="submit"
                onClick={sendMessage}
                disabled={loading || !content.trim()}
                className="p-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-full hover:shadow-lg transform hover:-scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '...' : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="px-4 py-3 bg-red-50/50 border border-red-500/50 text-red-600 rounded-xl dark:bg-red-900/50 dark:border-red-900/50 dark:text-red-400">
              {error}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
