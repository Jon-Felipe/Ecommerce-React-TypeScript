import { Navigate, Outlet } from 'react-router';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

function ProfileLayout() {
  const { user } = useSelector((state: RootState) => state.user);

  if (!user) {
    return <Navigate to='/login' replace />;
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='flex-1'>
        <Outlet />
      </main>
    </div>
  );
}

export default ProfileLayout;
