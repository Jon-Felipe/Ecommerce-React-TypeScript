// extras
import type { Product } from '../../utils/types';

type ProductProps = {
  product: Product;
};

function ProductCard({ product }: ProductProps) {
  return (
    <div className='bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col'>
      <div className='"relative w-full aspect-300/432 overflow-hidden rounded-t-lg'>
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

        <button
          disabled={!product.inStock}
          className={`mt-auto py-2 rounded-lg text-white font-semibold transition ${
            product.inStock
              ? 'bg-indigo-500 hover:bg-indigo-600 cursor-pointer'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
