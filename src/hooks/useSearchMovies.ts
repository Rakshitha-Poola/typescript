import React from "react";
import { useState, useEffect } from "react";



const useSearchMovies = <T>(searchQuery: string):{data:T|null, error:Error|null, loading:boolean} => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN as string;
  const BASE_URL = "https://api.themoviedb.org/3";

  useEffect(() => {
    if(!searchQuery.trim()) return;
    const fetchQuery = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${BASE_URL}/search/movie?query=${encodeURIComponent(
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
        if (!response.ok) throw new Error("Error in searching movie");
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
    fetchQuery();
  }, [ACCESS_TOKEN, searchQuery]);
  return { data, error, loading };
};

export default useSearchMovies;
