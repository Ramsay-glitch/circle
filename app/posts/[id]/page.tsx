'use client';

import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { MessageCirclePlus, Heart, Share2, Clock, Users } from 'lucide-react';

export default function PostPage({ params }: { params: any }) {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<any[]>([]);
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const postId = parseInt(params.id);

  // Fetch post and comments
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch post
      const postData = await api.getPost(postId);
      setPost(postData);

      // Fetch comments
      const commentsData = await api.getCommentsForPost(postId);
      setComments(commentsData);
    } catch (err) {
      console.error('Error fetching post:', err);
      setError('Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  // Handle comment submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !post) return;

    try {
      await api.createComment({
        content: comment,
        post_id: postId
      });
      setComment('');
      // Refetch comments
      const commentsData = await api.getCommentsForPost(postId);
      setComments(commentsData);
    } catch (error) {
      console.error('Error creating comment:', error);
      setError('Failed to add comment');
    }
  };

  // Initial load
  useEffect(() => {
    fetchData();
  }, [postId]);

  if (loading && !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <MessageCirclePlus className="w-5 h-5 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Loading post...</h2>
          </div>
        </main>
      </div>
    );
  }

  if (error && !post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <MessageCirclePlus className="w-6 h-6 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Post not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The post you're looking for doesn't exist.
            </p>
            <Link
              href="/posts"
              className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
            >
              Back to Posts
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
          {/* Back Button */}
          <div className="flex items-center space-x-3 mb-4">
            <Link href="/posts" className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors duration-200">
              ← Back to Posts
            </Link>
          </div>

          {/* Post Card */}
          <div className="card-elevated">
            {/* Post Header */}
            <div className="flex items-start p-6">
              {/* Avatar */}
              <div className="flex-shrink-0 h-14 w-14">
                <div className="h-14 w-14 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">{post.author_id}</span>
                </div>
              </div>

              {/* Post Content */}
              <div className="ml-4 w-0 flex-1">
                <div className="flex items-center justify-between mb-2">
                  <Link
                    href={`/students/${post.author_id}`}
                    className="flex items-center space-x-2 text-sm font-medium text-gray-900 dark:text-white hover:text-indigo-400"
                  >
                    <span className="w-3 h-3 bg-indigo-500 rounded-full" />
                    <span>Author {post.author_id}</span>
                  </Link>
                  <span className="caption">
                    <Clock className="w-3 h-3 me-1" />
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>

                <h2 className="h2-heading mb-4 line-clamp-2">{post.title}</h2>
                <p className="body-text mb-6 leading-relaxed">{post.content}</p>

                {/* Post Stats */}
                <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-white/10 dark:border-gray-800/10">
                  <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                    <Heart className="w-4 h-4" />
                    <span>12</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                    <MessageCirclePlus className="w-4 h-4" />
                    <span>{comments.length}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                    <Share2 className="w-4 h-4" />
                    <span>3</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="h2-heading">Comments ({comments.length})</h2>
            <Link
              href={`/posts/${postId}/comments/create`}
              className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors duration-200"
            >
              Add Comment
              <MessageCirclePlus className="ml-1 w-3 h-3" />
            </Link>
          </div>

          {comments.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="card-glass p-5">
                  <div className="flex items-start">
                    {/* Avatar */}
                    <div className="flex-shrink-0 h-10 w-10">
                      <div className="h-10 w-10 bg-gray-300/20 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-xs">{comment.author_id}</span>
                      </div>
                    </div>

                    {/* Comment Content */}
                    <div className="ml-3 w-0 flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <Link
                          href={`/students/${comment.author_id}`}
                          className="text-sm font-medium text-gray-900 dark:text-white hover:text-indigo-400"
                        >
                          Author {comment.author_id}
                        </Link>
                        <span className="caption">
                          <Clock className="w-2 h-2 me-1" />
                          {new Date(comment.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                      <p className="body-text">{comment.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="body-text text-gray-500 dark:text-gray-400">
                No comments yet. Be the first to comment!
              </p>
            </div>
          )}

          {/* Add Comment Form */}
          <div className="card-glass p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-start">
                {/* Avatar */}
                <div className="flex-shrink-0 h-10 w-10">
                  <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">{post.author_id}</span>
                  </div>
                </div>

                {/* Textarea */}
                <div className="ml-3 w-0 flex-1">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="textarea-glass w-full min-h-[80px] resize-none"
                    rows={3}
                  />
                  <div className="flex justify-end mt-2">
                    <button
                      type="submit"
                      disabled={!comment.trim()}
                      className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Comment
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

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
