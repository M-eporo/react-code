import React from 'react'
import { Outlet } from 'react-router'

function UserLayout() {
    return (
        <>
            <div>UserLayout</div>
            <Outlet/>
        </>
    )
}

export default UserLayout
