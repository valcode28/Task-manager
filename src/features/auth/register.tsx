
import { Link } from 'react-router-dom'

const RegisterForm = () => {
  return (
    <section className='flex flex-col items-center justify-center min-h-screen'>
        <div className='shadow-sm shadow-[grey] p-4 rounded-xl flex flex-col gap-y-4'>
            <section>
                <label className='text-black font-semibold'>Email</label>
                <input className='py-2 px-3 border border-[grey] w-full rounded-md' placeholder='Enter email' type='text'/>
            </section>
            <section>
                <label className='text-black font-semibold'>Password</label>
                <input  className='py-2 px-3 border border-[grey] w-full rounded-md' placeholder='Enter password' type='password' />
            </section>
            <section>
                <button className='bg-green-500 py-2 rounded-md text-white text-center w-full '>Register</button>
            </section>
            <p>Have an account already <Link to='/'><span className='font-bold text-black hover:text-green-500 transition duration-500 ease-in-out'>Login</span></Link></p>
        </div>
    </section>
  )
}

export default RegisterForm