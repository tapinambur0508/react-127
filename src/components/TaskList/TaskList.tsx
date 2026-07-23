import { Button, Checkbox } from "antd";

import { useDeleteTask, useUpdateTask } from "../../queries/task";

import type { Task } from "../../types/task";

import css from "./TaskList.module.css";

interface TaskListProps {
  tasks: Task[];
}

export default function TaskList({ tasks }: TaskListProps) {
  const deleteTaskM = useDeleteTask();
  const updateTaskM = useUpdateTask();

  const handleDelete = (taskId: Task["id"]) => {
    deleteTaskM.mutate(taskId, {
      onSuccess: () => null,
      onError: (error) => null,
    });
  };

  const handleComplete = (taskId: Task["id"], completed: boolean) => {
    updateTaskM.mutate([taskId, { completed }]);
  };

  return (
    <ul className={css.list}>
      {tasks.map((task) => (
        <li key={task.id} className={css.item}>
          <Checkbox
            checked={task.completed}
            disabled={
              updateTaskM.variables?.[0] === task.id && updateTaskM.isPending
            }
            onChange={(event) => handleComplete(task.id, event.target.checked)}
          />
          <span className={css.text}>{task.text}</span>
          <Button
            htmlType="button"
            color="danger"
            variant="outlined"
            loading={deleteTaskM.variables === task.id && deleteTaskM.isPending}
            onClick={() => handleDelete(task.id)}
          >
            Delete
          </Button>
        </li>
      ))}
    </ul>
  );
}
