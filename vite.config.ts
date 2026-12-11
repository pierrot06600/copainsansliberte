import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/copainsansliberte/',
})
```[cite: 2]

### 2. Vérifier votre fichier CSS principal (ex. `src/index.css`)

Assurez-vous que la première ligne de votre fichier CSS contient :

```css
@import "tailwindcss";
