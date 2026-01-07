import { useState } from 'react';

/**
 * Custom hook for managing a counter with increment functionality
 * @param initialValue - Initial counter value (default: 0)
 * @returns Object containing count value and increment handler
 */
export const useCounter = (initialValue: number = 0) => {
  const [count, setCount] = useState<number>(initialValue);

  const increment = (): void => {
    setCount((c) => c + 1);
  };

  return { count, increment };
};
