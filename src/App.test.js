// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders RspecRasam title', () => {
    render(<App />);
    const titleElement = screen.getByText(/RspecRasam/i);
    expect(titleElement).toBeInTheDocument();
});
