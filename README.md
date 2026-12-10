# RutaViva | Viajes por Colombia

Landing page de una agencia de viajes enfocada en destinos del Caribe colombiano. Permite conocer las opciones de viaje y agendar viajes con fecha, viajeros y precio calculado.

## Integrantes
- Rafael Jhosep Claro Guerrero - 0192385
- Camila Alexandra Velasquez Chinchilla - 0192753
- Andrey Castilla Contreras - 0192295
- Simón Alejandro Isaza Picón - 0192704

## Objetivo
Analizar, diseñar, desarrollar, probar y desplegar una landing page moderna, responsive e interactiva que promueva RutaViva, aplicando HTML5, CSS3, JavaScript y Git/GitHub mediante las fases del SDLC.

## Diseño visual
Portada editorial de alto contraste, nueva marca, tarjetas de destino, resumen lateral del precio y diseño móvil. Paleta verde profundo, verde natural, crema, arena dorada y terracota. Se conservan cinco funcionalidades JavaScript, con preguntas frecuentes nativas de HTML.

## Tecnologías
HTML5, CSS3 (mobile first, Grid y Flexbox) y JavaScript sin bibliotecas externas. Ilustraciones SVG locales.

## Funcionalidades
1. Menú móvil desplegable.
2. Filtro por categoría de viaje.
3. Selección de destino desde la tarjeta y actualización del formulario.
4. Cálculo automático del precio según viajeros y noches.
5. Validación del formulario, agenda local y cancelación de viajes.

Las preguntas frecuentes usan `details` y `summary`, sin JavaScript.

El formulario valida datos y guarda destino, fecha, viajeros, noches y total en LocalStorage del navegador.
Permite cancelar en Mis viajes.
No guarda ni transmite nombre o correo; tampoco confirma disponibilidad ni realiza pagos.
Si el navegador bloquea el almacenamiento, la agenda funciona temporalmente y muestra un aviso.
Santa Marta: $120.000 COP por habitación/noche (hasta 2 viajeros por habitación); Tayrona: $85.000 COP por viajero.
No requiere backend ni base de datos.
Los precios del catálogo provienen del proyecto original.

## Ejecución local
Descomprimir el ZIP y abrir `index.html` con un navegador moderno. También se puede abrir la carpeta con Visual Studio Code y Live Server.

## Estructura
- `index.html`: contenido de la landing y formulario.
- `css/styles.css`: presentación responsive.
- `js/script.js`: cinco interacciones.
- `assets/img/`: ilustraciones SVG originales.
- `docs/`: wireframes.

## Publicación
Repositorio público: [https://github.com/andreyCastilla/rutaviva_oficial].
Sitio GitHub Pages: [https://andreycastilla.github.io/rutaviva_oficial/].

## Créditos
Ilustraciones SVG del proyecto RutaViva original aportado por el equipo.
