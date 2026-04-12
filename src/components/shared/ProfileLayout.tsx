import { Navigate, Outlet, NavLink, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { FiBox, FiMapPin, FiSettings, FiUser } from 'react-icons/fi';
import { logoutUser } from '../../features/user/userSlice';
import type { RootState } from '../../store';

function ProfileLayout() {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to='/login' replace />;
  }

  return (
    <div className='min-h-screen flex bg-slate-50'>
      <aside className='w-64 bg-white border-r p-6'>
        <h2 className='text-xl font-bold mb-6'>My Account</h2>

        <nav className='space-y-3'>
          <NavLink
            to=''
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition border-l-4 ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 border-transparent'
              }`
            }
          >
            <FiUser />
            Profile
          </NavLink>
          <NavLink
            to='orders'
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition border-l-4 ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 border-transparent'
              }`
            }
          >
            <FiBox />
            Orders
          </NavLink>
          <NavLink
            to='address'
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition border-l-4 ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 border-transparent'
              }`
            }
          >
            <FiMapPin />
            Address
          </NavLink>
          <NavLink
            to='settings'
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition border-l-4 ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 font-semibold border-indigo-500'
                  : 'text-slate-600 hover:bg-slate-100 border-transparent'
              }`
            }
          >
            <FiSettings />
            Settings
          </NavLink>
        </nav>
        <button
          onClick={() => {
            dispatch(logoutUser());
            navigate('/login');
          }}
          className='mt-6 w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 transition cursor-pointer'
        >
          Logout
        </button>
      </aside>

      <main className='flex-1 p-6 min-w-0'>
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
