import React from 'react'
import Login from '../pages/Login'
import { Outlet } from 'react-router'

const Auth = () => {
    return (
        <div>
            <Outlet />
        </div>
    )
}

export default Auth