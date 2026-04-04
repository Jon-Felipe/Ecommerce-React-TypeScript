import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { useDispatch } from 'react-redux';

// extras
import { products } from '../utils/constants';
import { addToCart } from '../features/cart/cartSlice';
import type { CartItem } from '../utils/types';

function Product() {
  const [selectedQuantity, setSelectedQuantity] = useState<number>(1);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColour, setSelectedColour] = useState<string>('');

  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();

  const product = products.find((product) => product.id.toString() === id);

  function handleOnAddToCart() {
    const cartItem: CartItem = {
      id: product?.id.toString() || '',
      name: product?.name || '',
      price: product?.price || 0,
      quantity: selectedQuantity,
      size: selectedSize,
      colour: selectedColour,
    };

    if (!selectedSize || !selectedColour) {
      alert('Please select a size and colour');
    } else {
      dispatch(addToCart(cartItem));
    }
  }

  return (
    <div className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
      <p className='text-sm mb-6 text-gray-500'>
        <Link to='/products' className='hover:underline text-indigo-500'>
          &larr; Back to Product
        </Link>
      </p>

      <section className='flex flex-col md:flex-row gap-8'>
        <div className='flex-1'>
          <img
            src={product?.images[0]}
            alt={product?.name}
            className='w-full h-full object-cover rounded-lg shadow'
          />
        </div>

        <div className='flex-1 flex flex-col'>
          <h1 className='text-3xl font-bold mb-2'>{product?.name}</h1>
          <p className='text-gray-500 mb-2'>{product?.brand}</p>

          {product?.rating && (
            <div className='text-yellow-400 mb-4'>
              {'★'.repeat(Math.floor(product.rating)) +
                '☆'.repeat(5 - Math.floor(product.rating))}
            </div>
          )}

          <p className='text-indigo-500 font-bold text-2xl mb-4'>
            ${product?.price}
          </p>

          {!product?.inStock && (
            <span className='bg-red-500 text-white px-3 py-1 rounded mb-4 inline-block'>
              Out of Stock
            </span>
          )}

          {product?.sizes && product.sizes.length > 0 && (
            <div className='mb-4'>
              <label htmlFor='size' className='block text-gray-700 mb-1'>
                Size
              </label>
              <select
                name='size'
                id='size'
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className='border border-gray-300 rounded-lg px-3 py-2 w-full'
              >
                <option value='' disabled hidden>
                  Select Size
                </option>
                {product.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          )}

          {product?.colors && product.colors.length > 0 && (
            <div className='mb-4'>
              <label htmlFor='size' className='block text-gray-700 mb-1'>
                Colour
              </label>
              <select
                name='colour'
                id='colour'
                value={selectedColour}
                onChange={(e) => setSelectedColour(e.target.value)}
                className='border border-gray-300 rounded-lg px-3 py-2 w-full'
              >
                <option value='' disabled hidden>
                  Select Size
                </option>
                {product.colors.map((colour) => (
                  <option key={colour} value={colour}>
                    {colour}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className='flex items-center gap-4 mb-4'>
            <input
              id='quantity'
              type='number'
              name='quantity'
              value={selectedQuantity}
              min={1}
              onChange={(e) => setSelectedQuantity(+e.target.value)}
              className='border border-gray-300 rounded-lg px-3 py-2 w-20'
            />
            <button
              disabled={!product?.inStock}
              className={`px-6 py-3 rounded-lg text-white font-semibold transition ${
                product?.inStock
                  ? 'bg-indigo-500 hover:bg-indigo-600 cursor-pointer'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
              onClick={handleOnAddToCart}
            >
              Add to Cart
            </button>
          </div>

          <p className='text-gray-700'>{product?.description}</p>
        </div>
      </section>
    </div>
  );
}

export default Product;
