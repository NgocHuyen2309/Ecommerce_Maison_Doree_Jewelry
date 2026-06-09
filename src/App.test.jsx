import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App Component Routing', () => {
  it('renders Home component on initial route "/"', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/Where Gold/i)).toBeInTheDocument();
  });

  it('renders Templates component on "/Templates" route', () => {
    render(
      <MemoryRouter initialEntries={['/Templates']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /Free Templates/i })).toBeInTheDocument();
  });
});
