import { useAnecdotes } from "../store";
import Anecdote from "./Anecdote";

const AnecdoteList = () => {
  const anecdotes = useAnecdotes();
  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes);

  return (
    <ul>
      {sortedAnecdotes.map((anecdote) => (
        <Anecdote anecdote={anecdote} key={anecdote.id} />
      ))}
    </ul>
  );
};

export default AnecdoteList;
