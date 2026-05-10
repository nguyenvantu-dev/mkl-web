import { useState, useEffect, useCallback } from "react";
import type { Article, ArticleFormData } from "@/types/article";
import {
  fetchArticles,
  fetchPublishedArticles,
  fetchArticleBySlug,
  createArticle as apiCreateArticle,
  updateArticle as apiUpdateArticle,
  deleteArticle as apiDeleteArticle,
  sortArticlesByNewest,
} from "@/lib/api";

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all articles on mount
  const loadArticles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchArticles(1, 100);
      const mappedArticles: Article[] = response.data.map((item) => ({
        id: item.id.toString(),
        title: item.title,
        slug: item.slug,
        content: item.content,
        thumbnail: item.thumbnail || "",
        excerpt: item.excerpt || "",
        author: item.author || "",
        published: item.published,
        articleType: item.articleType as Article["articleType"],
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      }));
      // Sort by newest first
      setArticles(sortArticlesByNewest(mappedArticles));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Lỗi tải bài viết";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  const getArticle = useCallback(
    (slug: string): Article | undefined => {
      return articles.find((a) => a.slug === slug);
    },
    [articles],
  );

  const getArticleById = useCallback(
    (id: string): Article | undefined => {
      return articles.find((a) => a.id === id);
    },
    [articles],
  );

  const getPublishedArticles = useCallback((): Article[] => {
    return articles
      .filter((a) => a.published)
      .sort(
        (a, b) => parseInt(b.id) - parseInt(a.id),
      );
  }, [articles]);

  const createArticle = useCallback(
    async (data: ArticleFormData): Promise<Article | null> => {
      try {
        const result = await apiCreateArticle({
          title: data.title,
          content: data.content,
          thumbnail: data.thumbnail,
          excerpt: data.excerpt,
          author: data.author,
          published: data.published,
        });

        const newArticle: Article = {
          id: result.id.toString(),
          title: result.title,
          slug: result.slug,
          content: result.content,
          thumbnail: result.thumbnail || "",
          excerpt: result.excerpt || "",
          author: result.author || "",
          published: result.published,
          articleType: result.articleType as Article["articleType"],
          createdAt: result.createdAt,
          updatedAt: result.updatedAt,
        };

        setArticles((prev) => [...prev, newArticle]);
        return newArticle;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Lỗi tạo bài viết");
        return null;
      }
    },
    [],
  );

  const updateArticle = useCallback(
    async (
      id: string,
      data: Partial<ArticleFormData>,
    ): Promise<Article | null> => {
      try {
        const result = await apiUpdateArticle(parseInt(id), data);

        const updatedArticle: Article = {
          id: result.id.toString(),
          title: result.title,
          slug: result.slug,
          content: result.content,
          thumbnail: result.thumbnail || "",
          excerpt: result.excerpt || "",
          author: result.author || "",
          published: result.published,
          articleType: result.articleType as Article["articleType"],
          createdAt: result.createdAt,
          updatedAt: result.updatedAt,
        };

        setArticles((prev) =>
          prev.map((a) => (a.id === id ? updatedArticle : a)),
        );
        return updatedArticle;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Lỗi cập nhật bài viết");
        return null;
      }
    },
    [],
  );

  const deleteArticle = useCallback(async (id: string): Promise<boolean> => {
    try {
      await apiDeleteArticle(parseInt(id));
      setArticles((prev) => prev.filter((a) => a.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi xóa bài viết");
      return false;
    }
  }, []);

  const refreshArticles = useCallback(() => {
    loadArticles();
  }, [loadArticles]);

  return {
    articles,
    isLoading,
    error,
    getArticle,
    getArticleById,
    getPublishedArticles,
    createArticle,
    updateArticle,
    deleteArticle,
    refreshArticles,
  };
}

// Hook for public articles (no auth required)
export function usePublishedArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchPublishedArticles();
        const mapped: Article[] = data.map((item) => ({
          id: item.id.toString(),
          title: item.title,
          slug: item.slug,
          content: item.content,
          thumbnail: item.thumbnail || "",
          excerpt: item.excerpt || "",
          author: item.author || "",
          published: item.published,
          articleType: item.articleType as Article["articleType"],
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        }));
        // Sort by newest first
        setArticles(sortArticlesByNewest(mapped));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Lỗi tải bài viết");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const getBySlug = useCallback(
    async (slug: string): Promise<Article | null> => {
      try {
        const data = await fetchArticleBySlug(slug);
        return {
          id: data.id.toString(),
          title: data.title,
          slug: data.slug,
          content: data.content,
          thumbnail: data.thumbnail || "",
          excerpt: data.excerpt || "",
          author: data.author || "",
          published: data.published,
          articleType: data.articleType as Article["articleType"],
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
        };
      } catch {
        return null;
      }
    },
    [],
  );

  return { articles, isLoading, error, getBySlug };
}
