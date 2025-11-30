// Counter.tsx
import React from 'react';
import { useRecoilState } from 'recoil';
import { counterState } from './counterState';

const Counter: React.FC = () => {
  const [count, setCount] = useRecoilState(counterState);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(count + 5)}>Increment by 5</button>
    </div>
  );
};

export default Counter;
