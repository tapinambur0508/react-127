import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { getTasks, deleteTask, updateTask } from "../services/taskService";

export function useTasks(search: string) {
  return useQuery({
    queryKey: ["tasks", search],
    queryFn: () => getTasks(search),
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });
}
