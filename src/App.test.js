// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTSync title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTSync/i);
    expect(titleElement).toBeInTheDocument();
});
