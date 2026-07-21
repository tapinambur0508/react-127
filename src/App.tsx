import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button, Spin } from "antd";
import TaskList from "./components/TaskList/TaskList";
import Modal from "./components/Modal/Modal";
import TaskForm from "./components/TaskForm/TaskForm";
import { getTasks } from "./services/taskService";
import css from "./App.module.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const tasksQ = useQuery({
    queryKey: ["tasks"],
    queryFn: () => getTasks(),
  });

  return (
    <div className={css.container}>
      <header className={css.header}>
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
