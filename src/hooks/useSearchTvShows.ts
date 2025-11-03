import React, { useEffect } from "react";
import { useState } from "react";

const useSearchTvShows = <T,>(searchQuery:string) => {
  const [data, setData] = useState<T|null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(false);

  const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN as string;
  const BASE_URL = "https://api.themoviedb.org/3";

  useEffect(() => {
    if(!searchQuery) return;
    const fetchTvShows = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${BASE_URL}/search/tv?query=${encodeURIComponent(
            searchQuery
          )}`,
          {
            headers: {
              Authorization: `Bearer ${ACCESS_TOKEN}`,
              Accept: "application/json",
            },
          }
        );
        console.log(response);

        if (!response.ok) throw new Error("Error in fetching data");
        const data:T = await response.json();
        console.log(data);

        setData(data);
        setError(null);
      } catch (error) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };
    fetchTvShows();
  }, [ACCESS_TOKEN, searchQuery]);
  return { data, error, loading };
};
export default useSearchTvShows;
