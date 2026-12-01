# La Salamanca — Escuela de Danza y Arte Colores de Mi Tierra

Sitio web de presentación del espectáculo **La Salamanca**, preparado con React + Vite y listo para desplegar en Vercel.

## Requisitos
- Node.js 20 o superior (versión LTS recomendada).
- npm (se instala junto con Node.js).

## Ejecutar en Windows, macOS o Linux
1. Descomprime `la-salamanca-web.zip`.
2. Abre la carpeta `la-salamanca-web` en Visual Studio Code.
3. Abre Terminal → Nueva terminal.
4. Ejecuta:

```bash
npm install
npm run dev
```

5. Abre la dirección que indique Vite, normalmente `http://localhost:5173`.

## Crear la versión de producción
```bash
npm run build
npm run preview
```
La carpeta final de publicación será `dist/`.

## Publicar en Vercel
1. Sube la carpeta del proyecto a un repositorio de GitHub.
2. Entra a https://vercel.com e importa ese repositorio.
3. Vercel detectará Vite. Si solicita datos, utiliza:
   - Framework: Vite
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Pulsa Deploy. Vercel entregará una URL pública que podrás convertir en QR.

## Dónde editar la información
- `src/config/site.config.js`: nombre de la institución, fecha, hora, lugar, dirección, precio, WhatsApp y enlaces del evento.
- `src/data/program.data.js`: cuadros del programa.
- `src/data/participants.data.js`: invitados.
- `src/data/workshops.data.js`: talleres.
- `src/data/gallery.data.js`: galería de la academia.
- `src/data/videos.data.js`: videos de invitación.

## Cambiar todos los colores desde un solo lugar
Edita únicamente `src/styles/colors.css`. Las variables CSS de ese archivo controlan la paleta global del sitio.

## Reemplazar o agregar fotografías
Coloca las imágenes en `public/images/` y actualiza la ruta correspondiente en el archivo de datos. Se recomienda WebP para fotografías y PNG para logos con transparencia.

Para sumar un invitado sin fotografía, agrega su nombre, rol e iniciales en `participants.data.js`; la tarjeta tipográfica se mostrará sin dejar un recuadro vacío. Si no hay contacto, no aparecerá un botón de contacto inventado.

## Videos
Los tres videos proporcionados se incluyen convertidos a MP4 para reproducirse en navegadores modernos. Sus rutas y títulos están en `src/data/videos.data.js`.

## Información publicada
- Evento: 1 de diciembre de 2026, 19:30.
- Lugar: Teatro Achá.
- Dirección indicada: Av. España entre Bolívar y Heroínas.
- Entrada: Bs 50; venta en el Teatro Achá.
- WhatsApp institucional: 73345869.
- Consultas y compra: botón que abre WhatsApp con un mensaje preparado.

## Importante
- Las fechas, horarios y lugares de los talleres están indicados como “por confirmar”, tal como se informó.
- La galería posterior del espectáculo está preparada para incorporar las fotos después de la presentación.
- No se publican las voces en off, diálogos ni indicaciones internas del guion.
- No se inventaron redes sociales, correos, biografías ni contactos de los invitados.
- Los botones de compra abren WhatsApp para coordinar la compra; no procesan pagos en línea.
