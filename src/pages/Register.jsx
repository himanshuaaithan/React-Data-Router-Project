import React from 'react'
import { Link, } from 'react-router'



const Register = () => {


    return (
        <div className='h-screen w-full bg-blue-400 flex justify-center items-center flex-col'>
            <div className='h-70 w-100 shadow-2xl '>

            </div>
            <p>alreaday hane an account <Link className='text-red-600' to='/auth/login'>login</Link></p>
        </div>
    )
}

export default Register