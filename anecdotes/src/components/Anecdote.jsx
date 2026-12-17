import { useNotificationActions } from "../notification-store";
import { useAnecdoteActions } from "../store";

const Anecdote = ({ anecdote }) => {
  const { vote, remove } = useAnecdoteActions();
  const { setNotification } = useNotificationActions();

  const handleVote = async () => {
    try {
      await vote(anecdote.id);
      setNotification(`You voted '${anecdote.content}'`);
    } catch (error) {
      setNotification(
        `Failed to vote for '${anecdote.content}', ERROR ${error.message}`
      );
    }
  };

  const handleRemove = async () => {
    try {
      await remove(anecdote.id);
      setNotification(`You deleted '${anecdote.content}'`);
    } catch (error) {
      setNotification(
        `Failed to delete '${anecdote.content}', ERROR ${error.message}`
      );
    }
  };

  return (
    <div>
      <div>{anecdote.content}</div>
      <div>
        has {anecdote.votes}
        <button onClick={handleVote}>vote</button>
        {anecdote.votes === 0 && <button onClick={handleRemove}>remove</button>}
      </div>
    </div>
  );
};

export default Anecdote;
