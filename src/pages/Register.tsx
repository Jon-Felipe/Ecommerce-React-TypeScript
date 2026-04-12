import React, { useState } from 'react';
import { Link } from 'react-router';

type RegisterForm = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function Register() {
  const [registerData, setRegisterData] = useState<RegisterForm>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  function handleRegisterChange(e: React.ChangeEvent<HTMLInputElement>) {
    const name = e.target.name as keyof RegisterForm;
    const value = e.target.value;

    setRegisterData((prevState) => {
      return { ...prevState, [name]: value };
    });
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-100 px-4'>
      <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg'>
        <h2 className='text-2xl font-bold text-center mb-6'>
          Create an Account 🚀
        </h2>

        <form className='space-y-4'>
          <div className='flex flex-col md:flex-row items-center gap-y-4 md:gap-x-2'>
            <input
              type='text'
              name='firstName'
              value={registerData.firstName}
              onChange={handleRegisterChange}
              placeholder='First Name'
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
              required
            />
            <input
              type='text'
              name='lastName'
              value={registerData.lastName}
              onChange={handleRegisterChange}
              placeholder='Last Name'
              className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
              required
            />
          </div>

          <input
            type='email'
            name='email'
            value={registerData.email}
            onChange={handleRegisterChange}
            placeholder='Email'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <input
            type='password'
            name='password'
            value={registerData.password}
            onChange={handleRegisterChange}
            placeholder='Password'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <input
            type='password'
            name='confirmPassword'
            value={registerData.confirmPassword}
            onChange={handleRegisterChange}
            placeholder='Confirm Password'
            className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none'
            required
          />

          <button
            type='submit'
            className='w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition cursor-pointer'
          >
            Sign Up
          </button>
        </form>

        <p className='text-sm text-center mt-6'>
          Already have an account?
          <Link
            to='/login'
            className='ml-2 text-indigo-600 font-medium hover:underline cursor-pointer'
          >
            Login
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

export default Register;
