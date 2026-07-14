import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

import { Alert, Pagination, Spin } from "antd";

import SearchForm from "./components/SearchForm/SearchForm";
import ArticleList from "./components/ArticleList/ArticleList";

import { fetchArticles } from "./services/articles";

function App() {
  const [topic, setTopic] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  const { data, error, isLoading, isSuccess, isFetching, isError } = useQuery({
    queryKey: ["articles", topic, page, pageSize],
    queryFn: () => fetchArticles(topic!, page, pageSize),
    enabled: topic !== null,
    placeholderData: keepPreviousData,
  });

  const handleSearch = (topic: string) => {
    setTopic(topic);
  };

  const handlePageChange = (page: number, pageSize: number) => {
    setPage(page);
    setPageSize(pageSize);
  };

  return (
    <>
      <h1>React Query</h1>

      <SearchForm onSearch={handleSearch} />
      {isLoading && <p>Loading...</p>}
      {isError && <Alert title={error.message} type="error" />}
      {isSuccess && (
        <>
          <Spin spinning={isFetching}>
            <ArticleList articles={data.hits} />
          </Spin>
          <Pagination
            current={page}
            total={data.nbHits}
            pageSize={pageSize}
            onChange={handlePageChange}
          />
        </>
      )}
    </>
  );
}

export default App;
