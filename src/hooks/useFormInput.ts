import React, { useState } from 'react';

export function useFormInput(initialValue: string) {
  const [value, setValue] = useState<string>(initialValue);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
  }

  function reset() {
    setValue(initialValue);
  }

  return {
    value,
    onChange,
    reset,
  };
}
