import React from 'react';
import Level3 from './Level3';

const Level2 = () => {
  return (
    <div style={{ padding: '15px', border: '2px dashed gray', margin: '10px 0' }}>
      <h3>Компонент Level 2</h3>
      <p>Я не отримую props.</p>
      <Level3 />
    </div>
  );
};

export default Level2;