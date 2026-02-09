import React, { useState } from 'react'

const Login = () => {
  const [state, setState] = useState('Login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()
  }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        
        <p className='text-2xl font-semibold'>
          {state === 'SignUp' ? 'Create Account' : 'Login'}
        </p>

        <p>
          Please {state === 'SignUp' ? 'sign up' : 'log in'} to book appointment
        </p>

        {state === 'SignUp' && (
          <div className='w-full'>
            <p>Full Name</p>
            <input
              className='border border-gray-300 rounded w-full p-2'
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        <div className='w-full'>
          <p>Email</p>
          <input
            className='border border-gray-300 rounded w-full p-2'
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        <div className='w-full'>
          <p>Password</p>
          <input
            className='border border-gray-300 rounded w-full p-2'
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        <button className='w-full bg-sky-500 text-white py-2 rounded'>
          {state === 'SignUp' ? 'Create Account' : 'Login'}
        </button>

        <p className='text-center w-full'>
          {state === 'Login' ? "Don't have an account?" : "Already have an account?"}
          <span 
            onClick={() => setState(state === 'Login' ? 'SignUp' : 'Login')}
            className='text-sky-500 font-medium cursor-pointer ml-1'
          >
            {state === 'Login' ? 'Sign Up' : 'Login'}
          </span>
        </p>

      </div>
    </form>
  )
}

export default Login
