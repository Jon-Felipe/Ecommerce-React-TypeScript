import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';

// extras
import type { RootState } from '../store';
import { removeFromCart, toggleCartQuantity } from '../features/cart/cartSlice';
import { products } from '../utils/constants';

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart);

  return (
    <main className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
      <h1 className='text-3xl font-bold mb-8'>Your Cart</h1>
      {cart.items.length === 0 ? (
        <p className='text-gray-500'>Your cart is empty.</p>
      ) : (
        <div className='grid lg:grid-cols-3 gap-8'>
          <div className='lg:col-span-2 space-y-6'>
            {cart.items.map((item) => (
              <div
                key={item.id}
                className='flex gap-4 bg-white p-4 rounded-lg shadow'
              >
                <img
                  src={
                    products.find(
                      (product) => product.id.toString() === item.id,
                    )?.images[0]
                  }
                  alt={item.name}
                  className='w-24 h-24 object-cover rounded-md'
                />

                <div className='flex flex-col flex-1'>
                  <h2 className='font-semibold text-lg'>{item.name}</h2>

                  <p className='text-sm text-gray-500'>
                    Size: {item.size} | Colour: {item.colour}
                  </p>

                  <p className='text-indigo-500 font-bold mt-1'>
                    ${item.price}
                  </p>

                  <div className='flex items-center gap-2 mt-3'>
                    <button
                      onClick={() => {
                        dispatch(
                          toggleCartQuantity({
                            id: item.id,
                            action: 'decrease',
                          }),
                        );
                      }}
                      className='px-2 py-1 bg-gray-200 rounded'
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => {
                        dispatch(
                          toggleCartQuantity({
                            id: item.id,
                            action: 'increase',
                          }),
                        );
                      }}
                      className='px-2 py-1 bg-gray-200 rounded'
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className='text-red-500 text-sm cursor-pointer'
                  onClick={() =>
                    dispatch(removeFromCart({ id: item.id.toString() }))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className='bg-white p-6 rounded-lg shadow h-fit'>
            <h2 className='text-xl font-semibold mb-4'>Order Summary</h2>

            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <span>Subtotal</span>
                <span>${cart.totalPrice.toFixed(2)}</span>
              </div>

              <div className='flex justify-between'>
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>

            <Link
              to='/checkout'
              className='block w-full mt-6 text-center bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition'
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}

export default Cart;
