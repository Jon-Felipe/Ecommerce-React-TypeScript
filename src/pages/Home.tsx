// components
import Header from '../components/header/Header';
import Hero from '../components/hero/Hero';
import ProductCard from '../components/product-card/ProductCard';

// extras
import { products } from '../utils/constants';

function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <section className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
        <h2 className='text-3xl font-bold mb-8 text-gray-900'>
          Featured Products
        </h2>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
