import { useEffect } from "react";

/**
 * Custom hook to detect clicks outside a ref
 * @param {React.RefObject} ref - element ref
 * @param {Function} callback - function to run on outside click
 */
function useClickOutside(ref, callback) {
  useEffect(() => {
    function handleClick(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback(); // trigger callback if clicked outside
      }
    }

    // Listen for click events
    document.addEventListener("mousedown", handleClick);

    // Cleanup listener on unmount
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [ref, callback]);
}

export default useClickOutside;
