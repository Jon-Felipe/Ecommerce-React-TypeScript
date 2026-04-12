import { useState } from 'react';
import { Link } from 'react-router';

function Auth() {
  const [isLogin, setIsLogin] = useState<boolean>(true);

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-100 px-4'>
      <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg'>
        <h2 className='text-2xl font-bold text-center mb-6'>
          {isLogin ? 'Welcome Back 👋' : 'Create an Account 🚀'}
        </h2>

        <form className='space-y-4'>
          {!isLogin && (
            <div className='flex flex-col md:flex-row items-center gap-y-4 md:gap-x-2'>
              <input
                type='text'
                name='firstName'
                placeholder='First Name'
                className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
                required
              />
              <input
                type='text'
                name='lastName'
                placeholder='Last Name'
                className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
                required
              />
            </div>
          )}

          <input
            type='email'
            name='email'
            placeholder='Email'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <input
            type='password'
            name='password'
            placeholder='Password'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <button
            type='submit'
            className='w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition'
          >
            {' '}
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p className='text-sm text-center mt-6'>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className='ml-2 text-indigo-600 font-medium hover:underline cursor-pointer'
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>

        <div className='text-center mt-4'>
          <Link to='/' className='text-xs text-slate-500 hover:underline'>
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Auth;
