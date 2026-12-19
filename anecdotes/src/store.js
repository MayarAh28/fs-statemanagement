import { create } from "zustand";
import anecdoteService from "./services/anecdotes";

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: "",
  actions: {
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll();
      set(() => ({ anecdotes }));
    },
    vote: async (id) => {
      const anecdote = get().anecdotes.find((a) => a.id === id);
      const newAnecdote = { ...anecdote, votes: anecdote.votes + 1 };
      const updatedAnecdote = await anecdoteService.vote(id, newAnecdote);
      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id ? updatedAnecdote : anecdote
        ),
      }));
    },
    addAnecdote: async (content) => {
      const newAnecdote = { content, votes: 0 };
      const createdAnecdote = await anecdoteService.create(newAnecdote);
      set((state) => ({
        anecdotes: state.anecdotes.concat(createdAnecdote),
      }));
    },
    setFilter: (content) => set(() => ({ filter: content })),
    remove: async (id) => {
      await anecdoteService.remove(id);
      set((state) => ({
        anecdotes: state.anecdotes.filter((anecdote) => anecdote.id !== id),
      }));
    },
  },
}));

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes);
  const filter = useAnecdoteStore((state) => state.filter);

  return anecdotes.filter((anecdote) =>
    anecdote.content.toLowerCase().includes(filter.toLowerCase())
  );
};
export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions);
export default useAnecdoteStore;
