import AnecdoteForm from "./components/AnecdoteForm";
import Notification from "./components/Notification";
import { useAnecdotes } from "./hooks/useAnecdotes";

const App = () => {
  const { vote } = useAnecdotes();


  const handleVote = (anecdote) => {
    vote(anecdote);
  };

  const { anecdotes, isError, isPending } = useAnecdotes();

  if (isError) {
    return <p>anecdote service not available due to problems in server</p>;
  }
  if (isPending) {
    return <p>loading...</p>;
  }

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
