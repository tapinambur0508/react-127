import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Checkbox } from "antd";
import type { Task } from "../../types/task";
import css from "./TaskList.module.css";

import { deleteTask, updateTask } from "../../services/taskService";

interface TaskListProps {
  tasks: Task[];
}

export default function TaskList({ tasks }: TaskListProps) {
  const queryClient = useQueryClient();

  const deleteTaskM = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const updateTaskM = useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const handleDelete = (taskId: Task["id"]) => {
    deleteTaskM.mutate(taskId);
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
