import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ command, mode }) => {
  const isProduction = command === 'build' && mode === 'production'
  
  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // Library build configuration - only for production builds
    ...(isProduction && {
      build: {
        lib: {
          entry: path.resolve(__dirname, 'src/widget.tsx'),
          name: 'ChatbotWidget',
          fileName: 'widget',
          formats: ['umd', 'es'],
        },
        rollupOptions: {
          external: ['react', 'react-dom'],
          output: {
            globals: {
              react: 'React',
              'react-dom': 'ReactDOM',
            },
          },
        },
      },
    }),
    // Development server configuration
    server: {
      port: 3000,
      host: true, // Allow external connections
      open: true, // Automatically open browser
      proxy: {
        '/api': {
          target: 'http://localhost:3001',
          changeOrigin: true,
          secure: false,
        },
      },
    },
  }
})
