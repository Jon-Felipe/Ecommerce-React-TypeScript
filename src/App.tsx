import { Route, Routes } from 'react-router';

// pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Product from './pages/Product';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Auth from './pages/Auth';

// components
import MainLayout from './components/shared/MainLayout';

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
        <Route path='/login' element={<Auth />} />
      </Route>
    </Routes>
  );
}

export default App;
