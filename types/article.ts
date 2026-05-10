export type ArticleType = "MKL" | "INDUSTRY";

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnail: string;
  excerpt: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  published: boolean;
  articleType?: ArticleType;
}

export type ArticleFormData = Omit<
  Article,
  "id" | "createdAt" | "updatedAt" | "slug"
>;
