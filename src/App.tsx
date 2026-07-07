import { useState } from "react";
import axios from "axios";

import SearchForm from "./components/SearchForm/SearchForm";
import ArticleList from "./components/ArticleList/ArticleList";

import type { Article } from "./types/article";

function App() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const handleSearch = async (topic: string) => {
    try {
      setArticles([]);
      setIsLoading(true);
      setIsError(false);

      const { data } = await axios.get<{ hits: Article[] }>(
        `https://hn.algolia.com/api/v1/search`,
        {
          params: {
            query: topic,
          },
        },
      );

      setArticles(data.hits);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1>Form</h1>

      <SearchForm onSearch={handleSearch} />
      {isLoading && <p>Loading...</p>}
      {isError && (
        <p style={{ color: "#ff0000" }}>Oops. Error happened on request</p>
      )}
      {articles.length > 0 && <ArticleList articles={articles} />}
    </>
  );
}

export default App;
