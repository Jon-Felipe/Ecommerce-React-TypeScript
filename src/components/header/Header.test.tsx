import { MemoryRouter } from 'react-router';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../utils/testUtils';
import Header from './Header';

describe('Header Component', () => {
  it('renders the header component', () => {
    renderWithProviders(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 3, name: /e-commerce/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(4);
  });
});
