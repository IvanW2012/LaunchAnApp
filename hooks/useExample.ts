import { useState, useEffect } from "react";

/**
 * Example custom hook demonstrating common patterns
 */
export function useExample(initialValue: string = "") {
  const [value, setValue] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Example effect logic
    if (value) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [value]);

  const updateValue = (newValue: string) => {
    setValue(newValue);
  };

  const reset = () => {
    setValue(initialValue);
  };

  return {
    value,
    isLoading,
    updateValue,
    reset,
  };
}
