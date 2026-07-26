import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord PropPulse', () => {
  render(<App />);
  expect(screen.getAllByText(/PropPulse/i).length).toBeGreaterThan(0);
});
