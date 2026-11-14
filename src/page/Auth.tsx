import React from 'react'
import { Link } from 'react-router';

function Auth() {
    return (
        <>
            <div>Auth</div>
            <div>
                <nav>
                    <Link to="login">Login</Link>
                    <Link to="logout">Logout</Link>
                    <Link to="register">Register</Link>
                </nav>
            </div>
        </>
    );
}

export default Auth
