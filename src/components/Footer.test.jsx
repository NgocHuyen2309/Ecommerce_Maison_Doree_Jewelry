import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer Component', () => {
  it('renders footer brand text and columns', () => {
    render(<Footer />);
    expect(screen.getByText(/Handcrafted gold jewelry/i)).toBeInTheDocument();
    expect(screen.getByText(/About This Website/i)).toBeInTheDocument();
  });
});
