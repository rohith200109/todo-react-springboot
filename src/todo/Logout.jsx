import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from 'react-router-dom';
import '../css/components.css';
import { useContext, useEffect } from "react";
import { AuthContext } from './AuthContext';

export default function Logout(){
    const { setAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        setAuthenticated(false);
        const timer = setTimeout(() => {
            navigate('/login', { replace: true });
        }, 1200);

        return () => clearTimeout(timer);
    }, [navigate, setAuthenticated]);

    return (
        <div className="logout page-panel">
            <span className="eyebrow">Session ended</span>
            <h1>You have been logged out</h1>
            <p>Redirecting you to login...</p>
        </div>
    );
}
