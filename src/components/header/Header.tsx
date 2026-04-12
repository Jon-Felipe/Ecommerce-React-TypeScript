import { useState } from 'react';
import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { FiLogIn, FiUser, FiShoppingCart } from 'react-icons/fi';
import type { RootState } from '../../store';

// components
import Search from '../search/Search';

// extras
import { navLinks } from '../../utils/constants';

function Header() {
  const [search, setSearch] = useState<string>('');

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const { user } = useSelector((state: RootState) => state.user);

  return (
    <header className='sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-slate-200 shadow-sm'>
      <div className='max-w-7xl mx-auto flex flex-wrap md:flex-nowrap items-center justify-between px-4 md:px-6 py-4 gap-4'>
        <h3 className='text-2xl font-bold bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent tracking-tight shrink-0'>
          E-commerce
        </h3>
        <div className='flex-1 min-w-0'>
          <Search
            name='search'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch('')}
          />
        </div>
        <nav className='hidden md:flex items-center gap-x-8 text-sm font-medium text-slate-700 shrink-0'>
          <ul className='flex items-center gap-x-8'>
            {navLinks.map((link) => (
              <li
                key={link.id}
                className='relative group transition duration-300'
              >
                <Link
                  to={link.url}
                  className='cursor-pointer hover:text-indigo-600 transition-colors duration-300'
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='flex items-center gap-5 shrink-0'>
          {user === null ? (
            <Link
              to='/login'
              className='text-slate-700 hover:text-indigo-600 transition text-xl'
            >
              <FiLogIn />
            </Link>
          ) : (
            <Link
              to='/profile'
              className='text-slate-700 hover:text-indigo-600 transition text-xl'
            >
              <FiUser />
            </Link>
          )}

          <Link
            to='/cart'
            className='relative cursor-pointer text-slate-700 hover:text-indigo-600 transition'
          >
            <FiShoppingCart />
            <span className='absolute -top-2 -right-2 bg-indigo-500 text-white text-xs px-1.5 rounded-full'>
              {cartItems.length}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
