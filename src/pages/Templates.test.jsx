import React from 'react';
import { render, screen } from '@testing-library/react';
import Templates from './Templates';

describe('Templates Page', () => {
  it('renders Templates page title', () => {
    render(<Templates />);
    expect(screen.getByRole('heading', { name: /Free Templates/i })).toBeInTheDocument();
  });
});
