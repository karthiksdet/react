import { useState, useEffect } from "react";

/**
 * Custom hook to fetch data dynamically
 * @param {string} url - API endpoint
 * @param {any} dependencies - dependencies array for dynamic fetch
 */
function useFetch(url, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return; // skip fetch if URL is empty

    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function: cancel fetch if component unmounts
    return () => controller.abort();
  }, dependencies); // dependencies array enables dynamic fetching

  return { data, loading, error };
}

export default useFetch;
