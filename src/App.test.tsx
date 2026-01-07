import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Mock react-canvas-confetti
jest.mock('react-canvas-confetti');

describe('App', () => {
  it('should render the app title', () => {
    render(<App />);
    expect(screen.getByText('Confetti Button Examples')).toBeInTheDocument();
  });

  it('should render multiple confetti buttons', () => {
    render(<App />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('should increment counter when main button is clicked', () => {
    render(<App />);
    const mainButton = screen.getByText(/Click me!/);

    expect(mainButton).toBeInTheDocument();
    expect(screen.getByText(/\(0\)/)).toBeInTheDocument();

    fireEvent.click(mainButton);
    expect(screen.getByText(/\(1\)/)).toBeInTheDocument();

    fireEvent.click(mainButton);
    expect(screen.getByText(/\(2\)/)).toBeInTheDocument();
  });

  it('should render different button variants', () => {
    render(<App />);
    expect(screen.getByText('Contained Primary')).toBeInTheDocument();
    expect(screen.getByText('Outlined Secondary')).toBeInTheDocument();
    expect(screen.getByText('Text Success')).toBeInTheDocument();
  });

  it('should render different button colors', () => {
    render(<App />);
    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.getByText('Warning')).toBeInTheDocument();
    expect(screen.getByText('Info')).toBeInTheDocument();
  });

  it('should render different button sizes', () => {
    render(<App />);
    expect(screen.getByText('Small')).toBeInTheDocument();
    expect(screen.getByText('Medium')).toBeInTheDocument();
    expect(screen.getByText('Large')).toBeInTheDocument();
  });

  it('should render custom confetti button', () => {
    render(<App />);
    expect(screen.getByText('Custom Confetti (200 particles)')).toBeInTheDocument();
  });

  it('should render full width button', () => {
    render(<App />);
    expect(screen.getByText('Full Width Button')).toBeInTheDocument();
  });

  it('should render disabled button', () => {
    render(<App />);
    const disabledButton = screen.getByText('Disabled Button');
    expect(disabledButton).toBeDisabled();
  });

  it('should render confetti canvas', () => {
    render(<App />);
    expect(screen.getByTestId('confetti-canvas')).toBeInTheDocument();
  });
});
