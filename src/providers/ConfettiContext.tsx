import React, { createContext, useContext, useRef, ReactNode } from 'react';
import ReactCanvasConfetti from 'react-canvas-confetti';

// Type for confetti options (based on canvas-confetti library)
export interface ConfettiOptions {
  particleCount?: number;
  angle?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  drift?: number;
  ticks?: number;
  origin?: {
    x?: number;
    y?: number;
  };
  colors?: string[];
  shapes?: ('square' | 'circle')[];
  scalar?: number;
  zIndex?: number;
  disableForReducedMotion?: boolean;
}

// Type for the confetti instance function
type ConfettiInstance = (options?: ConfettiOptions) => void;

// Context type
interface ConfettiContextType {
  fireConfetti: (options?: ConfettiOptions) => void;
}

const ConfettiContext = createContext<ConfettiContextType | null>(null);

interface ConfettiProviderProps {
  children: ReactNode;
}

export const ConfettiProvider: React.FC<ConfettiProviderProps> = ({ children }) => {
  const confettiRef = useRef<ConfettiInstance | null>(null);

  const fireConfetti = (options: ConfettiOptions = {}) => {
    if (confettiRef.current) {
      confettiRef.current({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        ...options,
      });
    }
  };

  return (
    <ConfettiContext.Provider value={{ fireConfetti }}>
      {children}
      <ReactCanvasConfetti
        onInit={({ confetti }) => {
          confettiRef.current = confetti as ConfettiInstance;
        }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />
    </ConfettiContext.Provider>
  );
};

export const useConfetti = (): ConfettiContextType => {
  const context = useContext(ConfettiContext);
  if (!context) {
    throw new Error('useConfetti must be used within a ConfettiProvider');
  }
  return context;
};
