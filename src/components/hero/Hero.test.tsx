import { render, screen } from '@testing-library/react';
import Hero from './Hero';

describe('Hero Component', () => {
  it('renders the Hero component', () => {
    render(<Hero />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /spring collection is here!/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /featured product/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /shop now/i }),
    ).toBeInTheDocument();
  });
});
