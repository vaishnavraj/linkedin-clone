// ═══════════════════════════════════════════════════════════
// ProConnect — Shared TypeScript Types
// Used by both frontend and backend
// ═══════════════════════════════════════════════════════════

// ─── User & Auth ────────────────────────────────────────────

export type UserRole = 'USER' | 'RECRUITER' | 'COMPANY_ADMIN' | 'MODERATOR' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface SignupInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginInput {
  email: string;
  password: string;
  mfaCode?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  profile: ProfileSummary;
}

// ─── Profile ────────────────────────────────────────────────

export type Visibility = 'PUBLIC' | 'CONNECTIONS_ONLY' | 'PRIVATE';

export interface ProfileSummary {
  id: string;
  firstName: string;
  lastName: string;
  headline?: string;
  photoUrl?: string;
  location?: string;
  isOpenToWork: boolean;
  isHiring: boolean;
}

export interface ProfileFull extends ProfileSummary {
  userId: string;
  summary?: string;
  website?: string;
  bannerUrl?: string;
  profileScore: number;
  visibility: Visibility;
  experiences: Experience[];
  education: Education[];
  skills: ProfileSkill[];
  recommendations: Recommendation[];
  portfolioItems: PortfolioItem[];
  badges: Badge[];
}

export interface Experience {
  id: string;
  title: string;
  companyName: string;
  companyLogo?: string;
  employmentType?: string;
  location?: string;
  locationType?: string;
  startDate: string;
  endDate?: string;
  description?: string;
  media?: MediaItem[];
}

export interface Education {
  id: string;
  school: string;
  degree?: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  description?: string;
}

export interface ProfileSkill {
  id: string;
  skillId: string;
  name: string;
  category?: string;
  proficiency: string;
  endorsementCount: number;
}

export interface Recommendation {
  id: string;
  authorId: string;
  authorName: string;
  authorPhoto?: string;
  authorHeadline?: string;
  relationship: string;
  text: string;
  createdAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  type: 'code' | 'design' | 'document' | 'media' | 'link';
  url: string;
  thumbnailUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  category: string;
  earnedAt: string;
}

// ─── Content ────────────────────────────────────────────────

export type ReactionType = 'LIKE' | 'INSIGHTFUL' | 'LOVE' | 'CELEBRATE' | 'CURIOUS' | 'IDEA';

export interface Post {
  id: string;
  author: ProfileSummary;
  content: string;
  type: 'text' | 'image' | 'video' | 'article' | 'poll' | 'document';
  media?: MediaItem[];
  hashtags: string[];
  mentions: string[];
  visibility: Visibility;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  viewCount: number;
  myReaction?: ReactionType;
  isBookmarked: boolean;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: ProfileSummary;
  parentCommentId?: string;
  content: string;
  media?: MediaItem[];
  likeCount: number;
  replies?: Comment[];
  isEdited: boolean;
  createdAt: string;
}

export interface MediaItem {
  url: string;
  type: 'image' | 'video' | 'document' | 'audio';
  alt?: string;
  name?: string;
  size?: number;
}

// ─── Jobs ───────────────────────────────────────────────────

export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'FREELANCE' | 'INTERNSHIP';
export type LocationType = 'ONSITE' | 'REMOTE' | 'HYBRID';
export type ApplicationStatus = 'APPLIED' | 'VIEWED' | 'SHORTLISTED' | 'INTERVIEWING' | 'OFFERED' | 'REJECTED' | 'WITHDRAWN';

export interface Job {
  id: string;
  company: CompanySummary;
  title: string;
  description: string;
  employmentType: EmploymentType;
  seniorityLevel?: string;
  location?: string;
  locationType: LocationType;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency: string;
  requiredSkills: string[];
  benefits: string[];
  easyApply: boolean;
  applicantCount: number;
  matchScore?: number;
  createdAt: string;
  expiresAt?: string;
}

export interface JobApplication {
  id: string;
  job: Job;
  status: ApplicationStatus;
  matchScore?: number;
  appliedAt: string;
  updatedAt: string;
}

export interface CompanySummary {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  industry?: string;
  companySize?: string;
}

// ─── Messaging ──────────────────────────────────────────────

export interface Conversation {
  id: string;
  type: 'direct' | 'group';
  name?: string;
  avatarUrl?: string;
  participants: ProfileSummary[];
  lastMessage?: MessagePreview;
  unreadCount: number;
  updatedAt: string;
}

export interface MessagePreview {
  content: string;
  senderName: string;
  sentAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  sender: ProfileSummary;
  content: string;
  type: 'text' | 'image' | 'file' | 'voice' | 'system';
  media?: MediaItem;
  replyTo?: Message;
  isDeleted: boolean;
  createdAt: string;
}

// ─── Groups ─────────────────────────────────────────────────

export type GroupPrivacy = 'PUBLIC' | 'PRIVATE' | 'INVITE_ONLY';

export interface Group {
  id: string;
  name: string;
  slug: string;
  description?: string;
  coverUrl?: string;
  privacy: GroupPrivacy;
  industry?: string;
  memberCount: number;
  isMember: boolean;
  myRole?: 'ADMIN' | 'MODERATOR' | 'MEMBER';
  createdAt: string;
}

export interface GroupEvent {
  id: string;
  groupId: string;
  title: string;
  description?: string;
  type: 'virtual' | 'in-person' | 'hybrid';
  location?: string;
  meetingUrl?: string;
  startTime: string;
  endTime: string;
  coverUrl?: string;
}

// ─── Notifications ──────────────────────────────────────────

export type NotificationType =
  | 'CONNECTION_REQUEST' | 'CONNECTION_ACCEPTED'
  | 'POST_LIKE' | 'POST_COMMENT' | 'MENTION'
  | 'JOB_ALERT' | 'ENDORSEMENT' | 'MESSAGE'
  | 'GROUP_INVITE' | 'PROFILE_VIEW' | 'SYSTEM';

export interface Notification {
  id: string;
  type: NotificationType;
  actorId?: string;
  actorName?: string;
  actorPhoto?: string;
  title: string;
  body?: string;
  actionUrl?: string;
  isRead: boolean;
  createdAt: string;
}

// ─── Learning ───────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  slug: string;
  description?: string;
  coverUrl?: string;
  instructorName: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  duration?: number;
  category?: string;
  tags: string[];
  isFree: boolean;
  enrollCount: number;
  rating?: number;
  isEnrolled: boolean;
  progress?: number;
}

// ─── Analytics ──────────────────────────────────────────────

export interface ProfileAnalytics {
  profileViews: number;
  profileViewsTrend: number; // percentage change
  searchAppearances: number;
  postImpressions: number;
  connectionGrowth: number;
  topViewerIndustries: { industry: string; count: number }[];
  weeklyViews: { date: string; count: number }[];
}

// ─── API Response Wrappers ──────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

// ─── WebSocket Events ───────────────────────────────────────

export interface WsEvents {
  'message:send': { conversationId: string; content: string; type: string };
  'message:typing': { conversationId: string; isTyping: boolean };
  'message:read': { conversationId: string; messageId: string };
  'message:new': { message: Message };
  'notification:new': { notification: Notification };
  'presence:update': { status: 'online' | 'away' | 'offline' };
  'presence:change': { userId: string; status: string };
}
