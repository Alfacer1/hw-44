import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Level3 = () => {
  const { users, theme } = useContext(AppContext);
  const style = {
    padding: '10px',
    border: '1px solid #ccc',
    backgroundColor: theme === 'dark' ? '#333' : '#f0f0f0',
    color: theme === 'dark' ? 'white' : 'black',
  };

  return (
    <div style={style}>
      <h4>Компонент Level 3 (Споживач)</h4>
      <p>Поточна тема: **{theme}**</p>
      <h5>Список глобальних користувачів (без пропсів):</h5>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Level3;