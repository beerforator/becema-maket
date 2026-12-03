import {defineConfig} from 'vite';

export default defineConfig(({mode}) => ({
  base: mode === 'pages' ? '/becema-maket/' : '/',
  build: {outDir: mode === 'pages' ? 'docs' : 'dist'},
}));
