import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio header', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /back to top/i })).toBeInTheDocument();
});