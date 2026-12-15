import { useAnecdoteActions } from "../store";

const AnecdoteForm = () => {
  const { addAnecdote } = useAnecdoteActions();

  const handleSubmit = (e) => {
    e.preventDefault();
    const content = e.target.anecdote.value;
    if (!content) return;
    addAnecdote(content);
    e.target.reset();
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
