import { useState } from "react";
import { Button, Spin } from "antd";
import { useDebouncedCallback } from "use-debounce";

import TaskList from "./components/TaskList/TaskList";
import Modal from "./components/Modal/Modal";
import TaskForm from "./components/TaskForm/TaskForm";
import SearchBox from "./components/SearchBox/SearchBox";

import { useTasks } from "./queries/task";

import { useModalControl } from "./hooks/useModalControl";

import css from "./App.module.css";

function App() {
  const [search, setSearch] = useState("");

  const { isModalOpen, openModal, closeModal } = useModalControl();

  const tasksQ = useTasks(search);

  const handleSearch = useDebouncedCallback((search: string) => {
    setSearch(search);
  }, 1000);

  return (
    <div className={css.container}>
      <header className={css.header}>
        <SearchBox onSearch={handleSearch} />
        <Button htmlType="button" type="primary" onClick={openModal}>
          Create task
        </Button>
      </header>
      {tasksQ.isLoading && (
        <strong className={css.loading}>Loading tasks...</strong>
      )}
      {tasksQ.isError && (
        <strong className={css.error}>{tasksQ.error.message}</strong>
      )}
      {tasksQ.isSuccess && (
        <Spin description="Loading..." spinning={tasksQ.isFetching}>
          <TaskList tasks={tasksQ.data} />
        </Spin>
      )}
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <TaskForm onSuccess={closeModal} />
        </Modal>
      )}
    </div>
  );
}

export default App;
