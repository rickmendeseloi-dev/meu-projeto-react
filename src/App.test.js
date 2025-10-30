import { render, screen } from '@testing-library/react';
import App from './App';

test('renders application header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Atividade Prática de React/i);
  expect(headerElement).toBeInTheDocument();
});
