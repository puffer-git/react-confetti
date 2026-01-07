import React, { useRef, useState } from 'react';
import ConfettiButton from './components/ConfettiButton/ConfettiButton';

const App = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(c => c + 1)
  };

  return (
    <ConfettiButton onClick={handleClick}>
      <span role="img" aria-label="react-emoji">⚛️</span> {count}
    </ConfettiButton>
  );
}


export default App;