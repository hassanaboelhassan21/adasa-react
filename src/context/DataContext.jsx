import { createContext, useContext, useEffect, useState } from "react";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [data, setData] = useState({
    posts: [],
    categories: [],
    siteInfo: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the JSON once for the whole app
  useEffect(() => {
    fetch("/posts.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load posts");
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // The "count" inside the JSON is not accurate, so we calculate it from the posts
  const categoryStats = data.categories.map((c) => ({
    ...c,
    count: data.posts.filter((p) => p.category === c.name).length,
  }));

  return (
    <DataContext.Provider value={{ ...data, categoryStats, loading, error }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
