import { screen, render } from '@testing-library/react';
import Footer from './Footer';

describe('Footer Component', () => {
  it('renders the Footer component', () => {
    render(<Footer />);

    expect(screen.getByText(/about us/i)).toBeInTheDocument();
    expect(screen.getByText(/quick links/i)).toBeInTheDocument();
    expect(screen.getByText(/customer service/i)).toBeInTheDocument();
    expect(screen.getByText(/contact & follow us/i)).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: /products/i })).toHaveAttribute(
      'href',
      '/products',
    );
    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute(
      'href',
      '/about',
    );
    expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute(
      'href',
      '/contact',
    );

    expect(screen.getByText(/shipping & returns/i)).toBeInTheDocument();
    expect(screen.getByText(/faq/i)).toBeInTheDocument();
    expect(screen.getByText(/terms & conditions/i)).toBeInTheDocument();
    expect(screen.getByText(/privacy policy/i)).toBeInTheDocument();

    const emailLink = screen.getByRole('link', { name: /info@yourstore.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:info@yourstore.com');

    expect(screen.getByText(/facebook/i)).toBeInTheDocument();
    expect(screen.getByText(/instagram/i)).toBeInTheDocument();
    expect(screen.getByText(/twitter/i)).toBeInTheDocument();

    const currentYear = new Date().getFullYear();
    expect(
      screen.getByText(new RegExp(`${currentYear} YourStore`, 'i')),
    ).toBeInTheDocument();
  });
});
