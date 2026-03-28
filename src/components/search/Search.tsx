import React from 'react';

type SearchProps = {
  name: string;
  value: string;
  onChange: React.InputHTMLAttributes<HTMLInputElement>['onChange'];
  onClear: () => void;
};

function Search({ name, value, onChange, onClear }: SearchProps) {
  return (
    <div className='relative w-full max-w-md'>
      <span className='absolute left-3 top-1/2 -translate-y-1/2'>🔍</span>
      <input
        type='text'
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder='Search products...'
        className='w-full pl-10 pr-10 py-2.5 rounded-full border border-slate-300
                   text-sm text-slate-700 placeholder:text-slate-400
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                   shadow-sm hover:shadow-md transition-all duration-300'
      />

      {/* clear button */}
      {value && (
        <button
          type='button'
          onClick={onClear}
          className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition cursor-pointer'
        >
          X
        </button>
      )}
    </div>
  );
}

export default Search;
