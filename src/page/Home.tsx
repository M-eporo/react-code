import { Link, NavLink } from 'react-router'

export default function Home() {

    return (
        <div>
            <p>Home</p>
            <div>
                <nav>
                    <NavLink to="service">Service</NavLink>
                    <NavLink to="user">User</NavLink>
                    <Link to="auth">Auth</Link>
                </nav>

            </div>
        </div>
    )
}
