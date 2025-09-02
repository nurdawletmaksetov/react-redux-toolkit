import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from './slice/todoSlice';
import { toggleTheme } from './slice/themeSlice';

function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const theme = useSelector((state) => state.theme);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (text) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  }
  return (
    <>
      <div className={`app ${theme} body`}>
        <div className={`app ${theme} todo-left `}>
          <h1>Todo App</h1>
          <button onClick={handleToggleTheme}>
            Switch to {theme === "dark" ? "Light" : "Dark"} Mode
          </button>
          <input type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='Enter a todo'
          />
          <button onClick={handleAddTodo}>Add todo</button>
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>
                {todo.text}
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  Delete
                </button>
                <button onClick={() => dispatch(toggleTodo(todo.id))}>
                  Toggle
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className={`app ${theme} todo-right `}>
          <h2>
            Complete Todos
          </h2>
          <ul>
            {todos.filter(todo => todo.completed).map((todo) => (
              <li key={todo.id}>
                {todo.text}
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
