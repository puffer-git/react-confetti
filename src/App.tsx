import React from 'react';
import { ConfettiProvider } from './providers/ConfettiContext';
import ConfettiButton from './components/ConfettiButton';
import { useCounter } from './hooks/useCounter';

const App: React.FC = () => {
  const { count, increment } = useCounter();

  return (
    <ConfettiProvider>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          padding: '40px',
          alignItems: 'center',
          minHeight: '100vh',
          justifyContent: 'center',
        }}
      >
        <h1 style={{ margin: 0, marginBottom: '20px' }}>Confetti Button Examples</h1>

        {/* Basic usage */}
        <ConfettiButton onClick={increment}>
          <span role="img" aria-label="react-emoji">
            ⚛️
          </span>{' '}
          Click me! ({count})
        </ConfettiButton>

        {/* Different variants */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <ConfettiButton variant="contained" color="primary">
            Contained Primary
          </ConfettiButton>
          <ConfettiButton variant="outlined" color="secondary">
            Outlined Secondary
          </ConfettiButton>
          <ConfettiButton variant="text" color="success">
            Text Success
          </ConfettiButton>
        </div>

        {/* Different colors */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <ConfettiButton variant="contained" color="error">
            Error
          </ConfettiButton>
          <ConfettiButton variant="contained" color="warning">
            Warning
          </ConfettiButton>
          <ConfettiButton variant="contained" color="info">
            Info
          </ConfettiButton>
        </div>

        {/* Different sizes */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <ConfettiButton size="small">Small</ConfettiButton>
          <ConfettiButton size="medium">Medium</ConfettiButton>
          <ConfettiButton size="large">Large</ConfettiButton>
        </div>

        {/* Custom confetti options */}
        <ConfettiButton
          variant="contained"
          color="primary"
          confettiOptions={{
            particleCount: 200,
            spread: 100,
            origin: { y: 0.5 },
          }}
        >
          Custom Confetti (200 particles)
        </ConfettiButton>

        {/* Full width */}
        <ConfettiButton variant="contained" color="primary" fullWidth style={{ maxWidth: '400px' }}>
          Full Width Button
        </ConfettiButton>

        {/* Disabled */}
        <ConfettiButton variant="contained" color="primary" disabled>
          Disabled Button
        </ConfettiButton>
      </div>
    </ConfettiProvider>
  );
};

export default App;
