"""Genera /index.html (es-AR) y /en/index.html (en) desde template.html.
Uso: python3 src/build.py  (desde la raíz del proyecto)"""
import json, pathlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
SITE = "https://rueda-distorsiones.vercel.app"
STOPSRC = '<a href="https://cogbtherapy.com/mindfulness-meditation-blog/mindfulness-stop-skill" rel="noopener">cogbtherapy.com</a>'
IG = '<a href="https://www.instagram.com/hablando_contigo_psic/" rel="noopener">@hablando_contigo_psic</a>'
MAPA = '<a href="https://mapabianchi.online" rel="author">Mapa Bianchi</a>'
CLAUDE = '<a href="https://claude.ai" rel="noopener">Claude</a>'

TXT = {
  "es": {
    "html_lang": "es-AR", "path": "/", "og_locale": "es_AR", "og_alt_locale": "en_US", "pre": "", "og_img": "og.png",
    "title": "Rueda de distorsiones cognitivas · Reconocé los atajos de tu mente",
    "desc": "Rueda interactiva de distorsiones cognitivas: 5 familias y 16 formas en las que tu mente interpreta la realidad, con ejemplos, preguntas para cuestionarlas y otra forma de pensarlas.",
    "og_title": "Rueda de distorsiones cognitivas",
    "og_desc": "Reconocé los atajos de tu mente y probá otra forma de pensar. 16 distorsiones explicadas.",
    "img_alt": "Rueda de distorsiones cognitivas en cinco colores: interpretación, pensamiento rígido, amplificación de lo negativo, expectativas y exigencias, y filtro de la realidad.",
    "keywords": "distorsiones cognitivas, rueda de distorsiones cognitivas, pensamientos automáticos, terapia cognitiva, catastrofismo, pensamiento todo o nada, salud mental",
    "lang_label": "Idioma", "skip": "Saltar a la lista de distorsiones",
    "eyebrow": "Salud mental", "h1": "Rueda de distorsiones cognitivas",
    "lede": "Formas en las que tu mente interpreta la realidad. Reconocerlas es el primer paso para no creerte todo lo que pensás. Empezá por el centro, encontrá la que se parece a tu pensamiento y probá otra forma de verlo.",
    "search_label": "Buscar una distorsión o una frase",
    "search_ph": "Buscá una distorsión o una frase: siempre, culpa, debería…",
    "tools_label": "Búsqueda y opciones", "search_hint": "Los resultados aparecen debajo mientras escribís. Usá la flecha abajo para recorrerlos.", "reset": "Volver al inicio", "sound": "Sonido",
    "zclose_label": "Cerrar rueda grande", "zclose": "Cerrar",
    "wheel_label": "Rueda de distorsiones cognitivas: 5 familias y 16 distorsiones",
    "zoom_label": "Tamaño de la rueda", "zout": "Alejar", "zin": "Acercar",
    "rleft": "Girar a la izquierda", "rright": "Girar a la derecha", "zreset": "Restablecer", "zbig": "Rueda grande",
    "note": "Tocá cualquier parte de la rueda. Con + y − la podés ampliar, y con ↺ ↻ (o arrastrándola) la podés girar.",
    "list_title": "Todas las distorsiones",
    "list_text": "La misma rueda, en formato de lista. Elegí cualquier distorsión para ver cómo suena y qué podés hacer.",
    "stop_title": "La técnica STOP",
    "stop_text": "Para los momentos en que un pensamiento o una emoción te empuja a reaccionar ya. STOP abre un espacio entre lo que pasa y lo que hacés. Cada letra es un paso:",
    "s1t": "<span lang=\"en\">Stop</span>", "s1": "Frená. No actúes todavía, aunque el impulso sea fuerte. Esa pausa evita la respuesta automática, que no suele ser la más sabia.",
    "s1e": "Por ejemplo: no mandar ese mensaje, dejar el celular o quedarte en silencio unos segundos.",
    "s2t": "Tomá aire", "s2": "Respirá una vez, lento, y soltá el aire más despacio de lo que lo tomaste. Eso calma el cuerpo y marca el paso de reaccionar a elegir.",
    "s2e": "Si te ayuda un ritmo: inhalá, sostené, exhalá y sostené, contando lo mismo en cada paso.",
    "s3t": "Observá", "s3": "Mirá sin juzgar qué pasa adentro y afuera tuyo: qué emoción sentís, en qué parte del cuerpo y qué pensamientos aparecen. Separá lo que pasó de la historia que te cuenta la emoción.",
    "s3e": "Acá te sirve la rueda: ¿a qué distorsión se parece lo que estás pensando?",
    "s4t": "Proseguí con atención", "s4": "Elegí tu próximo paso a propósito. ¿Qué querés lograr en los próximos minutos? ¿Qué respuesta va con lo que te importa?",
    "s4e": "A veces es irte, hablar con firmeza o esperar un poco más. Que decidas vos, no la emoción.",
    "stop_note": "STOP no hace desaparecer el malestar: sirve para no empeorar las cosas en el momento. Practicala en situaciones chicas, como un mail que te molesta o una fila larga, así te sale sola cuando más la necesitás.",
    "stop_ctl": "Y recordá: poné tu energía en <a href=\"#control\">lo que está en tu control</a>.",
    "stop_src": "Técnica de la terapia dialéctico-conductual (DBT). Fuente: " + STOPSRC + ".",
    "ctl_title": "Qué está en tu control",
    "ctl_text": "Muchas distorsiones aparecen cuando intentamos controlar lo que no depende de nosotros, o cuando nos olvidamos de lo que sí. Separarlo baja la angustia y te muestra por dónde empezar.",
    "ctl_in": "En tu control", "ctl_out": "Fuera de tu control",
    "ctl_in_items": "<li>Mi actitud</li><li>Cómo elijo ver las cosas</li><li>Cómo me hablo</li><li>Mis hábitos</li><li>Mis palabras y mi forma de comunicar</li><li>Mis decisiones</li><li>Lo que hago para sentirme bien</li><li>Cómo gestiono mi tiempo</li><li>Mis límites</li><li>Mi esfuerzo</li><li>Lo que aporto a los demás</li>", "ctl_out_items": "<li>El clima</li><li>Las decisiones de los demás</li><li>Lo que piensan de mí</li><li>Cómo me tratan los demás</li><li>Los imprevistos</li><li>Las opiniones de otras personas</li><li>Lo que hacen otras personas</li><li>El pasado</li><li>El futuro</li><li>Las críticas</li><li>Los errores de otras personas</li><li>La vida de los demás</li><li>El mundo</li><li>Los planes que no salen como espero</li>",
    "ctl_tip": "Cuando algo te preocupe, preguntate: ¿esto está adentro o afuera del círculo? Si está afuera, soltá lo que puedas. Si está adentro, elegí un paso pequeño.",
    "mind_title": "Recordá que tu mente…",
    "mind_text": "Estos atajos no son un error tuyo. Tienen una razón de ser:",
    "mind1": "Intenta protegerte.", "mind2": "Ahorra energía, aunque no siempre de la mejor forma.",
    "mind3": "Intenta darle sentido a lo que pasa.", "mind4": "Se basa en experiencias y aprendizajes previos.",
    "about_label": "Sobre esta rueda", "about_title": "Cómo usarla",
    "about1": "Cuando un pensamiento te angustia o te frena, frená un momento y escribilo tal como te lo decís. Después buscá en la rueda cuál de las cinco familias se le parece más y bajá hasta la distorsión. Es normal que un mismo pensamiento tenga más de una.",
    "about2": "Reconocer una distorsión no la hace desaparecer, pero te da distancia: te ayuda a ver que es una interpretación y no un hecho, y a elegir con más libertad qué hacer.",
    "warn_title": "Un aviso importante",
    "warn": "Esta rueda es una herramienta para conocerte, no un diagnóstico ni un reemplazo de la ayuda profesional. Si estos pensamientos son muy frecuentes, te desbordan o te impiden hacer tu vida, hablalo con una psicóloga, un psicólogo o tu médico de cabecera.",
    "footer": f"Contenido basado en la rueda de distorsiones cognitivas de {IG}. Pensada por {MAPA} y programada por {CLAUDE}.",
  },
  "en": {
    "html_lang": "en", "path": "/en/", "og_locale": "en_US", "og_alt_locale": "es_AR", "pre": "../", "og_img": "og-en.png",
    "title": "Cognitive Distortions Wheel · Spot your mind's shortcuts",
    "desc": "Interactive cognitive distortions wheel: 5 families and 16 ways your mind interprets reality, with examples, questions to challenge them and another way to think about them.",
    "og_title": "Cognitive Distortions Wheel",
    "og_desc": "Spot your mind's shortcuts and try another way of thinking. 16 distortions explained.",
    "img_alt": "Cognitive distortions wheel in five colors: interpretation, rigid thinking, magnifying the negative, expectations and demands, and reality filter.",
    "keywords": "cognitive distortions, cognitive distortions wheel, automatic thoughts, cognitive therapy, catastrophizing, all-or-nothing thinking, mental health",
    "lang_label": "Language", "skip": "Skip to the list of distortions",
    "eyebrow": "Mental health", "h1": "Cognitive distortions wheel",
    "lede": "Ways your mind interprets reality. Spotting them is the first step to not believing everything you think. Start at the center, find the one that sounds like your thought and try another way of seeing it.",
    "search_label": "Search for a distortion or a phrase",
    "search_ph": "Search for a distortion or a phrase: always, fault, should…",
    "tools_label": "Search and options", "search_hint": "Results appear below as you type. Use the down arrow to move through them.", "reset": "Back to start", "sound": "Sound",
    "zclose_label": "Close large wheel", "zclose": "Close",
    "wheel_label": "Cognitive distortions wheel: 5 families and 16 distortions",
    "zoom_label": "Wheel size", "zout": "Zoom out", "zin": "Zoom in",
    "rleft": "Turn left", "rright": "Turn right", "zreset": "Reset", "zbig": "Large wheel",
    "note": "Tap any part of the wheel. Use + and − to enlarge it, and ↺ ↻ (or drag it) to turn it.",
    "list_title": "All distortions",
    "list_text": "The same wheel as a list. Choose any distortion to see how it sounds and what you can do.",
    "stop_title": "The STOP technique",
    "stop_text": "For moments when a thought or a feeling pushes you to react right now. STOP opens a gap between what happens and what you do. Each letter is a step:",
    "s1t": "Stop", "s1": "Freeze. Don't act yet, even if the urge is strong. That pause keeps you from the automatic response, which is rarely the wisest one.",
    "s1e": "For example: not sending that message, putting your phone down or staying silent for a few seconds.",
    "s2t": "Take a breath", "s2": "Take one slow breath and let the exhale run longer than the inhale. It calms your body and marks the shift from reacting to choosing.",
    "s2e": "If a rhythm helps: breathe in, hold, breathe out and hold, with the same count for each.",
    "s3t": "Observe", "s3": "Notice, without judging, what's happening inside and around you: which emotion you feel, where in your body, and which thoughts show up. Separate what happened from the story the emotion is telling.",
    "s3e": "This is where the wheel helps: which distortion sounds like what you're thinking?",
    "s4t": "Proceed mindfully", "s4": "Choose your next step on purpose. What do you want the next few minutes to achieve? Which response fits what matters to you?",
    "s4e": "Sometimes that's leaving, speaking firmly or waiting a little longer. Let the choice be yours, not the emotion's.",
    "stop_note": "STOP doesn't make the distress go away: it helps you not make things worse in the moment. Practice it in small situations, like an annoying email or a long line, so it comes naturally when you need it most.",
    "stop_ctl": "And remember: put your energy into <a href=\"#control\">what's in your control</a>.",
    "stop_src": "A technique from dialectical behavior therapy (DBT). Source: " + STOPSRC + ".",
    "ctl_title": "What's in your control",
    "ctl_text": "Many distortions show up when we try to control what doesn't depend on us, or forget what does. Sorting it out lowers the anxiety and shows you where to start.",
    "ctl_in": "In your control", "ctl_out": "Out of your control",
    "ctl_in_items": "<li>My attitude</li><li>How I choose to see things</li><li>How I talk to myself</li><li>My habits</li><li>My words and how I communicate</li><li>My decisions</li><li>What I do to feel good</li><li>How I manage my time</li><li>My boundaries</li><li>My effort</li><li>What I give to others</li>", "ctl_out_items": "<li>The weather</li><li>Other people's decisions</li><li>What others think of me</li><li>How others treat me</li><li>The unexpected</li><li>Other people's opinions</li><li>What others do</li><li>The past</li><li>The future</li><li>Criticism</li><li>Other people's mistakes</li><li>Other people's lives</li><li>The world</li><li>Plans that don't go as expected</li>",
    "ctl_tip": "When something worries you, ask yourself: is this inside or outside the circle? If it's outside, let go of what you can. If it's inside, choose one small step.",
    "mind_title": "Remember that your mind…",
    "mind_text": "These shortcuts aren't your fault. They exist for a reason:",
    "mind1": "Is trying to protect you.", "mind2": "Saves energy, though not always in the best way.",
    "mind3": "Is trying to make sense of what happens.", "mind4": "Relies on past experiences and learning.",
    "about_label": "About this wheel", "about_title": "How to use it",
    "about1": "When a thought upsets you or holds you back, pause for a moment and write it down exactly as you tell it to yourself. Then find which of the five families on the wheel is closest and work your way out to the distortion. It's normal for one thought to have more than one.",
    "about2": "Spotting a distortion doesn't make it go away, but it gives you distance: it helps you see it's an interpretation and not a fact, and choose more freely what to do.",
    "warn_title": "An important note",
    "warn": "This wheel is a tool for getting to know yourself, not a diagnosis or a substitute for professional help. If these thoughts are very frequent, overwhelm you or get in the way of your life, talk to a psychologist or your doctor.",
    "footer": f"Content based on the cognitive distortions wheel by {IG}. Designed by {MAPA} and coded by {CLAUDE}.",
  },
}

