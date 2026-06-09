import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

describe('Header Component', () => {
  it('renders logo and navigation links', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    expect(screen.getByText(/Maison/i)).toBeInTheDocument();
    const collectionLinks = screen.getAllByText(/Collections/i);
    expect(collectionLinks.length).toBeGreaterThan(0);
    expect(collectionLinks[0]).toBeInTheDocument();
  });

  it('handles window scroll', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    const headerElement = container.querySelector('header');
    expect(headerElement).not.toHaveClass('scrolled');
    
    const originalScrollYDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
    try {
      Object.defineProperty(window, 'scrollY', { value: 100, writable: true, configurable: true });
      fireEvent.scroll(window);
      expect(headerElement).toHaveClass('scrolled');

      Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
      fireEvent.scroll(window);
      expect(headerElement).not.toHaveClass('scrolled');
    } finally {
      if (originalScrollYDescriptor) {
        Object.defineProperty(window, 'scrollY', originalScrollYDescriptor);
      } else {
        delete window.scrollY;
      }
    }
  });

  it('toggles mobile menu on button click', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    const mobileNav = container.querySelector('.mobile-nav');
    expect(mobileNav).not.toHaveClass('active');
    
    const toggleButton = screen.getByRole('button', { name: /Toggle menu/i });
    fireEvent.click(toggleButton);
    expect(mobileNav).toHaveClass('active');
    
    const closeButton = container.querySelector('.mobile-nav-close');
    fireEvent.click(closeButton);
    expect(mobileNav).not.toHaveClass('active');
  });
});
