# Rueda de distorsiones cognitivas

Web interactiva para reconocer las formas en las que la mente interpreta la realidad: 5 familias y 16 distorsiones cognitivas, con cómo suena cada una, una pregunta para cuestionarla y otra forma de pensarla. En español e inglés.

Contenido basado en la rueda de distorsiones cognitivas de [@hablando_contigo_psic](https://www.instagram.com/hablando_contigo_psic/). Pensada por [Mapa Bianchi](https://mapabianchi.online) y programada por Claude. Misma interfaz que la [Rueda de las emociones](https://rueda-emociones.vercel.app).

## Estructura
- `index.html` (ES) y `en/index.html` (EN): páginas generadas
- `app.js`, `app.css`: lógica y estilos compartidos
- `data-es.js`, `data-en.js`: contenido de cada idioma
- `src/`: plantilla y script que genera las páginas (`python3 src/build.py`)

Sitio estático: se despliega en Vercel sin build.
