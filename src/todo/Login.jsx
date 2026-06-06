import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';

export default function Login() {

     const { setAuthenticated } = useContext(AuthContext);
  
        const [username, setUsername] = useState('');
        const [password, setPassword] = useState('');
        const [loginSuccess, setLoginSuccess] = useState(false);
        const [loginError, setLoginError] = useState(false);
        const navigate = useNavigate();

function handleLogin(e) {
    e.preventDefault();

    if(username==='admin' && password === '123') {
        setLoginSuccess(true);
        setLoginError(false);
        setAuthenticated(true);
        navigate(`/welcome/${username}`);
    }else {
        setAuthenticated(false);
        setLoginSuccess(false);
        setLoginError(true);
    }
    console.log('Username:', username);
    console.log('Password:', password);
}

    return(
        <div className="login page-panel">
            <section className="intro-panel">
                <span className="eyebrow">Simple planning</span>
                <h1>Organize your day with a cleaner todo desk.</h1>
                <p>Sign in to view your task list, keep priorities visible, and move through your work with less noise.</p>
            </section>
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Welcome back</h2>
                {loginSuccess && <div className="successMessage">Login successful!</div>}
                {loginError && <div className="errorMessage">Invalid username or password!</div>}
                <label>
                    Username
                    <input type="text" name="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                </label>
                <label>
                    Password
                    <input type="password" name="password" value={password} onChange={(e)=> setPassword(e.target.value)}/>
                </label>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
