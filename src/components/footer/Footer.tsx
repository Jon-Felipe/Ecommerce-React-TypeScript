function Footer() {
  return (
    <footer className='bg-gray-900 text-gray-300 py-12'>
      <div className='max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8'>
        <div>
          <h3 className='text-white font-bold text-lg mb-4'>About Us</h3>
          <p className='text-gray-400 text-sm'>
            We offer stylish, quality fashion for every lifestyle. Shop our
            curated collection of clothing, shoes, and accessories.
          </p>
        </div>

        <div>
          <h3 className='text-white font-bold text-lg mb-4'>Quick Links</h3>
          <ul className='space-y-2 text-gray-400 text-sm'>
            <li>
              <a href='/' className='hover:text-white transition'>
                Home
              </a>
            </li>
            <li>
              <a href='/products' className='hover:text-white transition'>
                Products
              </a>
            </li>
            <li>
              <a href='/about' className='hover:text-white transition'>
                About
              </a>
            </li>
            <li>
              <a href='/contact' className='hover:text-white transition'>
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className='text-white font-bold text-lg mb-4'>
            Customer Service
          </h3>
          <ul className='space-y-2 text-gray-400 text-sm'>
            <li>
              <a href='#' className='hover:text-white transition'>
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                FAQ
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href='#' className='hover:text-white transition'>
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className='text-white font-bold text-lg mb-4'>
            Contact & Follow Us
          </h3>
          <p className='text-gray-400 text-sm mb-4'>
            Email:{' '}
            <a href='mailto:info@yourstore.com' className='hover:text-white'>
              info@yourstore.com
            </a>
          </p>
          <div className='flex space-x-4'>
            <a href='#' className='hover:text-white transition'>
              Facebook
            </a>
            <a href='#' className='hover:text-white transition'>
              Instagram
            </a>
            <a href='#' className='hover:text-white transition'>
              Twitter
            </a>
          </div>
        </div>
      </div>

      <div className='border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm'>
        &copy; {new Date().getFullYear()} YourStore. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
