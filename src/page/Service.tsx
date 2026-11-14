import React from 'react'
import { NavLink } from 'react-router'

function Service() {
    return (
        <div>
            <p>Service</p>
            <nav>
                <NavLink to="food">Food</NavLink>
                <NavLink to="nursing">Nursing</NavLink>
            </nav>
        </div>
    )
}

export default Service
