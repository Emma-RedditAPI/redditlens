export type RedditComment = {
  author: string;
  body: string;
  score: number;
};

export type RedditPost = {
  title: string;
  body: string;
  subreddit: string;
  url: string;
  score: number;
  numComments: number;
  author: string;
  created: string;
  topComments?: RedditComment[];
};

export type SearchOptions = {
  query: string;
  subreddits?: string[];
  limit?: number;
  period?: "day" | "week" | "month" | "year";
  comments?: boolean;
};
