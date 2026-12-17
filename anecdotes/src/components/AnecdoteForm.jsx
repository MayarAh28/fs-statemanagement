import { useNotificationActions } from "../notification-store";
import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
  const { addAnecdote } = useAnecdoteActions();
  const { setNotification } = useNotificationActions();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const content = e.target.anecdote.value;
    if (!content) return;
    try {
      await addAnecdote(content);
      setNotification(`You added ${content} successfully`);
      e.target.reset();
    } catch (error) {
      setNotification(`Failed to add ${content}, ERROR: ${error.message}`);
    }
  };
  return (
    <>
      <h2>create new</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input data-testid="new" name="anecdote" />
        </div>
        <button>create</button>
      </form>
    </>
  );
};

export default AnecdoteForm;
