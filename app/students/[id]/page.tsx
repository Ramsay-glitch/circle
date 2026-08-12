'use client';

import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { MessageCirclePlus, Heart, Share2, Clock, Users, Briefcase, MapPin, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

export default function StudentPage({ params }: { params: any }) {
  const studentId = parseInt(params.id);
  const [student, setStudent] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch student data
  const fetchStudent = async () => {
    try {
      const studentData = await api.getUser(studentId);
      setStudent(studentData);
    } catch (err) {
      console.error('Error fetching student:', err);
    }
  };

  // Fetch posts by this student
  const fetchPosts = async () => {
    try {
      const postsData = await api.getPosts();
      // Filter posts by author (in a real app, this would be a backend filter)
      const studentPosts = postsData.filter((post: any) => post.author_id === studentId);
      setPosts(studentPosts);
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchStudent();
    fetchPosts();
  }, [studentId]);

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Users className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Student not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The student you're looking for doesn't exist.
            </p>
            <Link href="/students" className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10">
              Back to Students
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
      <main className="max-w-4xl mx-auto py-12 sm:py-16 lg:py-20 lg:px-8">
        <div className="space-y-12">
          {/* Student Header */}
          <div className="card-elevated">
            <div className="flex items-center space-x-6 p-8">
              {/* Avatar */}
              <div className="flex-shrink-0 h-16 w-16">
                <div className="h-16 w-16 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-xl">{student.name.charAt(0).toUpperCase()}</span>
                </div>
              </div>

              {/* Student Info */}
              <div className="w-0 flex-1">
                <h1 className="h1-display mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                  {student.name}
                </h1>
                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3 h-3" />
                    <span>{student.college}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-3 h-3" />
                    <span>{student.major || 'Undeclared'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3 h-3" />
                    <span>Member since {new Date(student.created_at).getFullYear()}</span>
                  </div>
                </div>

                {student.bio && (
                  <p className="body-text mb-4 max-w-lg line-clamp-4">
                    {student.bio}
                  </p>
                )}

                <div className="flex items-center space-x-4">
                  <Link
                    href={`/colleges?name=${encodeURIComponent(student.college)}`}
                    className="px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
                  >
                    View {student.college}
                    <ChevronRight className="ml-1 w-3 h-3" />
                  </Link>
                  <button
                    onClick={() => { /* Start chat logic */ }}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Message
                    <MessageCirclePlus className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="card-glass p-6">
            <h2 className="h2-heading mb-4 flex items-center space-x-3">
              <Users className="w-4 h-4 text-indigo-500" />
              Activity Overview
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="text-center p-4 bg-white/30 dark:bg-gray-900/30 rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  {posts.length}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Posts
                </p>
              </div>
              <div className="text-center p-4 bg-white/30 dark:bg-gray-900/30 rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  0
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Projects
                </p>
              </div>
              <div className="text-center p-4 bg-white/30 dark:bg-gray-900/30 rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                  0
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Events
                </p>
              </div>
            </div>
          </div>

          {/* Posts Section */}
          <div className="space-y-6">
            <h2 className="h2-heading flex items-center space-x-3">
              <Share2 className="w-4 h-4 text-indigo-500" />
              Posts by {student.name}
            </h2>
            <p className="body-text text-gray-600 dark:text-gray-300 max-w-xl">
              See what {student.name} has been sharing recently.
            </p>

            {posts.length > 0 ? (
              <div className="space-y-6">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/posts/${post.id}`}
                    className="block"
                  >
                    <div className="card-glass hover:card-elevated transition-all duration-400 transform hover:-translate-y-1">
                      <div className="p-6">
                        <div className="flex items-start mb-4">
                          <div className="flex-shrink-0 h-8 w-8">
                            <div className="h-8 w-8 bg-gray-300/20 rounded-full flex items-center justify-center">
                              <span className="text-white font-medium text-xs">{post.author_id}</span>
                            </div>
                          </div>
                          <div className="ml-3 w-0 flex-1">
                            <h3 className="font-medium text-gray-900 dark:text-white mb-1 line-clamp-1">
                              {post.title}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {new Date(post.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <p className="body-text mb-4 line-clamp-3">
                          {post.content}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                            <Heart className="w-3 h-3" />
                            <span>12</span>
                          </button>
                          <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                            <MessageCirclePlus className="w-3 h-3" />
                            <span>0</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="body-text text-gray-500 dark:text-gray-400">
                  {student.name} hasn't shared any posts yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
