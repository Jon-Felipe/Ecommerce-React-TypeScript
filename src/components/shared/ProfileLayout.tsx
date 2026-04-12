import { Navigate, Outlet, NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import { FiBox, FiMapPin, FiSettings, FiUser } from 'react-icons/fi';
import type { RootState } from '../../store';

function ProfileLayout() {
  const { user } = useSelector((state: RootState) => state.user);

  if (!user) {
    return <Navigate to='/login' replace />;
  }

  return (
    <div className='min-h-screen flex bg-slate-50'>
      <aside className='w-64 bg-white border-r p-6'>
        <p className='text-al font-bold mb-6'>My Account</p>

        <nav className='space-y-3'>
          <NavLink
            to='/profile'
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-l-4 border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <FiUser />
            Profile
          </NavLink>
          <NavLink
            to='/profile/orders'
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-l-4 border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <FiBox />
            Orders
          </NavLink>
          <NavLink
            to='/profile/address'
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-l-4 border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <FiMapPin />
            Address
          </NavLink>
          <NavLink
            to='/profile/settings'
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-l-4 border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <FiSettings />
            Settings
          </NavLink>
        </nav>
      </aside>

      <main className='flex-1 p-6'>
        <div className='mb-6'>
          <h1 className='text-2xl font-bold'>Welcome, {user.firstName}</h1>
          <p className='text-sm text-slate-500'>
            Manage your account details and orders
          </p>
        </div>
        <Outlet />
      </main>
    </div>
  );
}

export default ProfileLayout;
