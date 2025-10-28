# 📸 Instrucciones para las Imágenes - Speaker Solutions

## 🎯 Imágenes Necesarias

Para que tu sitio web se vea completo, necesitas agregar las siguientes imágenes en la carpeta `images/`:

### 🖼️ Imagen de Fondo
- **Archivo**: `fondo-pantalla.jpg`
- **Descripción**: Imagen de fondo para toda la página
- **Recomendación**: Imagen relacionada con audio, música, equipos de sonido, o escenarios
- **Dimensiones**: 1920x1080px o mayor
- **Formato**: JPG o PNG

### 🎵 Sección de Grabación y Mezcla
- **Archivo**: `grabacion1.jpg` - Equipo de grabación profesional
- **Archivo**: `grabacion2.jpg` - Consola de mezcla en vivo  
- **Archivo**: `grabacion3.jpg` - Estudio de grabación

### 🎭 Sección de Organización de Escenario
- **Archivo**: `organizacion1.jpg` - Organización de escenario
- **Archivo**: `organizacion2.jpg` - Stage manager trabajando
- **Archivo**: `organizacion3.jpg` - Equipos de sonido en escenario

## 📁 Estructura de Carpetas
```
Mision Final/
├── index.html
├── styles.css
├── script.js
└── images/
    ├── fondo-pantalla.jpg
    ├── grabacion1.jpg
    ├── grabacion2.jpg
    ├── grabacion3.jpg
    ├── organizacion1.jpg
    ├── organizacion2.jpg
    └── organizacion3.jpg
```

## ✅ Cómo Agregar las Imágenes

1. **Copia tus imágenes** a la carpeta `images/`
2. **Renombra los archivos** exactamente como se indica arriba
3. **Abre** `index.html` en tu navegador para ver el resultado

## 🔧 Configuración del Fondo

Si quieres usar tu imagen de fondo personalizada:

1. Abre el archivo `styles.css`
2. Busca la línea 14: `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);`
3. Reemplázala por:
   ```css
   background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), 
               url('images/fondo-pantalla.jpg') center/cover fixed;
   ```

## 📱 Características del Sitio

- ✅ **Responsive**: Se adapta a móviles y tablets
- ✅ **Animaciones**: Efectos suaves al hacer scroll
- ✅ **Navegación**: Enlaces suaves entre secciones
- ✅ **Contacto**: Tus datos integrados (email y teléfono)
- ✅ **Fallback**: Funciona aunque falten algunas imágenes

## 🎨 Tu Información de Contacto

- **Email**: astridpurple6@gmail.com
- **Teléfono**: +57 310 486 4864

¡El sitio web está listo para funcionar con tus imágenes!
