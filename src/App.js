import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { text: input, checked: false }]);
      setInput('');
    }
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].checked = !newTodos[index].checked;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const total = todos.length;
  const done = todos.filter(t => t.checked).length;

  return (
    <div className="App">
      <header style={{
        background: '#1a365d',
        color: 'white',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <h1>🏛️ TODO EIT ISEP</h1>
        <p>Ibrahima Tall - Gestionnaire de tâches</p>
      </header>

      <div style={{maxWidth: '600px', margin: '2rem auto', padding: '0 1rem'}}>
        <div style={{display: 'flex', gap: '1rem', marginBottom: '2rem'}}>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ex: Cours React EIT..."
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            style={{
              flex: 1,
              padding: '1rem',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1.1rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}
          />
          <button onClick={addTodo} style={{
            padding: '1rem 2rem',
            background: '#1a365d',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '1.1rem',
            cursor: 'pointer'
          }}>
            ➕ Ajouter
          </button>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          background: 'white',
          padding: '1rem 2rem',
          borderRadius: '10px',
          marginBottom: '2rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          fontWeight: 'bold',
          color: '#1a365d'
        }}>
          <span>Total: {total}</span>
          <span>Fait: {done}</span>
        </div>

        <div>
          {todos.map((todo, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: 'white',
              padding: '1.5rem',
              borderRadius: '10px',
              marginBottom: '1rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              opacity: todo.checked ? '0.7' : '1',
              background: todo.checked ? '#f0f0f0' : 'white'
            }}>
              <input 
                type="checkbox" 
                checked={todo.checked}
                onChange={() => toggleTodo(index)}
                style={{width: '20px', height: '20px', accentColor: '#1a365d'}}
              />
              <span style={{flex: 1, fontSize: '1.1rem', textDecoration: todo.checked ? 'line-through' : 'none'}}>
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(index)} style={{
                padding: '0.5rem 1rem',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
