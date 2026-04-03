import { useState } from 'react';
import { Link } from 'react-router';
import { useDispatch } from 'react-redux';

// extras
import { addToCart } from '../../features/cart/cartSlice';
import type { CartItem, Product } from '../../utils/types';

type ProductProps = {
  product: Product;
};

function ProductCard({ product }: ProductProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColour, setSelectedColour] = useState<string>('');

  const dispatch = useDispatch();

  function handleAddToCart() {
    const cartItem: CartItem = {
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      quantity: 1,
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
    <div className='bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col'>
      <Link to={`/products/${product.id}`} className='group'>
        <div className='relative w-full aspect-300/432 overflow-hidden rounded-t-lg'>
          <img
            src={product.images[0]}
            alt={product.name}
            className='w-full h-full object-cover transition-transform duration-300 hover:scale-105'
          />
          {!product.inStock && (
            <span className='absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded'>
              Out of Stock
            </span>
          )}
        </div>
      </Link>

      <div className='p-4 flex flex-col flex-1'>
        <h3 className='text-lg font-semibold'>{product.name}</h3>
        <p className='text-sm text-gray-500'>{product.brand}</p>
        {product.rating && (
          <div className='text-yellow-400 mt-1'>
            {'★'.repeat(Math.floor(product.rating)) +
              '☆'.repeat(5 - Math.floor(product.rating))}
          </div>
        )}

        <p className='text-indigo-500 font-bold mt-2'>${product.price}</p>

        {product.sizes && (
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className='mt-2 border rounded p-1 text-sm cursor-pointer'
          >
            <option value='' disabled hidden>
              Select Size
            </option>
            {product.sizes.map((size) => (
              <option key={size} value={size}>
                Size: {size}
              </option>
            ))}
          </select>
        )}

        {product.colors && (
          <div className='flex gap-2 mt-2'>
            {product.colors.map((colour) => (
              <button
                key={colour}
                type='button'
                onClick={() => setSelectedColour(colour)}
                className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                  selectedColour === colour ? 'border-black' : 'border-gray-300'
                }`}
                style={{ backgroundColor: colour }}
              />
            ))}
          </div>
        )}

        <button
          disabled={!product.inStock}
          className={`mt-2 py-2 rounded-lg text-white font-semibold transition ${
            product.inStock
              ? 'bg-indigo-500 hover:bg-indigo-600 cursor-pointer'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
