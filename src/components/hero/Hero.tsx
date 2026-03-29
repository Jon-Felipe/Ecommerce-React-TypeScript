import { Link } from 'react-router';

// extras
import heroImage from '../../assets/hero-product.jpg';

function Hero() {
  return (
    <section className='relative bg-indigo-50'>
      <div className='max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-8'>
        <div className='flex-1'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            Spring Collection is Here!
          </h1>
          <p className='text-lg text-gray-700 mb-6'>
            Fresh styles for your wardrobe. Explore now and get free shipping on
            orders over $50.
          </p>
          <Link
            to='/products'
            className='px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition cursor-pointer'
          >
            Shop Now
          </Link>
        </div>

        <div className='flex-1'>
          <img
            src={heroImage}
            alt='Featured Product'
            className='w-full rounded-xl shadow-lg'
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
