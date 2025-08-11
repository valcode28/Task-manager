import React from 'react'
import { Link } from 'react-router-dom'

const LoginForm = () => {
  return (
    <section className='flex flex-col items-center justify-center min-h-screen'>
        <div className='shadow-sm shadow-[#333232] p-4 rounded-xl flex flex-col gap-y-4'>
            <section>
                <label className='text-black font-semibold'>Email</label>
                <input className='py-2 px-3 border border-[grey] w-full rounded-md' placeholder='Enter email' type='text'/>
            </section>
            <section>
                <label className='text-black font-semibold'>Password</label>
                <input  className='py-2 px-3 border border-[grey] w-full rounded-md' placeholder='Enter password' type='password' />
            </section>
            <section>
                <Link to='/dashboard'>
                <button className='bg-green-500 py-2 rounded-md text-white text-center w-full '>Login</button>
                </Link>
            </section>
            <p>Don't have an account <Link to='/register'><span className='font-bold text-black hover:text-green-500 transition duration-500 ease-in-out'>Register</span></Link></p>
        </div>
    </section>
  )
}

export default LoginForm