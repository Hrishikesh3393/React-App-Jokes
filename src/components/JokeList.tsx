import { useEffect, useState } from "react";
import "./JokeList.css";
type Joke = {
  categories: String[];
  id: number;
  content: string;
};

function JokeList() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    async function loadJokes() {
      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/randomjokes",
          { signal: controller.signal },
        );
        const data = await response.json();
        setJokes(data.data.data);
      } catch (error) {}
      return () => {
        controller.abort();
      };
    }
    loadJokes();
  }, []);
  return (
    <div className="facts-container">
      {jokes.map((joke) => (
        <div key={joke.id} className="fact-card">
          <h3 className="fact-id">Fact #{joke.id}</h3>

          {joke.categories.length > 0 && (
            <p className="fact-category">
              Category: {joke.categories.join(", ")}
            </p>
          )}

          <p className="fact-content">{joke.content}</p>
        </div>
      ))}
    </div>
  );
}

export default JokeList;
