# 🎬 Buscador de GIFs - API Giphy

<div align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Giphy%20API-FF6666?style=for-the-badge&logo=giphy&logoColor=white" alt="Giphy API">
</div>

<div align="center">
  <h3>🔍 Aplicación web para buscar y explorar GIFs usando la API de Giphy</h3>
</div>

---

## 📝 Descripción

**Buscador de GIFs** es una aplicación web interactiva que permite a los usuarios buscar, explorar y descubrir GIFs animados de forma rápida y sencilla. Utilizando la potente **API de Giphy**, la aplicación ofrece acceso a millones de GIFs con búsqueda en tiempo real, categorías populares y una interfaz intuitiva.

### ¿Por qué este proyecto?
- 🎯 Practicar consumo de APIs REST
- 💡 Implementar búsqueda dinámica en tiempo real
- 🎨 Crear interfaz responsive y moderna
- 📊 Manejar estados de carga y errores
- ⚡ Optimizar rendimiento con lazy loading

---

## ✨ Características Principales

### 🔍 **Búsqueda Inteligente**
- Búsqueda en tiempo real mientras escribes
- Sugerencias automáticas
- Resultados instantáneos
- Historial de búsquedas recientes

### 🎭 **Exploración de GIFs**
- Grid responsivo tipo Pinterest
- Categorías trending y populares
- GIFs aleatorios del día
- Filtros por categorías
- Vista previa al hover

### 🎨 **Interfaz Moderna**
- Diseño limpio y minimalista
- Animaciones suaves
- Estados de carga elegantes
- Feedback visual inmediato
- Diseño completamente responsive

### 📱 **Funcionalidades Extra**
- Copiar enlace del GIF
- Compartir en redes sociales
- Descargar GIFs
- Vista de GIF en tamaño completo
- Lazy loading de imágenes

---

## 🛠️ Tecnologías Utilizadas

<div align="center">

| Frontend | API & Data | Herramientas |
|----------|------------|--------------|
| ![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E) | ![Giphy API](https://img.shields.io/badge/Giphy%20API-FF6666?style=for-the-badge&logo=giphy&logoColor=white) | ![VS Code](https://img.shields.io/badge/Visual_Studio-5C2D91?style=for-the-badge&logo=visual%20studio&logoColor=white) |
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) | ![Fetch API](https://img.shields.io/badge/Fetch%20API-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white) | ![Git](https://img.shields.io/badge/GIT-E44C30?style=for-the-badge&logo=git&logoColor=white) |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | ![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white) | ![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white) |

</div>

---

## 📂 Estructura del Proyecto

```
Buscador-con-Api-Giff/
├── 📁 assets/
│   ├── 📁 css/
│   │   ├── style.css
│   │   ├── grid.css
│   │   └── responsive.css
│   ├── 📁 js/
│   │   ├── app.js
│   │   ├── api.js
│   │   ├── search.js
│   │   └── ui.js
│   └── 📁 images/
│       └── logo.png
├── index.html
├── config.js
└── README.md
```

---

## 🚀 Instalación y Uso

### Prerequisitos
- Navegador web moderno
- Conexión a internet
- API Key de Giphy (gratuita)

### Pasos para ejecutar

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/Fernando-urb/Buscador-con-Api-Giff.git
   ```

2. **Navega al directorio**
   ```bash
   cd Buscador-con-Api-Giff
   ```

3. **Obtén tu API Key de Giphy**
   - Ve a [Giphy Developers](https://developers.giphy.com/)
   - Crea una cuenta gratuita
   - Crea una nueva App
   - Copia tu API Key

4. **Configura la API Key**
   ```javascript
   // En config.js
   const API_KEY = 'tu-api-key-aqui';
   const BASE_URL = 'https://api.giphy.com/v1/gifs';
   ```

5. **Abre la aplicación**
   ```bash
   # Abre index.html en tu navegador
   # O usa un servidor local como Live Server
   ```

6. **¡Busca tus GIFs favoritos!**

---

## 🎥 Demo

> **¡Próximamente!** - Demo en vivo disponible pronto

---

## 📊 API de Giphy

Esta aplicación consume la **[Giphy API](https://developers.giphy.com/docs/api)**, una de las APIs de GIFs más completas:

### Endpoints principales:
```javascript
// Buscar GIFs
GET /v1/gifs/search?api_key={api_key}&q={query}&limit=25

// GIFs Trending
GET /v1/gifs/trending?api_key={api_key}&limit=25

// GIF aleatorio
GET /v1/gifs/random?api_key={api_key}&tag={tag}

// Obtener GIF por ID
GET /v1/gifs/{gif_id}?api_key={api_key}

// Stickers (opcional)
GET /v1/stickers/search?api_key={api_key}&q={query}
```

### Datos disponibles:
- 📋 Millones de GIFs animados
- 🖼️ Múltiples resoluciones (original, HD, SD)
- 🏷️ Tags y categorías
- ⭐ Rating de contenido (G, PG, PG-13, R)
- 👤 Información del usuario/artista
- 📊 Métricas de popularidad

---

## 🎮 Funcionalidades Detalladas

### 🏠 **Página Principal**
- Grid masonry de GIFs trending
- Barra de búsqueda prominente
- Categorías populares
- Loading infinito al scroll

### 🔍 **Sistema de Búsqueda**
```javascript
// Búsqueda con debouncing
const searchGifs = debounce(async (query) => {
  if (query.length < 2) return;
  
  const response = await fetch(
    `${BASE_URL}/search?api_key=${API_KEY}&q=${query}&limit=25`
  );
  const data = await response.json();
  displayGifs(data.data);
}, 300);
```

### 🎭 **Vista de GIF Individual**
- Modal con GIF en tamaño completo
- Información detallada
- Botones de acción (compartir, copiar, descargar)
- Navegación entre GIFs

### 📱 **Grid Responsive**
- Diseño tipo Masonry
- Columnas adaptativas:
  - Móvil: 2 columnas
  - Tablet: 3 columnas
  - Desktop: 4-5 columnas

---

## 🎨 Diseño y UX

### 🌈 **Esquema de Colores**
```css
:root {
  /* Colores principales */
  --primary-color: #ff6666;
  --secondary-color: #9933ff;
  --accent-color: #00ccff;
  
  /* Fondos */
  --background: #121212;
  --card-bg: #1e1e1e;
  
  /* Texto */
  --text-primary: #ffffff;
  --text-secondary: #b3b3b3;
  
  /* Estados */
  --hover-color: #ff8888;
  --loading-color: #333333;
}
```

### ✨ **Animaciones**
```css
/* Hover effect en GIF */
.gif-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.gif-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 30px rgba(255, 102, 102, 0.3);
}

