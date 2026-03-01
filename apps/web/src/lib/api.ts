import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token to requests
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Auto-refresh on 401
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');

        const { data } = await axios.post(`${API_BASE}/auth/refresh`, { refreshToken });
        localStorage.setItem('accessToken', data.data.accessToken);
        localStorage.setItem('refreshToken', data.data.refreshToken);

        originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return apiClient(originalRequest);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  },
);

/** Unified API namespace — all feature pages import { api } from '@/lib/api' */
export const api = {
  // Auth
  auth: {
    signup: (data: { email: string; password: string; firstName: string; lastName: string }) =>
      apiClient.post('/auth/signup', data),
    login: (data: { email: string; password: string }) =>
      apiClient.post('/auth/login', data),
    me: () => apiClient.get('/auth/me'),
    logout: () => apiClient.post('/auth/logout'),
  },

  // Users / Profile
  user: {
    getProfile: (id: string) => apiClient.get(`/users/${id}`),
    updateProfile: (data: any) => apiClient.patch('/users/me/profile', data),
    search: (q: string, page = 1) => apiClient.get(`/users/search?q=${q}&page=${page}`),
    addExperience: (data: any) => apiClient.post('/users/me/experience', data),
    updateExperience: (id: string, data: any) => apiClient.patch(`/users/me/experience/${id}`, data),
    deleteExperience: (id: string) => apiClient.delete(`/users/me/experience/${id}`),
    addEducation: (data: any) => apiClient.post('/users/me/education', data),
  },

  // Content / Posts
  posts: {
    getFeed: (params?: { cursor?: string; limit?: number }) =>
      apiClient.get('/posts/feed', { params }),
    create: (data: { content: string; mediaUrls?: string[]; visibility?: string }) =>
      apiClient.post('/posts', data),
    getPost: (id: string) => apiClient.get(`/posts/${id}`),
    update: (id: string, data: any) => apiClient.patch(`/posts/${id}`, data),
    delete: (id: string) => apiClient.delete(`/posts/${id}`),
    react: (id: string, type: string) => apiClient.post(`/posts/${id}/react`, { type }),
    removeReaction: (id: string) => apiClient.delete(`/posts/${id}/react`),
    comment: (id: string, content: string, parentId?: string) =>
      apiClient.post(`/posts/${id}/comments`, { content, parentId }),
    deleteComment: (postId: string, commentId: string) =>
      apiClient.delete(`/posts/${postId}/comments/${commentId}`),
    bookmark: (id: string) => apiClient.post(`/posts/${id}/bookmark`),
    removeBookmark: (id: string) => apiClient.delete(`/posts/${id}/bookmark`),
  },

  // Jobs
  jobs: {
    list: (params?: Record<string, any>) => apiClient.get('/jobs', { params }),
    getJob: (id: string) => apiClient.get(`/jobs/${id}`),
    create: (data: any) => apiClient.post('/jobs', data),
    apply: (id: string, data?: { coverLetter?: string; resumeUrl?: string }) =>
      apiClient.post(`/jobs/${id}/apply`, data),
    getMyApplications: () => apiClient.get('/jobs/me/applications'),
  },

  // Network / Connections
  network: {
    getConnections: () => apiClient.get('/network/connections'),
    getPending: () => apiClient.get('/network/pending'),
    getSuggestions: () => apiClient.get('/network/suggestions'),
    connect: (userId: string) => apiClient.post(`/network/connect/${userId}`),
    accept: (connectionId: string) => apiClient.post(`/network/accept/${connectionId}`),
    reject: (connectionId: string) => apiClient.post(`/network/reject/${connectionId}`),
    disconnect: (userId: string) => apiClient.delete(`/network/disconnect/${userId}`),
    getMutual: (userId: string) => apiClient.get(`/network/mutual/${userId}`),
  },

  // Messaging
  messaging: {
    getConversations: () => apiClient.get('/messaging/conversations'),
    startConversation: (recipientId: string) =>
      apiClient.post('/messaging/conversations', { recipientId }),
    getMessages: (conversationId: string, cursor?: string) =>
      apiClient.get(`/messaging/conversations/${conversationId}/messages`, {
        params: cursor ? { cursor } : undefined,
      }),
    sendMessage: (conversationId: string, content: string) =>
      apiClient.post(`/messaging/conversations/${conversationId}/messages`, { content }),
  },

  // Search
  search: {
    global: (q: string, type = 'all', page = 1) =>
      apiClient.get('/search', { params: { q, type, page } }),
  },

  // Notifications
  notifications: {
    getAll: (params?: { page?: number; limit?: number }) =>
      apiClient.get('/notifications', { params }),
    getUnreadCount: () => apiClient.get('/notifications/unread-count'),
    markRead: (id: string) => apiClient.patch(`/notifications/${id}/read`),
    markAllRead: () => apiClient.patch('/notifications/read-all'),
  },

  // Groups
  groups: {
    list: (params?: { search?: string; page?: number; limit?: number }) =>
      apiClient.get('/groups', { params }),
    get: (id: string) => apiClient.get(`/groups/${id}`),
    create: (data: any) => apiClient.post('/groups', data),
    update: (id: string, data: any) => apiClient.patch(`/groups/${id}`, data),
    join: (id: string) => apiClient.post(`/groups/${id}/join`),
    leave: (id: string) => apiClient.post(`/groups/${id}/leave`),
  },

  // Learning
  learning: {
    getCourses: (params?: { page?: number; limit?: number }) =>
      apiClient.get('/learning/courses', { params }),
    getCourse: (id: string) => apiClient.get(`/learning/courses/${id}`),
    getMyCourses: () => apiClient.get('/learning/my-courses'),
    enroll: (courseId: string) => apiClient.post(`/learning/courses/${courseId}/enroll`),
    completeLesson: (courseId: string, lessonId: string) =>
      apiClient.post(`/learning/courses/${courseId}/lessons/${lessonId}/complete`),
  },
};

export default apiClient;
