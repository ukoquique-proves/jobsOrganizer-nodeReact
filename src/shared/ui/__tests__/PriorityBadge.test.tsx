import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PriorityBadge from '../PriorityBadge';
import { vi } from 'vitest';

vi.mock('../../../utils/jobUtils', () => ({
  getPriorityColor: (_priority: string) => 'test-color',
}));

describe('PriorityBadge', () => {
  it('renders full variant with correct content and classes', () => {
    render(<PriorityBadge priority="high" />);
    const badge = screen.getByText('HIGH PRIORITY');

    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('test-color');
    expect(badge).toHaveClass('px-3', 'py-1');
  });

  it('renders short variant with correct content', () => {
    render(<PriorityBadge priority="low" variant="short" />);
    const badge = screen.getByText('L');

    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('test-color');
    expect(badge).toHaveClass('px-2', 'py-1');
  });

  it('applies custom className', () => {
    render(<PriorityBadge priority="medium" className="custom" />);
    const badge = screen.getByText('MEDIUM PRIORITY');

    expect(badge).toHaveClass('custom');
  });
});
