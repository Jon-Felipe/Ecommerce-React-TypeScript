import { Route, Routes } from 'react-router';

// pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Product from './pages/Product';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';

// components
import MainLayout from './components/shared/MainLayout';
import ProtectedRoute from './components/shared/ProtectedRoute';
import ProfileLayout from './components/shared/ProfileLayout';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/products/:id' element={<Product />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path='/checkout' element={<Checkout />} />

          <Route path='/profile' element={<ProfileLayout />}>
            <Route index element={<Profile />} />
            <Route path='orders' element={<Orders />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
