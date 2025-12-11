import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  // Function to add new todo
  const addTodo = () => {
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Function to delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Function to toggle complete status
  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  // Filter todos based on current filter
  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  };

  // Statistics
  const totalTodos = todos.length;
  const activeTodos = todos.filter(todo => !todo.completed).length;
  const completedTodos = todos.filter(todo => todo.completed).length;

  const filteredTodos = getFilteredTodos();

  return (
    <div className="todo-container">
      <h2>Todo List</h2>
      
      {/* Input Section */}
      <div className="todo-input-section">
        <input
          type="text"
          className="todo-input"
          placeholder="Tambahkan todo baru..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="add-button" onClick={addTodo}>
          Tambah
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="filter-section">
        <button
          className={filter === 'all' ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter('all')}
        >
          Semua ({totalTodos})
        </button>
        <button
          className={filter === 'active' ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter('active')}
        >
          Aktif ({activeTodos})
        </button>
        <button
          className={filter === 'completed' ? 'filter-button active' : 'filter-button'}
          onClick={() => setFilter('completed')}
        >
          Selesai ({completedTodos})
        </button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty-message">
            {filter === 'all' && 'Belum ada todo. Tambahkan todo baru!'}
            {filter === 'active' && 'Tidak ada todo aktif.'}
            {filter === 'completed' && 'Tidak ada todo yang selesai.'}
          </p>
        ) : (
          filteredTodos.map((todo) => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                />
                <span className="todo-text">{todo.text}</span>
              </div>
              <button
                className="delete-button"
                onClick={() => deleteTodo(todo.id)}
                title="Hapus todo"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;
