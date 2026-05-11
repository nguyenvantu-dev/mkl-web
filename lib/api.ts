/**
 * API Client for ghtm backend services
 *
 * Endpoints:
 * - SSO API: Authentication (login, verify token)
 * - CMS API: Article CRUD operations
 */

const SSO_API = process.env.NEXT_PUBLIC_SSO_API || "http://localhost:8081";
const CMS_API = process.env.NEXT_PUBLIC_CMS_API || "http://localhost:8080";

// Token storage keys
const TOKEN_KEY = "ghtm_access_token";
const USER_KEY = "ghtm_user_data";

interface LoginResponse {
  code: number;
  message: string;
  data: {
    token: string;
    refresh_token: string;
    data: {
      id: number;
      username: string;
      full_name: string;
      postCode: string;
      postId: number;
      source: number;
    };
  };
}

// Internal user structure used by the app
export interface AppUser {
  accessToken: string;
  id: number;
  username: string;
  fullName: string;
  postCode: string;
  postId: number;
}

interface ApiResponse<T = unknown> {
  code?: number;
  message: string;
  data: T;
}

export interface ArticleData {
  id: number;
  title: string;
  slug: string;
  content: string;
  thumbnail: string;
  excerpt: string;
  author: string;
  published: boolean;
  articleType?: string;
  createdAt: string;
  updatedAt: string;
}

// Helper to transform API ArticleData to frontend Article type
export function toArticle(
  data: ArticleData,
): import("@/types/article").Article {
  return {
    id: data.id.toString(),
    title: data.title,
    slug: data.slug,
    content: data.content,
    thumbnail: data.thumbnail || "",
    excerpt: data.excerpt || "",
    author: data.author || "Admin",
    published: data.published,
    articleType: data.articleType as
      | import("@/types/article").ArticleType
      | undefined,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

// Helper to sort articles by newest first (highest ID first)
export function sortArticlesByNewest(
  articles: import("@/types/article").Article[],
): import("@/types/article").Article[] {
  return articles.sort(
    (a, b) => parseInt(b.id) - parseInt(a.id),
  );
}

interface ArticleListResponse {
  total: number;
  data: ArticleData[];
}

// ===================
// Token Management
// ===================

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token);
  }
}

export function removeStoredToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

