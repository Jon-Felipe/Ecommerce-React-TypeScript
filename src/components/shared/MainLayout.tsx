import { Outlet } from 'react-router';

// components
import Header from '../header/Header';

function MainLayout() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

export default MainLayout;
