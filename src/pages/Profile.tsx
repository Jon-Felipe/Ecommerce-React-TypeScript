import { useSelector } from 'react-redux';
import type { RootState } from '../store';

function Profile() {
  const { user } = useSelector((state: RootState) => state.user);

  return (
    <div className='space-y-6 sm:space-y-8'>
      <div className='bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition'>
        <h2 className='text-xl font-semibold mb-4'>Personal Information</h2>

        <div className='space-y-3 text-sm'>
          <InfoRow label='First Name: ' value={user?.firstName} />
          <InfoRow label='Last Name: ' value={user?.lastName} />
          <InfoRow label='Email: ' value={user?.email} />
          <InfoRow
            label='Phone Number: '
            value={user?.phoneNumber ?? 'Not provided'}
          />
        </div>

        <button className='mt-4 px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition cursor-pointer'>
          Edit Profile
        </button>
      </div>

      {user?.address && (
        <div className='bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition'>
          <h2 className='text-xl font-semibold mb-4'>My Address</h2>

          <div className='text-sm space-y-2'>
            <p>{user.address.street}</p>
            <p>
              {user.address.city}, {user.address.postalCode}
            </p>
            <p>{user.address.country}</p>
          </div>
        </div>
      )}

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4'>
        <div className='bg-white p-4 rounded-xl border text-center hover:shadow-md transition'>
          <p className='text-2xl font-bold'>0</p>
          <p className='text-sm text-slate-500'>Orders</p>
        </div>

        <div className='bg-white p-4 rounded-xl border text-center hover:shadow-md transition'>
          <p className='text-2xl font-bold'>0</p>
          <p className='text-sm text-slate-500'>Wishlist Items</p>
        </div>

        <div className='bg-white p-4 rounded-xl border text-center hover:shadow-md transition'>
          <p className='text-2xl font-bold'>0</p>
          <p className='text-sm text-slate-500'>Total Spent</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <span className='text-slate-500'>{label}</span>
      <span className='font-medium sm:text-right wrap-break-words'>
        {value}
      </span>
    </div>
  );
}
