import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Emma Tech header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Emma Tech/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders electronics bazaar tagline', () => {
  render(<App />);
  const taglineElement = screen.getByText(/Bazar de Produtos Eletrônicos/i);
  expect(taglineElement).toBeInTheDocument();
});

test('renders product categories section', () => {
  render(<App />);
  const categoriesElement = screen.getByText(/Nossas Categorias/i);
  expect(categoriesElement).toBeInTheDocument();
});

test('renders differentials section', () => {
  render(<App />);
  const differentialsElement = screen.getByText(/Nossos Diferenciais/i);
  expect(differentialsElement).toBeInTheDocument();
});
