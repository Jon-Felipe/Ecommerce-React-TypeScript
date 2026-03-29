import ProductFilters from '../components/product-filters/ProductFilters';
import ProductList from '../components/product-list/ProductList';

function Products() {
  return (
    <main className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
      <section className='mb-8'>
        <h2 className='text-3xl font-bold mb-6 text-gray-900'>
          Browse Products
        </h2>
      </section>

      <section className='flex flex-col md:flex-row gap-8'>
        <div className='md:w-1/4'>
          <ProductFilters />
        </div>
        <div className='md:w-3/4'>
          <ProductList />
        </div>
      </section>
    </main>
  );
}

export default Products;
