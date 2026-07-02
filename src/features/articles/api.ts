import { Article } from "./types";

const ARTICLES_URL = "https://jsonplaceholder.typicode.com/posts";

const isArticle = (value: unknown): value is Article => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const article = value as Record<string, unknown>;

  return (
    typeof article.userId === "number" &&
    typeof article.id === "number" &&
    typeof article.title === "string" &&
    typeof article.body === "string"
  );
};

/**
 * function to call the articles url
 * @returns list of articles
 */
export const fetchArticles = async (): Promise<Article[]> => {
  const response = await fetch(ARTICLES_URL, { method: "GET" });

  if (!response.ok) {
    throw new Error(`Failed to fetch articles: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isArticle)) {
    throw new Error("Invalid articles response");
  }

  return data;
};
