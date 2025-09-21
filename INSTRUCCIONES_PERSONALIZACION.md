# 🌼 Instrucciones de Personalización - Flores Amarillas para Mayly 🌼

## 🎯 Cómo personalizar el juego para Mayly

### 1. 📝 Cambiar los mensajes de amor

Edita el archivo `script.js` y busca la sección de mensajes:

```javascript
const messages = [
    "Gracias por nunca dejarme solo  💛",
    "te amo 9 millones 🌻",
    "Recuerda que a pesar de la distancia siempre estaré para ti☀️",
    "mi petota hemotaaaaa, te amo🌼",
    "Eres mi orgullo mas grande 💎",
    "Serás la mejor enfermera del mundoooooo, creo mucho enti🌹",
    "Los planes de Dios ... son perfectos💓",
    "Eres mi casualidad más linda , te adoro! 😊"
];
```

**Reemplaza estos mensajes con tus propios mensajes especiales para Mayly.**

### 2. 💌 Personalizar la dedicatoria final

En el archivo `index.html`, busca la sección de la dedicatoria:

```html
<p class="dedication">Para mi hermosa Manyyy,<br>
Me apenas mucho no poder comprarte cosas caras, oh lujos...<br>
pero creeme que más adelante...hasta nos sobrará, gracias por nunca dejarme solo ,<br>
eres lo más bonito que me pudo pasar. Le pedi mucho a Dios por una mujer como tú <br>
ahora que te tengo ... no quiero soltarte , te amo mucho , gracias por siempre confiar en mi <br>
y nunca dejarme solo, valoro mucho tú esfuerzo y dedicacón, nunca olvides que si algún día caes...<br>
acá estará tú esposo para levantarte.
<strong>¡Te amo 9 millones! 💛</strong></p>
```

**Escribe tu propia dedicatoria especial.**

### 3. 🎁 Añadir tu regalo especial

En el archivo `script.js`, busca la función `generateQRCode()` y cambia esta línea:

```javascript
const specialUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"; // Cambia por tu enlace especial
```

**Reemplaza con:**
- Un enlace a un video de YouTube que hayas hecho para ella
- Un enlace a una carta digital
- Un enlace a fotos especiales
- Cualquier sorpresa que quieras darle

### 4. 🎵 Añadir música personalizada

1. **Opción 1: Usar el generador incluido**
   - Abre `music.html` en tu navegador
   - Haz clic en "Generar Música"
   - Haz clic en "Descargar Música"
   - Renombra el archivo descargado a `music.mp3`
   - Colócalo en la misma carpeta que `index.html`

2. **Opción 2: Usar tu propia música**
   - Consigue un archivo de música romántica (formato MP3)
   - Renómbralo a `music.mp3`
   - Colócalo en la misma carpeta que `index.html`

### 5. 🌈 Cambiar colores y tema

En el archivo `styles.css`, puedes cambiar los colores principales:

```css
/* Cambiar el gradiente de fondo */
background: linear-gradient(135deg, #ffeb3b 0%, #ffc107 50%, #ff9800 100%);

/* Cambiar color de las flores */
color: #ffeb3b;
```

### 6. 📱 Hacer que funcione en móvil

El juego ya está optimizado para móviles, pero puedes:

1. **Abrir en el celular de Mayly:**
   - Sube los archivos a un servidor web gratuito (GitHub Pages, Netlify, etc.)
   - O envíale los archivos por WhatsApp/email
   - Que abra `index.html` en su navegador

2. **Añadir a pantalla de inicio:**
   - En el navegador móvil, selecciona "Añadir a pantalla de inicio"
   - Así tendrá el juego como una app

### 7. 🎨 Personalización avanzada

#### Cambiar el número de flores:
En `script.js`, cambia:
```javascript
const totalFlowers = 8; // Cambia este número
```

#### Añadir más efectos:
- Puedes añadir más animaciones en `styles.css`
- Modificar los efectos de partículas en `script.js`

#### Cambiar el emoji de las flores:
En `script.js`, busca:
```javascript
const flowers = ['🌼', '🌻', '🌺', '🌸'];
```

## 🚀 Cómo usar el juego

1. **Abre `index.html`** en cualquier navegador
2. **Haz clic en las flores flotantes** para recogerlas
3. **Lee los mensajes especiales** que aparecen
4. **Recolecta las 8 flores** para desbloquear el regalo
5. **¡Disfruta del ramo virtual y tu sorpresa especial!**

## 💡 Consejos adicionales

- **Prueba el juego** antes de mostrárselo a Mayly
- **Personaliza todo** para que sea único y especial
- **Añade tu toque personal** en cada detalle
- **¡Disfruta creando este regalo especial!** 💕

---

**¡Que Mayly disfrute mucho este regalo hecho con amor!** 🌼💛
