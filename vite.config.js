// Vite yapılandırma dosyası — projenin build ve geliştirme ayarları burada
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()], // React JSX desteği için gerekli Vite eklentisi

  // base -> Custom domain kökten yayın yaptığı için '/' olmalı
  // (birbucukadanatemren.com özel alan adı kök dizinden yayın yapar)
  base: '/',

  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
})