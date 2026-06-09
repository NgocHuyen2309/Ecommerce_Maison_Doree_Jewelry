import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  it('renders as a <button> by default', () => {
    render(<Button>Click me</Button>);
    const btn = screen.getByRole('button', { name: /click me/i });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveClass('btn-primary');
  });

  it('renders as an <a> tag when href is provided', () => {
    render(<Button href="#contact">Book Now</Button>);
    const link = screen.getByRole('link', { name: /book now/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '#contact');
    expect(link).toHaveClass('btn-primary');
  });

  it('applies btn-text class for text variant', () => {
    render(<Button variant="text" href="#story">Our Heritage</Button>);
    const link = screen.getByRole('link', { name: /our heritage/i });
    expect(link).toHaveClass('btn-text');
    expect(link).not.toHaveClass('btn-primary');
  });

  it('calls onClick handler when button is clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Submit</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('passes additional className prop', () => {
    render(<Button className="my-custom-class">Label</Button>);
    expect(screen.getByRole('button')).toHaveClass('my-custom-class');
  });
});
