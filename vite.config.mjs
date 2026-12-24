import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({define:{"process.env.NODE_ENV":JSON.stringify("production")},plugins:[tailwindcss()],build:{outDir:'static/landing',emptyOutDir:true,lib:{entry:'static/landing-src/main.jsx',formats:['es'],fileName:()=> 'landing.js',cssFileName:'landing'},minify:true}});
