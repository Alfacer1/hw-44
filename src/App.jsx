import React, { useContext } from 'react';
import Level2 from './components/Level2';
import { AppContext } from './context/AppContext';

const App = () => {
  // Доступ до даних та функції з контексту
  const { theme, toggleTheme } = useContext(AppContext);

  // Налаштування стилів кореневого елемента відповідно до теми
  const rootStyle = {
    padding: '20px',
    minHeight: '100vh',
    backgroundColor: theme === 'dark' ? '#1c1c1c' : '#ffffff',
    color: theme === 'dark' ? '#e0e0e0' : '#1c1c1c',
    transition: 'background 0.3s',
  };

  return (
    <div style={rootStyle}>
      <h1>🌐 Компонент App (Level 1)</h1>
      <p>Поточна глобальна тема: **{theme.toUpperCase()}**</p>
      
      {/* Кнопка викликає функцію з контексту */}
      <button onClick={toggleTheme} style={{ padding: '10px', cursor: 'pointer' }}>
        Змінити тему на {theme === 'light' ? 'Dark' : 'Light'}
      </button>

      <hr style={{ margin: '20px 0' }}/>
      
      {/* Level 2 знаходиться всередині Level 1 */}
      <Level2 />
    </div>
  );
};

export default App;