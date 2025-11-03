
import { useEffect, useState } from "react";


const useFetch = <T>(endpoint:string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN as string;
  const BASE_URL = "https://api.themoviedb.org/3";

  useEffect(() => {
    if(!endpoint) return;
    const fetchData = async () => {
      try {
        const response = await fetch(`${BASE_URL}${endpoint}`, {
          headers: {
            Authorization: `Bearer ${ACCESS_TOKEN}`,
            Accept: "application/json",
          },
        });
        console.log(response);

        if (!response.ok) throw new Error("Error in fetching data.");
        const jsonData:T= await response.json();
        console.log(jsonData);

        setData(jsonData);
        setError(null);
      } catch (error) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [ACCESS_TOKEN, endpoint]);
  return {data, loading, error};
};

export default useFetch;
