const baseUrl = "http://localhost:3001/anecdotes";

const getAll = async () => {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return await response.json();
};

const create = async (newAnecdote) => {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newAnecdote),
  });

  if (!response.ok) {
    throw new Error("Failed to create anecdote");
  }

  return await response.json();
};

const vote = async (id, newAnecdote) => {
  const response = await fetch(`${baseUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newAnecdote),
  });

  if (!response.ok) {
    throw new Error("Failed to vote");
  }

  return await response.json();
};

const remove = async(id)=>{
  const response = await fetch(`${baseUrl}/${id}`, {
    method: "DELETE"
  })

  if(!response.ok){
    throw new Error("Failed to delete anecdote")
  }
}

export default { getAll, create, vote, remove };
