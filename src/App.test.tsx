import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('renders MLRIT Sports Hub navbar', () => {
  render(<App />);
  const navbarElement = screen.getByRole('navigation');
  expect(navbarElement).toBeInTheDocument();
  
  const brandElement = screen.getByText('MLRIT Sports Hub');
  expect(brandElement).toBeInTheDocument();
});