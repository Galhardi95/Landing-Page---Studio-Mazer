import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Configuração do Vite: o plugin do React e o do Tailwind CSS.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Caminhos relativos: o site funciona em qualquer pasta/endereço
  base: './',
})