/* Fade in al cargar */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

---

## ⚡ Optimizaciones de Rendimiento

### 🚀 **Técnicas implementadas:**
- **Lazy Loading:** GIFs cargados bajo demanda
- **Debouncing:** Evita peticiones excesivas en búsqueda
- **Infinite Scroll:** Carga progresiva de resultados
- **Caché de resultados:** Evita peticiones duplicadas
- **Imágenes optimizadas:** Usa versiones downsized para preview
- **Intersection Observer:** Detecta elementos visibles

### 💾 **Gestión de caché:**
```javascript
const cache = new Map();

async function fetchWithCache(url) {
  if (cache.has(url)) {
    return cache.get(url);
  }
  
  const response = await fetch(url);
  const data = await response.json();
  cache.set(url, data);
  
  return data;
}
```

---

## 🔧 Funcionalidades Avanzadas

### 📋 **Copiar enlace del GIF**
```javascript
function copyGifUrl(gifUrl) {
  navigator.clipboard.writeText(gifUrl)
    .then(() => showNotification('Enlace copiado!'))
    .catch(err => console.error('Error al copiar:', err));
}
```

### 📥 **Descargar GIF**
```javascript
async function downloadGif(gifUrl, title) {
  const response = await fetch(gifUrl);
  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title}.gif`;
  a.click();
  
  window.URL.revokeObjectURL(url);
}
```

### 🔗 **Compartir en redes sociales**
```javascript
function shareGif(gifUrl, title) {
  if (navigator.share) {
    navigator.share({
      title: title,
      url: gifUrl
    });
  } else {
    // Fallback a compartir manual
    copyGifUrl(gifUrl);
  }
}
```

---

## 📱 Responsive Design

| Dispositivo | Ancho | Columnas | Espaciado |
|-------------|-------|----------|-----------|
| 📱 Móvil | < 640px | 2 | 8px |
| 📟 Tablet | 640px - 1024px | 3 | 12px |
| 💻 Desktop | 1024px - 1440px | 4 | 16px |
| 🖥️ Large | > 1440px | 5 | 20px |

---

## 🤝 Contribuciones

¡Tu colaboración es bienvenida! Para contribuir:

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

### Ideas para contribuir:
- 🎨 Temas de colores personalizables
- 🔍 Filtros avanzados de búsqueda
- ❤️ Sistema de favoritos persistente
- 📊 Estadísticas de uso
- 🌐 Soporte multi-idioma
- 📱 Convertir a PWA
- 🎭 Soporte para Stickers
- 🔔 Notificaciones de trending

---

## 🎯 Casos de Uso

Esta aplicación es perfecta para:

- 💬 **Mensajería:** Encontrar el GIF perfecto para conversaciones
- 🎨 **Diseñadores:** Buscar referencias de animación
- 📱 **Social Media:** Contenido para redes sociales
- 🎓 **Educación:** Ejemplos de consumo de APIs
- 🎉 **Entretenimiento:** Explorar GIFs virales

---

## 📚 Recursos y Referencias

- 🔗 [Giphy API Documentation](https://developers.giphy.com/docs/api)
- 🎨 [Giphy Engineering Blog](https://engineering.giphy.com/)
- 📱 [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- ⚡ [JavaScript Performance](https://web.dev/performance-scoring/)

---

## 🏆 Características Técnicas

- **Vanilla JavaScript:** Sin dependencias externas
- **API REST:** Consumo eficiente de endpoints
- **Async/Await:** Código limpio y legible
- **Error Handling:** Manejo robusto de errores
- **Performance:** Optimizado para carga rápida
- **Accessible:** ARIA labels y navegación por teclado

---

## 👨‍💻 Autor

**Fernando Urbano**

[![GitHub](https://img.shields.io/badge/GitHub-Fernando--urb-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Fernando-urb)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ufer2025-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/ufer2025)
[![Email](https://img.shields.io/badge/Email-fernando__urbano%40outlook.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:fernando_urbano@outlook.com)

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">
  <img src="https://komarev.com/ghpvc/?username=Fernando-urb&color=red&style=flat-square&label=Visitas+al+repositorio"/>
</div>

<div align="center">
  
  **"Encuentra el GIF perfecto para cada momento"** 🎬✨
  
</div>

---

⭐ **¡Si te gustó este proyecto, dale una estrella!** ⭐
