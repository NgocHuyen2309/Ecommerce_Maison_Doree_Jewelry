import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Layout from './Layout';

describe('Layout Component', () => {
  it('renders header, footer and children', () => {
    render(
      <MemoryRouter>
        <Layout>
          <div data-testid="child-content">Child Content</div>
        </Layout>
      </MemoryRouter>
    );
    expect(screen.getByTestId('child-content')).toBeInTheDocument();
    expect(screen.getByText(/Handcrafted gold jewelry/i)).toBeInTheDocument();
  });
});
