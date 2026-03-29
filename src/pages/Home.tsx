// components
import Hero from '../components/hero/Hero';
import ProductList from '../components/product-list/ProductList';

function Home() {
  return (
    <main>
      <Hero />
      <section className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
        <h2 className='text-3xl font-bold mb-8 text-gray-900'>
          Featured Products
        </h2>

        <ProductList />
      </section>
    </main>
  );
}

export default Home;
