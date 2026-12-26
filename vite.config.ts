import {defineConfig} from 'vite'

const local = {host:'127.0.0.1', port:4189, strictPort:true}
export default defineConfig({
  base: './', server: local, preview: local,
  build: {target:'es2022'}
})
