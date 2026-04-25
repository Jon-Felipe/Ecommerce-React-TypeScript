import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';

// extras
import type { User } from '../utils/types';
import { loginUser } from '../features/user/userSlice';
import { useFormInput } from '../hooks/useFormInput';

function Login() {
  const email = useFormInput('');
  const password = useFormInput('');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleOnSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const user: User = {
      id: 'u1',
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '+27 82 123 4567',
      role: 'customer',
      address: {
        street: '123 Main Street',
        city: 'Johannesburg',
        postalCode: '2000',
        country: 'South Africa',
      },
    };

    if (!email.value.trim() || !password.value.trim()) {
      return alert('Please provide an email and password');
    } else {
      dispatch(loginUser(user));
      navigate('/');
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-100 px-4'>
      <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg'>
        <h2 className='text-2xl font-bold text-center mb-6'>Welcome Back 👋</h2>

        <form onSubmit={handleOnSubmit} className='space-y-4'>
          <input
            type='email'
            name='email'
            value={email.value}
            onChange={email.onChange}
            placeholder='Email'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <input
            type='password'
            name='password'
            value={password.value}
            onChange={password.onChange}
            placeholder='Password'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <button
            type='submit'
            className='w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition cursor-pointer'
          >
            Login
          </button>
        </form>

        <p className='text-sm text-center mt-6'>
          Don't have an account?
          <Link
            to='/register'
            className='ml-2 text-indigo-600 font-medium hover:underline cursor-pointer'
          >
            Sign Up
          </Link>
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

export default Login;
