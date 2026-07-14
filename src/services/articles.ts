import axios from "axios";

import type { Article } from "../types/article";

export async function fetchArticles(
  topic: string,
  page: number,
  pageSize: number,
) {
  const { data } = await axios.get<{ hits: Article[]; nbHits: number }>(
    "https://hn.algolia.com/api/v1/search",
    {
      params: {
        query: topic,
        page: page - 1,
        hitsPerPage: pageSize,
      },
    },
  );

  return data;
}
