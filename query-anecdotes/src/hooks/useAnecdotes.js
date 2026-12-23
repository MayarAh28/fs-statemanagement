import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createAnecdote, getAll, updateAnecdote } from "../requests";
import useNotification from "./useNotifications";

export const useAnecdotes = () => {
  const queryClient = useQueryClient();

  const { handleSetNotification } = useNotification();

  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: getAll,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(["anecdotes"]);
      queryClient.setQueryData(["anecdotes"], anecdotes.concat(newAnecdote));
      handleSetNotification(`anecdote '${newAnecdote.content}' created`);
    },
    onError: (error) => {
      handleSetNotification(error.message);
    },
  });

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (anecdote) => {
      queryClient.invalidateQueries({ queryKey: ["anecdotes"] });
      handleSetNotification(`anecdote '${anecdote.content}' voted`);
    },
  });

  return {
    anecdotes: result.data,
    isError: result.isError,
    isPending: result.isPending,
    addAnecdote: (content) => newAnecdoteMutation.mutate({ content, votes: 0 }),
    vote: (anecdote) =>
      updateAnecdoteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 }),
  };
};
