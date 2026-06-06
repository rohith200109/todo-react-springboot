import "bootstrap/dist/css/bootstrap.min.css";
import {useParams, Link } from 'react-router-dom';
import '../css/components.css';

export default function Welcome() {

    const { username } = useParams();

    return( 
        <div className="welcome page-panel">
            <span className="eyebrow">You are signed in</span>
            <h1>Welcome, {username}!</h1>
            <p>Your task board is ready with today's essentials.</p>
            <Link className="action-link" to="/todo-list">Go to Todo List</Link>
        </div>
    );
}
