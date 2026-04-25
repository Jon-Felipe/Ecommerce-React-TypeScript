import { useSelector } from 'react-redux';
import type { RootState } from '../store';

// extras
import type { CartItem } from '../utils/types';
import { useFormInput } from '../hooks/useFormInput';

const mockCart: CartItem[] = [
  {
    id: 1,
    name: 'Slim Fit Jeans',
    price: 59.99,
    quantity: 3,
    size: 'M',
    colour: 'red',
  },
];

function Checkout() {
  const { user } = useSelector((state: RootState) => state.user);

  const firstName = useFormInput(user?.firstName || '');
  const lastName = useFormInput(user?.lastName || '');
  const email = useFormInput(user?.email || '');
  const street = useFormInput(user?.address.street || '');
  const city = useFormInput(user?.address.city || '');
  const country = useFormInput(user?.address.country || '');
  const postalCode = useFormInput(user?.address.postalCode || '');

  const cardName = useFormInput('');
  const cardNumber = useFormInput('');
  const cardExpiry = useFormInput('');
  const cardCvv = useFormInput('');

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h1 className='text-2xl font-semibold mb-6'>Checkout</h1>

      <form className='grid md:grid-cols-3 gap-6'>
        <div className='md:col-span-2 space-y-6'>
          <div className='border rounded-xl p-6 shadow-sm'>
            <h2 className='text-lg font-medium mb-4'>Shipping Information</h2>

            <div className='grid md:grid-cols-2 gap-4'>
              <input
                type='text'
                name='firstName'
                value={firstName.value}
                onChange={firstName.onChange}
                placeholder='First Name'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
              <input
                type='text'
                name='lastName'
                value={lastName.value}
                onChange={lastName.onChange}
                placeholder='Last Name'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
            </div>

            <input
              type='email'
              name='email'
              value={email.value}
              onChange={email.onChange}
              placeholder='Email'
              className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-4'
              required
            />
            <input
              type='text'
              name='address'
              value={street.value}
              onChange={street.onChange}
              placeholder='Address'
              className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-4'
              required
            />

            <div className='grid md:grid-cols-3 gap-4 mt-4'>
              <input
                type='text'
                name='city'
                value={city.value}
                onChange={city.onChange}
                placeholder='City'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
              <input
                type='text'
                name='country'
                value={country.value}
                onChange={country.onChange}
                placeholder='Country'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
              <input
                type='text'
                name='postalCode'
                value={postalCode.value}
                onChange={postalCode.onChange}
                placeholder='Postal Code'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
            </div>
          </div>

          <div className='border rounded-xl p-6 shadow-sm'>
            <h2 className='text-lg font-medium mb-4'>Payment Details</h2>

            <input
              type='text'
              name='cardName'
              value={cardName.value}
              onChange={cardName.onChange}
              placeholder='Name on Card'
              className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
              required
            />
            <input
              type='text'
              name='cardNumber'
              value={cardNumber.value}
              onChange={cardNumber.onChange}
              placeholder='Card Number'
              className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 mt-4'
              required
            />

            <div className='grid grid-cols-2 gap-4 mt-4'>
              <input
                type='text'
                name='expiry'
                value={cardExpiry.value}
                onChange={cardExpiry.onChange}
                placeholder='MM/YY'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
              <input
                type='number'
                name='cvv'
                value={cardCvv.value}
                onChange={cardCvv.onChange}
                placeholder='CVV'
                className='border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500'
                required
              />
            </div>
          </div>
        </div>

        <div className='border rounded-xl p-6 shadow-sm h-fit'>
          <h2 className='text-lg font-medium mb-4'>Order Summary</h2>

          <div className='space-y-3'>
            {mockCart.map((item) => (
              <div key={item.id} className='flex justify-between text-sm'>
                <div>
                  <p>
                    {item.name} x {item.quantity}
                  </p>
                  <p className='text-gray-500 text-xs'>
                    Size: {item.size} | Colour: {item.colour}
                  </p>
                </div>

                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className='border-t my-4' />

          <div className='flex justify-between font-medium'>
            <span>Subtotal</span>
            <span>$45.99</span>
          </div>

          <div className='flex justify-between text-sm mt-2'>
            <span>Shipping</span>
            <span className='text-green-600'>Free</span>
          </div>

          <button
            type='submit'
            className='mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition cursor-pointer'
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}

export default Checkout;
