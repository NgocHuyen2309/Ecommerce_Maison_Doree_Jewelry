import React from 'react';
import { render, screen } from '@testing-library/react';
import CollectionCard from './CollectionCard';

describe('CollectionCard Component', () => {
  const defaultProps = {
    name: 'Bridal',
    count: '24 pieces',
    image: 'images/maison-hero-03.jpg',
    alt: 'Bridal jewelry collection',
    href: '#collections',
  };

  it('renders collection name and piece count', () => {
    render(<CollectionCard {...defaultProps} />);
    expect(screen.getByText('Bridal')).toBeInTheDocument();
    expect(screen.getByText('24 pieces')).toBeInTheDocument();
  });

  it('renders the image with correct src and alt text', () => {
    render(<CollectionCard {...defaultProps} />);
    const img = screen.getByAltText('Bridal jewelry collection');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'images/maison-hero-03.jpg');
  });

  it('renders a link to the correct href', () => {
    render(<CollectionCard {...defaultProps} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#collections');
  });

  it('defaults href to "#" when not provided', () => {
    render(<CollectionCard name="Heritage" count="12 pieces" image="img.jpg" alt="Heritage" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#');
  });
});
