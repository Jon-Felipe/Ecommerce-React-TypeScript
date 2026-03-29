import { Route, Routes } from 'react-router';

// pages
import Home from './pages/Home';
import Products from './pages/Products';

// components
import MainLayout from './components/shared/MainLayout';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path='/products' element={<Products />} />
      </Route>
    </Routes>
  );
}

export default App;
