import { useQuery } from "@tanstack/react-query";
import { getAll } from "../requests";

export const useAnecdotes = () => {
  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: getAll,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  return {
    anecdotes: result.data,
    isError: result.isError,
    isPending: result.isPending,
  };
};
