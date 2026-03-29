import { MemoryRouter } from 'react-router';
import { render, screen } from '@testing-library/react';
import Hero from './Hero';

const HeroWrapper = () => {
  return (
    <MemoryRouter>
      <Hero />
    </MemoryRouter>
  );
};

describe('Hero Component', () => {
  it('renders the Hero component', () => {
    render(<HeroWrapper />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /spring collection is here!/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /featured product/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /shop now/i })).toBeInTheDocument();
  });
});
