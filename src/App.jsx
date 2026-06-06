import './App.css'
import TodoApp  from './todo/todoApp';
import { AuthProvider } from './todo/Authenticate';

function App() { return (
  <div className="App">
    <AuthProvider>
      <TodoApp />
    </AuthProvider>
  </div>
);
}

export default App
