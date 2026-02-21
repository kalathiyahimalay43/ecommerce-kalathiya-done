import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    base: '/', // use '/ecommerce-website/' only if deploying to GitHub Pages
    plugins: [react()],
    server: {
        port: 5173,
        open: true,
    },
});
