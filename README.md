# ONE CODE — Estudio digital

Rediseño local con el monograma proporcionado por el propietario.

## Vista previa
Serví esta carpeta con un servidor estático y abrí la URL local. El servidor también sirve la demo compilada de Café Estudio en `projects/cafe-estudio/`. No hace falta compilar la portada. Las fuentes de Google tienen alternativas locales de sistema.

## Estructura
- index.html: contenido y secciones.
- styles.css: diseño adaptable y animaciones con movimiento reducido.
- app.js: menú móvil y enlaces de cotización por WhatsApp.
- assets/one-code-original.png: logo original, conservado sin cambios.
- assets/one-code-logo.svg: encuadre SVG del logo original incrustado; no es un trazado vectorial.

## Cotizaciones
El número confirmado de ONE CODE se configura en `contactConfig.whatsappNumber` dentro de `app.js`, en formato internacional y solo con dígitos. Los enlaces abren WhatsApp con un mensaje editable según el servicio. La persona que solicita la cotización decide si lo envía.

## Proyecto Café Estudio
- `examples/cafe-estudio/`: código fuente React y documentación.
- `projects/cafe-estudio/`: demo compilada con rutas relativas, enlazada desde la portada de ONE CODE como proyecto de muestra.
- `assets/cafe-estudio-portada.jpg`: captura de la portada de la demo compilada.
- Para actualizar: ejecutar npm ci y npm run build en el código fuente, y copiar dist a projects/cafe-estudio.
- Demo sin pedidos reales, con datos ilustrativos y WhatsApp pendiente.

## Más proyectos de muestra
- `projects/miga/`: menú digital estático con búsqueda por nombre y filtros por categoría. Muestra la experiencia que se puede enlazar desde un QR. Para imprimir un QR, debe generarse con la URL definitiva de la cafetería.
- `projects/bruma/`: web estática con selector de tres sucursales. Marcas, horarios y ubicaciones son ficticios. Las direcciones deben completarse con información confirmada antes de agregar enlaces a mapas.
- Ambas demos usan HTML, CSS y JavaScript sin compilación. Las fotos se reutilizan de `projects/cafe-estudio/images/`, con sus fuentes en `sources.txt`. Conservá esa carpeta al publicar el repositorio.
- Los enlaces de cotización regresan al contacto de ONE CODE. La configuración del número sigue centralizada en `app.js`.
- Las portadas ilustradas de ALBOR CAFÉ y ENTRE CERROS fueron generadas con ImageGen para estos conceptos. Se sirven como JPEG adaptable a 640 px y 1122 px. Las fotos de los productos y espacios conservan sus referencias en `projects/cafe-estudio/images/sources.txt`.
