import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('Home Page', () => {
  it('renders hero section correctly', () => {
    render(<Home />);
    expect(screen.getByText(/Where Gold/i)).toBeInTheDocument();
    expect(screen.getByText(/Artisan Gold Jewelry Since 1987/i)).toBeInTheDocument();
  });
});
