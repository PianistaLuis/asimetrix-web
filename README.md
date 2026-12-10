# Asimetrix Soluciones Tecnológicas, C.A. — Web Corporativa

Proyecto configurado con **Vite + React + Tailwind CSS**, listo para desplegar en **Vercel** o **Cloudflare Pages**.

## Paso único antes de subir o compilar
1. En el chat de Gemini, abre el visor de **`App.jsx`** y haz clic en la pestaña **Código** (o el botón de copiar).
2. Abre el archivo `src/App.jsx` de esta carpeta, borra su contenido temporal y pega el código completo.
3. Guarda el archivo.

## Opción 1: Subir a Vercel o Cloudflare Pages con GitHub (sin usar terminal)
1. Crea un repositorio nuevo en GitHub.
2. Sube todos los archivos y carpetas de este proyecto en la raíz del repositorio (`package.json`, `index.html`, `vite.config.js`, `vercel.json`, `src/`, `public/`).
3. En **Vercel** (`Add New -> Project`) o **Cloudflare Pages** (`Create -> Pages -> Connect to Git`), selecciona tu repositorio:
   - **Framework Preset:** `Vite`
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Haz clic en **Deploy**.

## Opción 2: Subida directa a Cloudflare Pages (Drag & Drop de carpeta `dist`)
Si tienes Node.js 20+ instalado en tu computadora:
```bash
npm install
npm run build
```
Luego entra en **Cloudflare -> Workers & Pages -> Create -> Pages -> Use direct upload** y arrastra la carpeta **`dist`** generada.
