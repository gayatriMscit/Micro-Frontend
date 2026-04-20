import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'webApp',
      filename: 'remoteEntry.js',
      exposes: {
        './WebApp': './src/WebApp.jsx',
        './Dashboard': './src/components/Dashboard.jsx',
        './UserList': './src/components/UserList.jsx',
        './ProductList': './src/components/ProductList.jsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5001,
    host: true,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
    fs: {
      allow: ['..']
    }
  },
  base: './',
  publicDir: 'dist',
})
