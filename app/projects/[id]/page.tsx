'use client';

import Navbar from '../../components/navbar';
import { api } from '@/lib/api';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { MessageCirclePlus, Heart, Share2, Clock, Users, MapPin, Calendar, Briefcase, ChevronLeft } from 'lucide-react';

export default function ProjectPage({ params }: { params: any }) {
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const projectId = parseInt(params.id);

  // Fetch project data
  const fetchProject = async () => {
    try {
      setLoading(true);
      setError(null);
      const projectData = await api.getProject(projectId);
      setProject(projectData);
    } catch (err) {
      console.error('Error fetching project:', err);
      setError('Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchProject();
  }, [projectId]);

  if (loading && !project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Users className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Loading project...</h2>
          </div>
        </main>
      </div>
    );
  }

  if (error && !project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <Navbar />
        <main className="flex h-[70vh] items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mb-4 bg-indigo-600/10 rounded-xl flex items-center justify-center">
              <Users className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="h2-heading mb-4">Project not found</h2>
            <p className="body-text text-gray-500 dark:text-gray-400">
              The project you're looking for doesn't exist.
            </p>
            <Link href="/projects" className="mt-6 inline-flex items-center px-4 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10">
              Back to Projects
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
        <div className="space-y-10">
          {/* Back Button */}
          <div className="flex items-center space-x-3 mb-4">
            <Link href="/projects" className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors duration-200">
              ← Back to Projects
            </Link>
          </div>

          {/* Project Card */}
          <div className="card-elevated">
            {/* Project Header */}
            <div className="flex items-center space-x-6 p-8">
              {/* Project Icon */}
              <div className="flex-shrink-0 h-14 w-14">
                <div className="h-14 w-14 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Project Info */}
              <div className="w-0 flex-1">
                <h1 className="h1-display mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                  {project.title}
                </h1>
                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3 h-3" />
                    <span>Project</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-3 h-3" />
                    <span>By {/* In real app: get creator name from API */}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(project.created_at).toLocaleDateString()}</span>
                  </div>
                </div>

                <p className="body-text mb-5 leading-relaxed max-w-2xl">
                  {project.description}
                </p>

                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Users className="w-3 h-3" />
                    <span className="text-sm">0 Collaborators</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-3 h-3" />
                    <span className="text-sm">0 Likes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Share2 className="w-3 h-3" />
                    <span className="text-sm">0 Shares</span>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/projects/${projectId}/collaborators`}
                    className="px-5 py-2 bg-white/20 border border-white/20 rounded-lg text-sm font-medium text-gray-900 hover:bg-white/30 transition-all duration-300 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/10"
                  >
                    View Collaborators
                    <Users className="ml-1 w-3 h-3" />
                  </Link>
                  <button
                    onClick={() => { /* Join project logic */ }}
                    className="ml-4 px-5 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Join Project
                    <Users className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Project Updates Tab */}
          <div className="space-y-6">
            <h2 className="h2-heading flex items-center space-x-3">
              <Share2 className="w-4 h-4 text-indigo-500" />
              Project Updates
            </h2>
            <p className="body-text text-gray-600 dark:text-gray-300 max-w-xl">
              Latest activity and updates on this project
            </p>

            {/* Project Updates Feed */}
            <div className="space-y-4">
              {/* This would show actual project updates/posts in a real implementation */}
              <div className="card-glass p-5">
                <div className="flex items-start">
                  {/* Avatar */}
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">A</span>
                    </div>
                  </div>

                  {/* Update Content */}
                  <div className="ml-3 w-0 flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Link
                        href="/students/1"
                        className="text-sm font-medium text-gray-900 dark:text-white hover:text-indigo-400"
                      >
                        Alex Chen
                      </Link>
                      <span className="caption">
                        <Clock className="w-2 h-2 me-1" />
                        Today
                      </span>
                    </div>
                    <p className="body-text">
                      Just made some progress on the mobile UI! Would love some feedback on the new design.
                    </p>
                    <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                        <Heart className="w-3 h-3" />
                        <span>5</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
                        <MessageCirclePlus className="w-3 h-3" />
                        <span>2</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Add Update */}
            <div className="card-glass p-6">
              <h3 className="font-medium mb-4">Add an Update</h3>
              <form className="space-y-4">
                <div className="flex items-start">
                  {/* Avatar */}
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">Y</span>
                    </div>
                  </div>

                  {/* Textarea */}
                  <div className="ml-3 w-0 flex-1">
                    <textarea
                      placeholder="Share an update about your project..."
                      className="textarea-glass w-full min-h-[80px] resize-none"
                      rows={3}
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-medium rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                      >
                        Share Update
                        <Share2 className="ml-2 w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