def head(lang):
    m = TXT[lang]; url = SITE + m["path"]
    ld = {"@context": "https://schema.org", "@type": "WebApplication", "name": m["og_title"],
          "url": url, "description": m["desc"], "inLanguage": m["html_lang"],
          "applicationCategory": "EducationalApplication", "operatingSystem": "Web",
          "isAccessibleForFree": True, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
          "author": {"@type": "Person", "name": "Mapa Bianchi", "url": "https://mapabianchi.online"}}
    return f'''<title>{m["title"]}</title>
<meta name="description" content="{m["desc"]}">
<meta name="keywords" content="{m["keywords"]}">
<meta name="author" content="Mapa Bianchi">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#F6F2EA">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="es" href="{SITE}/">
<link rel="alternate" hreflang="en" href="{SITE}/en/">
<link rel="alternate" hreflang="x-default" href="{SITE}/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{m["og_title"]}">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{m["og_title"]}">
<meta property="og:description" content="{m["og_desc"]}">
<meta property="og:image" content="{SITE}/{m["og_img"]}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{m["img_alt"]}">
<meta property="og:locale" content="{m["og_locale"]}">
<meta property="og:locale:alternate" content="{m["og_alt_locale"]}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{m["og_title"]}">
<meta name="twitter:description" content="{m["og_desc"]}">
<meta name="twitter:image" content="{SITE}/{m["og_img"]}">
<meta name="twitter:image:alt" content="{m["img_alt"]}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>'''

