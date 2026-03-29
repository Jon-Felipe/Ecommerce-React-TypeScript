import type React from 'react';
import { useState } from 'react';

// extras
import { categories, sizes, colours, brands } from '../../utils/constants';

function ProductFilters() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  function handleToggle(
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>,
  ) {
    if (selected.includes(value)) {
      setSelected(selected.filter((item) => item !== value));
    } else {
      setSelected([...selected, value]);
    }
  }

  return (
    <aside className='max-w-7xl mx-auto px-4 md:px-6 py-8'>
      <h3 className='text-2xl font-bold mb-4 text-gray-900'>Filters</h3>

      <div className='mb-6'>
        <h4 className='font-semibold mb-2'>Category</h4>
        <div className='flex flex-wrap gap-2'>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                handleToggle(
                  category,
                  selectedCategories,
                  setSelectedCategories,
                )
              }
              className={`px-3 py-1 rounded-full border cursor-pointer ${
                selectedCategories.includes(category)
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className='mb-6'>
        <h4 className='font-semibold mb-2'>Sizes</h4>
        <div className='flex flex-wrap gap-2'>
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() =>
                handleToggle(size, selectedSizes, setSelectedSizes)
              }
              className={`px-3 py-1 rounded-full border cursor-pointer ${
                selectedSizes.includes(size)
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className='mb-6'>
        <h4 className='font-semibold mb-2'>Colour</h4>
        <div className='flex flex-wrap gap-2'>
          {colours.map((colour) => (
            <button
              key={colour}
              onClick={() =>
                handleToggle(colour, selectedColours, setSelectedColours)
              }
              className={`px-3 py-1 rounded-full border cursor-pointer ${
                selectedColours.includes(colour)
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              {colour}
            </button>
          ))}
        </div>
      </div>

      <div className='mb-6'>
        <h4 className='font-semibold mb-2'>Brand</h4>
        <div className='flex flex-wrap gap-2'>
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() =>
                handleToggle(brand, selectedBrands, setSelectedBrands)
              }
              className={`px-3 py-1 rounded-full border cursor-pointer ${
                selectedBrands.includes(brand)
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white text-gray-700'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <button
        type='button'
        className='w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition cursor-pointer'
      >
        Apply Filters
      </button>
    </aside>
  );
}

export default ProductFilters;
