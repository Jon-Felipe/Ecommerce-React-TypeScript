import { Outlet } from 'react-router';

// components
import Header from '../header/Header';
import Footer from '../footer/Footer';

function MainLayout() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1'>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
