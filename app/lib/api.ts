export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  // Add basic auth credentials for demo
  const headers = {
    'Content-Type': 'application/json',
    // Using any credentials since the demo backend accepts any username/password
    'Authorization': 'Basic ' + btoa('demo:demo'),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers,
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

// Specific API functions
export const api = {
  // Colleges
  getColleges: () => fetchAPI<College[]>('/colleges/'),
  getCollege: (id: number) => fetchAPI<College>(`/colleges/${id}/`),

  // Users (Students)
  getUsers: () => fetchAPI<User[]>('/users/'),
  getUser: (id: number) => fetchAPI<User>(`/users/${id}/`),

  // Posts
  getPosts: () => fetchAPI<Post[]>('/posts/'),
  getPost: (id: number) => fetchAPI<Post>(`/posts/${id}/`),
  createPost: (data: Omit<Post, 'id' | 'created_at' | 'updated_at' | 'author_id'>) =>
    fetchAPI<Post>('/posts/', { method: 'POST', body: JSON.stringify(data) }),

  // Comments
  getComments: () => fetchAPI<Comment[]>('/comments/'),
  getCommentsForPost: (postId: number) => fetchAPI<Comment[]>(`/posts/${postId}/comments/`),
  createComment: (data: Omit<Comment, 'id' | 'created_at' | 'author_id'>) =>
    fetchAPI<Comment>('/comments/', { method: 'POST', body: JSON.stringify(data) }),

  // Projects
  getProjects: () => fetchAPI<Project[]>('/projects/'),
  getProject: (id: number) => fetchAPI<Project>(`/projects/${id}/`),
  createProject: (data: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'creator_id'>) =>
    fetchAPI<Project>('/projects/', { method: 'POST', body: JSON.stringify(data) }),

  // Events
  getEvents: () => fetchAPI<Event[]>('/events/'),
  getEvent: (id: number) => fetchAPI<Event>(`/events/${id}/`),
  createEvent: (data: Omit<Event, 'id' | 'created_at'>) =>
    fetchAPI<Event>('/events/', { method: 'POST', body: JSON.stringify(data) }),

  // Competitions
  getCompetitions: () => fetchAPI<Competition[]>('/competitions/'),
  getCompetition: (id: number) => fetchAPI<Competition>(`/competitions/${id}/`),
  createCompetition: (data: Omit<Competition, 'id' | 'created_at'>) =>
    fetchAPI<Competition>('/competitions/', { method: 'POST', body: JSON.stringify(data) }),
  getCompetitionUpdates: (competitionId: number) =>
    fetchAPI<CompetitionUpdate[]>(`/competitions/${competitionId}/updates/`),
  createCompetitionUpdate: (data: CompetitionUpdateCreate) =>
    fetchAPI<CompetitionUpdate>('/competition-updates/', { method: 'POST', body: JSON.stringify(data) }),

  // Messages
  getMessages: () => fetchAPI<Message[]>('/messages/'),
  createMessage: (data: Omit<Message, 'id' | 'created_at' | 'sender_id' | 'is_read'>) =>
    fetchAPI<Message>('/messages/', { method: 'POST', body: JSON.stringify(data) }),
};

// Types (matching our backend schemas)
export interface User {
  id: number;
  name: string;
  email: string;
  college: string;
  major: string | null;
  bio: string | null;
  avatar_url: string | null;
  is_demo: boolean;
  created_at: string; // ISO date string
}

export interface College {
  id: number;
  name: string;
  location: string | null;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author_id: number;
  college_id: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface Comment {
  id: number;
  content: string;
  post_id: number;
  author_id: number;
  created_at: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  creator_id: number;
  college_id: number | null;
  created_at: string;
  updated_at: string | null;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  college_id: number;
  start_time: string;
  end_time: string | null;
  location: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Competition {
  id: number;
  title: string;
  description: string;
  organizer: string | null;
  start_date: string;
  end_date: string | null;
  prize: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Message {
  id: number;
  content: string;
  sender_id: number;
  receiver_id: number;
  created_at: string;
  is_read: boolean;
}

export interface CompetitionUpdate {
  id: number;
  competition_id: number;
  content: string;
  created_at: string;
}

export interface CompetitionUpdateCreate {
  competition_id: number;
  content: string;
}