export function getStoredUser(): AppUser | null {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function setStoredUser(user: AppUser): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

// ===================
// API Helpers
// ===================

async function apiRequest<T>(
  baseUrl: string,
  endpoint: string,
  options: RequestInit = {},
  requireAuth = true,
): Promise<T> {
  const token = getStoredToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (requireAuth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Add version query param (required by backend)
  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${baseUrl}${endpoint}${separator}version=1.0`;

  const response = await fetch(url, {
    ...options,
    headers,
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    if (response.status === 401) {
      removeStoredToken();
      throw new Error("Phiên đăng nhập đã hết hạn");
    }
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

// ===================
// SSO API
// ===================

export async function login(
  username: string,
  password: string,
): Promise<AppUser> {
  // Fake admin login for local development/testing
  if (username === "admin" && password === "admin") {
    // JWT payload: { sub: "1", username: "admin", exp: 9999999999 } — expires year 2286
    const fakeToken =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9" +
      ".eyJzdWIiOiIxIiwidXNlcm5hbWUiOiJhZG1pbiIsImV4cCI6OTk5OTk5OTk5OX0" +
      ".fake_signature_dev_only";
    const fakeUser: AppUser = {
      accessToken: fakeToken,
      id: 1,
      username: "admin",
      fullName: "Administrator",
      postCode: "HN001",
      postId: 1,
    };
    setStoredToken(fakeToken);
    setStoredUser(fakeUser);
    return fakeUser;
  }

  const response = await apiRequest<LoginResponse>(
    SSO_API,
    "/sso/cmsLogin",
    {
      method: "POST",
      body: JSON.stringify({ username, password }),
    },
    false,
  );

  const { token, data: userData } = response.data;

  if (token) {
    const appUser: AppUser = {
      accessToken: token,
      id: userData.id,
      username: userData.username,
      fullName: userData.full_name,
      postCode: userData.postCode,
      postId: userData.postId,
    };

    setStoredToken(token);
    setStoredUser(appUser);
    return appUser;
  }

  throw new Error("Không nhận được token từ server");
}

export async function verifyToken(): Promise<boolean> {
  const token = getStoredToken();
  if (!token) return false;

  try {
    // JWT uses base64url format, need to convert to base64 for atob()
    const parts = token.split(".");

    // Convert base64url to base64
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    // Add padding if needed
    const padding = base64.length % 4;
    if (padding) {
      base64 += '='.repeat(4 - padding);
    }

    const payload = JSON.parse(atob(base64));
    const expiry = payload.exp * 1000;

    // Check if token is expired
    if (Date.now() >= expiry) {
      removeStoredToken();
      return false;
    }

    return true;
  } catch {
    // If token format is invalid
    removeStoredToken();
    return false;
  }
}

export function logout(): void {
  removeStoredToken();
}

// ===================
// Article API
// ===================

export async function fetchArticles(
  page = 1,
  limit = 10,
  published?: boolean,
  articleType?: string,
  sortByNewest = true,
): Promise<ArticleListResponse> {
  let endpoint = `/article/list?token=${page}&limit=${limit}`;
  if (published !== undefined) {
    endpoint += `&published=${published}`;
  }
  if (articleType) {
    endpoint += `&articleType=${articleType}`;
  }
  if (sortByNewest) {
    endpoint += `&sort=id&order=desc`;
  }
  const response = await apiRequest<ApiResponse<ArticleListResponse>>(
    CMS_API,
    endpoint,
  );
  return response.data;
}

export async function fetchPublishedArticles(
  articleType?: string,
  sortByNewest = true,
): Promise<ArticleData[]> {
  let endpoint = "/article/list-published";
  const params: string[] = [];
  if (articleType) {
    params.push(`articleType=${articleType}`);
  }
  if (sortByNewest) {
    params.push(`sort=id&order=desc`);
  }
  if (params.length > 0) {
    endpoint += `?${params.join("&")}`;
  }
  const response = await apiRequest<ApiResponse<ArticleData[]>>(
    CMS_API,
    endpoint,
    { method: "GET" },
    false,
  );
  return response.data;
}

export async function fetchArticleById(id: number): Promise<ArticleData> {
  const response = await apiRequest<ApiResponse<ArticleData>>(
    CMS_API,
    `/article/${id}`,
  );
  return response.data;
}

export async function fetchArticleBySlug(slug: string): Promise<ArticleData> {
  const response = await apiRequest<ApiResponse<ArticleData>>(
    CMS_API,
    `/article/slug/${slug}`,
    { method: "GET" },
    false,
  );
  return response.data;
}

export async function createArticle(data: {
  title: string;
  content: string;
  thumbnail?: string;
  excerpt?: string;
  author?: string;
  published?: boolean;
  postId?: number;
}): Promise<ArticleData> {
  const response = await apiRequest<ApiResponse<ArticleData>>(
    CMS_API,
    "/article",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );
  return response.data;
}

export async function updateArticle(
  id: number,
  data: Partial<{
    title: string;
    content: string;
    thumbnail: string;
    excerpt: string;
    author: string;
    published: boolean;
  }>,
): Promise<ArticleData> {
  const response = await apiRequest<ApiResponse<ArticleData>>(
    CMS_API,
    `/article/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
  return response.data;
}

export async function deleteArticle(id: number): Promise<boolean> {
  const response = await apiRequest<ApiResponse<boolean>>(
    CMS_API,
    `/article/${id}`,
    {
      method: "DELETE",
    },
  );
  return response.data;
}
