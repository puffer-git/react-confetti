import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ConfettiProvider, useConfetti } from './ConfettiContext';

// Mock react-canvas-confetti
jest.mock('react-canvas-confetti');

// Test component that uses the hook
const TestComponent: React.FC = () => {
  const { fireConfetti } = useConfetti();

  return (
    <div>
      <button onClick={() => fireConfetti()}>Fire Confetti</button>
      <button
        onClick={() =>
          fireConfetti({
            particleCount: 200,
            spread: 100,
          })
        }
      >
        Fire Custom Confetti
      </button>
    </div>
  );
};

describe('ConfettiContext', () => {
  it('should render ConfettiProvider with children', () => {
    render(
      <ConfettiProvider>
        <div>Test Content</div>
      </ConfettiProvider>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render canvas element', () => {
    render(
      <ConfettiProvider>
        <div>Test</div>
      </ConfettiProvider>
    );

    expect(screen.getByTestId('confetti-canvas')).toBeInTheDocument();
  });

  it('should provide fireConfetti function through context', () => {
    render(
      <ConfettiProvider>
        <TestComponent />
      </ConfettiProvider>
    );

    const button = screen.getByText('Fire Confetti');
    expect(button).toBeInTheDocument();
  });

  it('should throw error when useConfetti is used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const TestComponentWithoutProvider = () => {
      useConfetti();
      return <div>Test</div>;
    };

    expect(() => {
      render(<TestComponentWithoutProvider />);
    }).toThrow('useConfetti must be used within a ConfettiProvider');

    consoleSpy.mockRestore();
  });

  it('should call fireConfetti when button is clicked', () => {
    render(
      <ConfettiProvider>
        <TestComponent />
      </ConfettiProvider>
    );

    const button = screen.getByText('Fire Confetti');
    expect(button).toBeInTheDocument();

    // Button should be clickable and not throw errors
    fireEvent.click(button);
    expect(button).toBeInTheDocument();
  });
});
