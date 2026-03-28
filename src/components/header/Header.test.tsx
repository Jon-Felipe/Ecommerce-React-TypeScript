import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header Component', () => {
  it('renders the header component', () => {
    render(<Header />);

    expect(
      screen.getByRole('heading', { level: 3, name: /e-commerce/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });
});
