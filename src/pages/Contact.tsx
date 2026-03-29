function Contact() {
  return (
    <main className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
      <section className='bg-indigo-50 rounded-xl p-10 mb-12 flex flex-col md:flex-row items-center gap-8'>
        <div className='flex-1'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            Get in Touch
          </h1>
          <p className='text-lg text-gray-700 mb-6'>
            We’d love to hear from you! Whether you have a question, feedback,
            or just want to say hello, send us a message and we’ll get back to
            you as soon as possible.
          </p>
        </div>

        <div className='flex-1'>
          <img
            src='https://images.unsplash.com/photo-1499159058454-75067059248a?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
            alt='Contact Us'
            className='w-full rounded-xl shadow-lg'
          />
        </div>
      </section>

      <section className='grid grid-cols-1 md:grid-cols-2 gap-12'>
        <div>
          <h2 className='text-3xl font-bold mb-4 text-gray-900'>
            Contact Information
          </h2>
          <p className='text-gray-700 mb-4'>
            Email:{' '}
            <a
              href='mailto:info@yourstore.com'
              className='text-indigo-500 hover:underline'
            >
              info@yourstore.com
            </a>
          </p>
          <p className='text-gray-700 mb-4'>
            Phone:{' '}
            <a
              href='tel:+1234567890'
              className='text-indigo-500 hover:underline'
            >
              +1 (234) 567-890
            </a>
          </p>
          <p className='text-gray-700'>
            Address: 123 Fashion Street, New York, NY, USA
          </p>
        </div>

        <div>
          <h2 className='text-3xl font-bold mb-4 text-gray-900'>
            Send Us a Message
          </h2>
          <form className='space-y-4'>
            <div>
              <label htmlFor='name' className='block text-gray-700 mb-1'>
                Name
              </label>
              <input
                type='text'
                id='name'
                placeholder='Your Name'
                className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none'
              />
            </div>

            <div>
              <label htmlFor='email' className='block text-gray-700 mb-1'>
                Email
              </label>
              <input
                type='email'
                id='email'
                placeholder='Your Email'
                className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none'
              />
            </div>

            <div>
              <label htmlFor='message' className='block text-gray-700 mb-1'>
                Message
              </label>
              <textarea
                id='message'
                placeholder='Your Message'
                rows={5}
                className='w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none'
              />
            </div>

            <button
              type='submit'
              className='bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg transition cursor-pointer'
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
