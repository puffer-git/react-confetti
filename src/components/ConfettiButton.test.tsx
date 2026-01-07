import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ConfettiButton from './ConfettiButton';
import { ConfettiProvider } from '../providers/ConfettiContext';

// Mock react-canvas-confetti
jest.mock('react-canvas-confetti');

const renderWithProvider = (component: React.ReactElement) => {
  return render(<ConfettiProvider>{component}</ConfettiProvider>);
};

describe('ConfettiButton', () => {
  it('should render button with children', () => {
    renderWithProvider(<ConfettiButton>Click me</ConfettiButton>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should render button with default props', () => {
    renderWithProvider(<ConfettiButton>Test</ConfettiButton>);
    const button = screen.getByText('Test');
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    renderWithProvider(<ConfettiButton onClick={handleClick}>Click</ConfettiButton>);

    const button = screen.getByText('Click');
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be disabled when disabled prop is true', () => {
    renderWithProvider(<ConfettiButton disabled>Disabled</ConfettiButton>);
    const button = screen.getByText('Disabled');
    expect(button).toBeDisabled();
  });

  it('should not call onClick when disabled', () => {
    const handleClick = jest.fn();
    renderWithProvider(
      <ConfettiButton onClick={handleClick} disabled>
        Disabled
      </ConfettiButton>
    );

    const button = screen.getByText('Disabled');
    fireEvent.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('should apply variant styles', () => {
    renderWithProvider(
      <ConfettiButton variant="contained" color="primary">
        Contained
      </ConfettiButton>
    );
    const button = screen.getByText('Contained');
    expect(button).toBeInTheDocument();
  });

  it('should apply different variants', () => {
    const { rerender } = renderWithProvider(
      <ConfettiButton variant="contained">Contained</ConfettiButton>
    );
    expect(screen.getByText('Contained')).toBeInTheDocument();

    rerender(
      <ConfettiProvider>
        <ConfettiButton variant="outlined">Outlined</ConfettiButton>
      </ConfettiProvider>
    );
    expect(screen.getByText('Outlined')).toBeInTheDocument();

    rerender(
      <ConfettiProvider>
        <ConfettiButton variant="text">Text</ConfettiButton>
      </ConfettiProvider>
    );
    expect(screen.getByText('Text')).toBeInTheDocument();
  });

  it('should apply different colors', () => {
    const colors: Array<'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = [
      'primary',
      'secondary',
      'success',
      'error',
      'warning',
      'info',
    ];

    colors.forEach((color) => {
      const { unmount } = renderWithProvider(
        <ConfettiButton color={color}>{color}</ConfettiButton>
      );
      expect(screen.getByText(color)).toBeInTheDocument();
      unmount();
    });
  });

  it('should apply different sizes', () => {
    const sizes: Array<'small' | 'medium' | 'large'> = ['small', 'medium', 'large'];

    sizes.forEach((size) => {
      const { unmount } = renderWithProvider(<ConfettiButton size={size}>{size}</ConfettiButton>);
      expect(screen.getByText(size)).toBeInTheDocument();
      unmount();
    });
  });

  it('should apply fullWidth style when fullWidth is true', () => {
    renderWithProvider(<ConfettiButton fullWidth>Full Width</ConfettiButton>);
    const button = screen.getByText('Full Width');
    expect(button).toHaveStyle({ width: '100%' });
  });

  it('should apply custom className', () => {
    renderWithProvider(<ConfettiButton className="custom-class">Custom</ConfettiButton>);
    const button = screen.getByText('Custom');
    expect(button).toHaveClass('custom-class');
  });

  it('should apply custom style', () => {
    renderWithProvider(<ConfettiButton style={{ marginTop: '20px' }}>Styled</ConfettiButton>);
    const button = screen.getByText('Styled');
    expect(button).toHaveStyle({ marginTop: '20px' });
  });

  it('should apply custom sx styles', () => {
    renderWithProvider(<ConfettiButton sx={{ padding: '20px' }}>SX Styled</ConfettiButton>);
    const button = screen.getByText('SX Styled');
    expect(button).toBeInTheDocument();
  });

  it('should pass through other HTML button attributes', () => {
    renderWithProvider(
      <ConfettiButton data-testid="custom-button" aria-label="Custom button">
        Test
      </ConfettiButton>
    );
    const button = screen.getByTestId('custom-button');
    expect(button).toHaveAttribute('aria-label', 'Custom button');
  });

  it('should handle hover state', () => {
    renderWithProvider(<ConfettiButton>Hover Test</ConfettiButton>);
    const button = screen.getByText('Hover Test');

    fireEvent.mouseEnter(button);
    expect(button).toBeInTheDocument();

    fireEvent.mouseLeave(button);
    expect(button).toBeInTheDocument();
  });

  it('should throw error when used outside ConfettiProvider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<ConfettiButton>Test</ConfettiButton>);
    }).toThrow();

    consoleSpy.mockRestore();
  });
});
