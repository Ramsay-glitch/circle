import Navbar from '../components/navbar';
import Link from 'next/link';
import { api } from '@/lib/api';
import { MessageCircle, Users, Search, Plus } from 'lucide-react';

export default async function MessagesPage() {
  const messages = await api.getMessages();
  const users = await api.getUsers();

  // Get current user ID (in a real app, this would come from auth)
  const currentUserId = 1; // Demo user ID

  // Group messages by conversation
  const conversations = new Map();

  messages.forEach((msg: any) => {
    const otherUserId = msg.sender_id === currentUserId ? msg.receiver_id : msg.sender_id;
    const existing = conversations.get(otherUserId) || [];
    conversations.set(otherUserId, [...existing, msg].sort((a: any, b: any) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ));
  });

  // Convert to array and get latest message for each conversation
  const conversationList = Array.from(conversations.entries()).map(([userId, messages]) => {
    const otherUser = users.find((u: any) => u.id === userId);
    const latestMessage = messages[0];
    const unreadCount = messages.filter((m: any) => !m.is_read && m.receiver_id === currentUserId).length;

    return {
      userId,
      otherUser,
      latestMessage,
      unreadCount
    };
  }).sort((a: any, b: any) =>
    new Date(b.latestMessage.created_at).getTime() - new Date(a.latestMessage.created_at).getTime()
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Navbar />
      <main className="max-w-7xl mx-auto py-16 sm:py-20 lg:py-24 lg:px-8">
        <div className="space-y-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="h1-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                Messages
              </h1>
              <p className="body-text mt-2 text-gray-600 dark:text-gray-300 max-w-xl">
                Stay connected with friends and fellow students
              </p>
            </div>
            <Link
              href="/messages/create"
              className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
            >
              New Message
              <MessageCircle className="ml-2 w-4 h-4" />
            </Link>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="pl-10 pr-4 py-3 bg-white/20 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/30 transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 w-full max-w-xs"
            />
          </div>

          {/* Conversations List */}
          <div className="space-y-4">
            {conversationList.length > 0 ? (
              conversationList.map((conv: any) => (
                <Link
                  key={conv.userId}
                  href={`/messages/${conv.userId}`}
                  className="flex items-start p-5 glass hover:elevated-glass transition-all duration-500"
                >
                  {/* Avatar */}
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">{conv.otherUser?.name?.charAt(0) || '?'}</span>
                    </div>
                  </div>

                  {/* Conversation Details */}
                  <div className="ml-4 w-0 flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-white truncate">
                          {conv.otherUser?.name || 'Unknown User'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                          {conv.latestMessage?.content || 'Start conversation...'}
                        </p>
                      </div>
                      <div className="text-right space-x-3">
                        {conv.unreadCount > 0 && (
                          <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                        )}
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(conv.latestMessage.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                    </div>

                    {/* Online indicator (mock) */}
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-gray-500 dark:text-gray-400">Online</span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 mb-6 bg-indigo-600/10 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-indigo-500" />
                </div>
                <h2 className="h2-heading mb-4">No messages yet</h2>
                <p className="body-text text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
                  Start a conversation by sending your first message!
                </p>
                <Link
                  href="/messages/create"
                  className="inline-flex items-center px-5 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
                >
                  Send First Message
                  <Plus className="ml-2 w-3 h-3" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}