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
