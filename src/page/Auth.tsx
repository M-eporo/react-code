import React from 'react'
import { Link } from 'react-router';

function Auth() {
    return (
        <>
            <div>Auth</div>
            <div>
                <ul>
                    <li><Link to="login">Login</Link></li>
                    <li><Link to="logout">Logout</Link></li>
                    <li><Link to="register">Register</Link></li>
                </ul>
            </div>
        </>
    );
}

export default Auth
