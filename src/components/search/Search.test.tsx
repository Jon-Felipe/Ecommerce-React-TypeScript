import { vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import Search from './Search';

describe('Search Component', () => {
  it('renders the Search component', () => {
    render(
      <Search
        name='search'
        value='search'
        onChange={vi.fn()}
        onClear={vi.fn()}
      />,
    );

    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('should call onChange when user types', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Search
        name='search'
        value='value'
        onChange={handleChange}
        onClear={vi.fn()}
      />,
    );

    const searchInput = screen.getByRole('textbox');
    await user.type(searchInput, 'test');

    expect(handleChange).toHaveBeenCalled();
  });

  it('should call onClear when user clicks clear button', async () => {
    const user = userEvent.setup();
    const handleClear = vi.fn();

    render(
      <Search
        name='search'
        value='value'
        onChange={vi.fn()}
        onClear={handleClear}
      />,
    );

    const searchInput = screen.getByRole('textbox');
    await user.type(searchInput, 'test');

    const clearButton = screen.getByRole('button', { name: /x/i });
    await user.click(clearButton);

    expect(handleClear).toHaveBeenCalled();
  });
});
