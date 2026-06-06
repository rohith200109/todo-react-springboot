import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import '../css/components.css';
import TodoList from './TodoList';
import Login from './Login';
import Logout from './Logout';
import Welcome from './Welcome';
import { useContext } from "react";
import { AuthContext } from './AuthContext';

export default function TodoApp() {

           const { authenticated } = useContext(AuthContext);
    return(  
        <BrowserRouter>
            <div className="todo-shell">
                <header className="app-header">
                    <Link className="brand" to="/todo-list" aria-label="Todo App home">
                        <span className="brand-mark">T</span>
                        <span>Todo App</span>
                    </Link>
                    <nav className="app-nav" aria-label="Main navigation">
                        <Link to="/login">Login</Link>
                        {authenticated && <Link to="/welcome/admin">Welcome</Link>}
                        {authenticated && <Link to="/logout">Logout</Link>}
                        {authenticated && <Link to="/todo-list" className="nav-primary">Tasks</Link>}
                    </nav>
                </header>
                <main className="app-main">
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/logout" element={
                          <AuntenticatedRoute>
                            <Logout />
                          </AuntenticatedRoute>
                        } />
                    <Route path="/welcome/:username" element={
                        <AuntenticatedRoute>
                            <Welcome />
                        </AuntenticatedRoute>
                       
                        } />
                    <Route path='/todo-list' element={
                        <AuntenticatedRoute>
                            <TodoList />
                        </AuntenticatedRoute>
                        } />
                </Routes>            
                </main>
                <footer className="footer">
                    <p>&copy; 2023 Todo App. Plan clearly, finish calmly.</p>
                </footer>
            </div>
        </BrowserRouter>
    );
function AuntenticatedRoute({ children }) {
    console.log('Authenticated:', authenticated);
    if (authenticated) {
        return children;
    }

    return <Login />;
}





}










