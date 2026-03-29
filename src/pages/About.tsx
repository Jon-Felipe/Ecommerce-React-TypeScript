function About() {
  return (
    <main className='max-w-7xl mx-auto px-4 md:px-6 py-12'>
      <section className='bg-indigo-50 rounded-xl p-10 mb-12 flex flex-col md:flex-row items-center gap-8'>
        <div className='flex-1'>
          <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            About Us
          </h1>
          <p className='text-lg text-gray-700 mb-6'>
            At our store, we believe in offering quality fashion that combines
            comfort, style, and sustainability. From everyday essentials to
            seasonal trends, our curated collection is designed to make you look
            and feel your best.
          </p>
        </div>

        <div className='flex-1'>
          <img
            src='https://images.unsplash.com/photo-1593998066526-65fcab3021a2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
            alt='About Us'
            className='w-full rounded-xl shadow-lg'
          />
        </div>
      </section>

      <section className='mb-12'>
        <h2 className='text-3xl font-bold mb-4 text-gray-900'>Our Story</h2>
        <p className='text-gray-700 leading-relaxed'>
          Founded in 2023, our brand started with a simple goal: to create
          timeless clothing that fits every lifestyle. We work closely with
          designers and manufacturers to ensure high-quality fabrics, ethical
          practices, and exceptional designs. Every piece in our collection
          reflects our dedication to detail and love for fashion.
        </p>
      </section>

      <section>
        <h2 className='text-3xl font-bold mb-4 text-gray-900'>Our Mission</h2>
        <p className='text-gray-700 leading-relaxed'>
          We aim to empower individuals through fashion by providing versatile,
          stylish, and sustainable options. Whether you’re dressing for work,
          leisure, or special occasions, we want you to feel confident,
          comfortable, and inspired.
        </p>
      </section>
    </main>
  );
}

export default About;