def build(lang):
    s = (SRC / "template.html").read_text(encoding="utf-8")
    vals = dict(TXT[lang], head=head(lang), lang=lang,
                es_cur=' aria-current="page"' if lang == "es" else "",
                en_cur=' aria-current="page"' if lang == "en" else "")
    for k, v in vals.items():
        s = s.replace("{{" + k + "}}", v)
    assert "{{" not in s, "Quedó un marcador sin reemplazar"
    return s

(ROOT / "index.html").write_text(build("es"), encoding="utf-8")
(ROOT / "en").mkdir(exist_ok=True)
(ROOT / "en" / "index.html").write_text(build("en"), encoding="utf-8")
for f in ["app.css", "app.js", "data-es.js", "data-en.js"]:
    shutil.copy(SRC / f, ROOT / f)
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
alts = f'<xhtml:link rel="alternate" hreflang="es" href="{SITE}/"/><xhtml:link rel="alternate" hreflang="en" href="{SITE}/en/"/>'
(ROOT / "sitemap.xml").write_text(
  '<?xml version="1.0" encoding="UTF-8"?>\n'
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
  f'  <url><loc>{SITE}/</loc>{alts}</url>\n'
  f'  <url><loc>{SITE}/en/</loc>{alts}</url>\n'
  '</urlset>\n', encoding="utf-8")
print("ok")
