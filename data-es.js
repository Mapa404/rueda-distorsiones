const HELP_HTML = `
  <p><strong>Si sentís que no podés más o pensás en hacerte daño, no estás sola ni solo.</strong> Podés llamar ahora:</p>
  <ul>
    <li><a href="tel:135">135</a> · Centro de Asistencia al Suicida, gratis desde CABA y GBA</li>
    <li><a href="tel:+541152751135">(011) 5275-1135</a> · el mismo servicio, desde todo el país</li>
    <li><a href="tel:08009990091">0800-999-0091</a> · Línea Nacional de Salud Mental, gratis, las 24 horas</li>
    <li><a href="tel:911">911</a> o la guardia más cercana · si hay peligro inmediato</li>
  </ul>`;

// Cada familia: nombre, color, definición, por qué aparece y qué hacer.
const CORES = {
  interpretacion:{
    name:"Interpretación", wl:["INTERPRE-","TACIÓN"], color:"var(--interp)",
    def:"Cuando interpretás la realidad de forma personal o emocional.",
    funcion:"Tu mente intenta darle sentido rápido a lo que pasa usando lo que sentís y lo que ya viviste. El problema es que lo que imaginás o sentís no siempre coincide con lo que pasa.",
    hacer:["Separá los hechos de tu interpretación: ¿qué pasó exactamente y qué le agregaste vos?","Buscá evidencia a favor y en contra antes de sacar una conclusión.","Si podés, preguntá en lugar de suponer.","Pensá al menos dos explicaciones posibles más."]
  },
  rigido:{
    name:"Pensamiento rígido", wl:["PENSAMIENTO","RÍGIDO"], color:"var(--rigido)",
    def:"Cuando tu mente necesita certezas absolutas.",
    funcion:"Pensar en blanco o negro ahorra energía y da sensación de control, pero deja afuera los grises, que es donde pasa casi todo.",
    hacer:["Buscá los puntos medios: ¿qué hay entre el todo y la nada?","Cambiá «siempre» y «nunca» por «a veces» o «esta vez».","Separá lo que hiciste de quién sos.","Preguntate qué parte depende de vos y qué parte no."]
  },
  amplificacion:{
    name:"Amplificación de lo negativo", wl:["AMPLIFICACIÓN","DE LO NEGATIVO"], color:"var(--ampli)",
    def:"Cuando tu mente agranda el peligro o el problema.",
    funcion:"Tu mente intenta protegerte anticipando lo peor. Pero exagerar el riesgo te deja con más angustia y menos recursos para enfrentarlo.",
    hacer:["Poné el problema en escala: ¿qué tan grave es del 1 al 10? ¿Y dentro de un año?","Pensá en el peor escenario, el mejor y el más probable.","Recordá otras veces que imaginaste lo peor y no pasó.","Enfocate en el próximo paso concreto que sí podés dar."]
  },
  expectativas:{
    name:"Expectativas y exigencias", wl:["EXPECTATIVAS","Y EXIGENCIAS"], color:"var(--expect)",
    def:"Cuando te imponés reglas o esperás que las cosas sean de cierta manera.",
    funcion:"Las reglas te ayudan a ordenar el mundo, pero cuando son rígidas se convierten en presión y frustración, para vos y para los demás.",
    hacer:["Cambiá «debería» por «me gustaría» o «prefiero».","Preguntate de dónde viene esa regla y si te sigue sirviendo.","Aceptá que no todo depende del mérito ni del esfuerzo.","Tratate con la misma flexibilidad que tendrías con alguien querido."]
  },
  filtro:{
    name:"Filtro de la realidad", wl:["FILTRO DE","LA REALIDAD"], color:"var(--filtro)",
    def:"Cuando tu mente se enfoca en una parte de la información e ignora el resto.",
    funcion:"Prestar atención a lo que puede salir mal te ayuda a cuidarte. Pero si solo mirás eso, la foto que te queda está incompleta.",
    hacer:["Ampliá la foto: ¿qué más pasó además de eso?","Anotá también lo que salió bien, aunque te parezca poco.","Preguntate qué vería alguien de afuera.","Antes de predecir, buscá datos concretos."]
  }
};

// [familia, [[nombre, definición, cómo suena, pregunta, otra forma de pensarlo], …]]
// Orden en sentido horario desde arriba, como en la infografía.
const WHEEL = [
  ["interpretacion",[
    ["Lectura de mente","Asumís lo que otras personas piensan sin comprobarlo.","Seguro le caigo mal, piensa que soy lo peor.","¿Qué evidencia tengo de que piensa eso? ¿Se lo pregunté?","No sé lo que piensa. Puede estar distraído o con sus propios problemas."],
    ["Personalización","Te hacés responsable de cosas que no dependen de vos.","Seguro es por mi culpa.","¿Qué otras cosas influyeron? ¿Cuánto dependía realmente de mí?","Pudo haber muchas causas. Me hago cargo de mi parte, no de todo."],
    ["Razonamiento emocional","Tomás lo que sentís como si fuera un hecho.","Si me siento así, es porque es cierto.","¿Lo que siento demuestra que es verdad, o muestra que algo me importa?","Me siento inútil, pero sentirlo no me hace inútil."]
  ]],
  ["rigido",[
    ["Pensamiento todo o nada","Ves las situaciones en extremos, sin puntos medios.","O lo hago perfecto o es un fracaso.","¿Qué hay entre perfecto y fracaso?","Salió bien en parte. Puedo mejorar lo que faltó."],
    ["Falso dilema","Creés que solo existen dos opciones y tenés que elegir una u otra.","Es esto o aquello, no hay más.","¿Qué otras opciones existen? ¿Puedo combinar las dos?","Hay más caminos de los que veo ahora. Puedo buscar una tercera opción."],
    ["Generalización","Concluís que algo negativo se va a repetir siempre.","Siempre me pasa lo mismo.","¿Siempre? ¿Cuándo no pasó?","Esta vez salió mal. No quiere decir que vaya a pasar siempre."],
    ["Falacia de control","Creés que tenés el control total de todo, o que nada depende de vos.","Si algo sale mal, es mi culpa.","¿Qué parte depende de mí y qué parte no?","Puedo influir en algunas cosas, no en todas."],
    ["Etiquetación","Te definís por un error o por una característica y te ponés una etiqueta.","Soy un fracaso.","¿Esa etiqueta me describe entera o describe un momento?","Me equivoqué en esto. Es algo que hice, no lo que soy."]
  ]],
  ["amplificacion",[
    ["Maximización","Exagerás lo negativo y le das más importancia de la que tiene.","Saqué un 5, seguro no termino la escuela.","¿Qué tan importante va a ser esto dentro de un año?","Es una nota baja. Puedo estudiar distinto para la próxima."],
    ["Catastrofismo","Anticipás el peor escenario posible, como si fuera el más probable.","Si voy a la entrevista no me van a contratar, y seguro termino en la calle.","¿Qué es lo más probable que pase? Y si pasa lo peor, ¿cómo lo enfrentaría?","Puede que no me elijan. Si pasa, voy a seguir buscando."]
  ]],
  ["expectativas",[
    ["Falacia de justicia","Esperás que las cosas sean justas y te molesta cuando no lo son.","¿Por qué me pasa esto, si soy muy bueno en lo que hago?","¿Qué puedo hacer con lo que pasó, más allá de si es justo?","Es injusto y me duele. También puedo pensar qué hago ahora."],
    ["Deberías","Te imponés reglas rígidas sobre cómo vos y los demás deberían ser o actuar.","Debería poder con todo, siempre.","¿Quién dijo que debería? ¿Qué pasa si no puedo?","Me gustaría poder con todo, pero está bien pedir ayuda."]
  ]],
  ["filtro",[
    ["Visión de túnel","Percibís solo una parte de la realidad, como si no vieras el resto de lo que pasa.","Solo existe este problema.","¿Qué más está pasando en mi vida además de esto?","Esto es importante, pero no es lo único que hay."],
    ["Minimización","Le restás importancia a lo positivo o a tus logros.","No fue para tanto, era lo mínimo que tenía que hacer.","¿Cómo lo valoraría si lo hubiera hecho otra persona?","Lo logré y me costó. Me lo puedo reconocer."],
    ["Abstracción selectiva","Te enfocás en un detalle negativo e ignorás todo lo demás.","Esa diapositiva arruinó toda la presentación.","¿Qué salió bien que no estoy mirando?","Una diapositiva falló. El resto de la presentación funcionó."],
    ["Adivinación","Das por hecho lo que va a pasar sin tener evidencia.","Sé que mañana va a ser un mal día.","¿Cómo sé que va a pasar? ¿Qué otra cosa podría pasar?","No sé cómo va a ser mañana. Puedo prepararme para lo que dependa de mí."]
  ]]
];

const CTL = ["Lectura de mente","Personalización","Falacia de control","Catastrofismo","Adivinación"];

const T = {
  result1:"resultado", resultN:"resultados",
  stopHead:"Si te arrastra", stopText:"Cuando el pensamiento te empuja a reaccionar ya, frená con cuatro pasos.", stopLink:"Probá la técnica STOP",
  ctlHead:"En tu control", ctlText:"Separar lo que depende de vos de lo que no ayuda mucho con esta distorsión.", ctlLink:"Ver qué está en tu control",
  levels:["Familia de distorsiones","Distorsión"],
  inside:", dentro de ", home:"Volver al inicio", hub1:"¿Qué", hub2:"pensás?",
  start:"Para empezar", introTitle:"¿Qué estás pensando?",
  introDef:"Tu mente interpreta la realidad todo el tiempo, y a veces toma atajos. Esta rueda te ayuda a reconocerlos y a mirarlos con más distancia.",
  steps:["Pensá en algo que te esté dando vueltas y ponelo en palabras.","Elegí cuál de estas cinco familias se parece más a ese pensamiento.","Encontrá la distorsión, mirá cómo suena y probá otra forma de pensarlo."],
  cores:"Familias de distorsiones", crumbs:"Ubicación en la rueda", crumbHome:"Inicio", family:" · ",
  narrow:"¿Cuál se parece más a lo que pensás?", why:"Por qué aparece", sounds:"Cómo suena",
  question:"Para cuestionarlo", ask:"Preguntate", alt:"Otra forma de pensarlo",
  todo:"Qué podés hacer", near:"También en esta familia",
  care:"Todas las personas tenemos estos pensamientos a veces. Si son muy frecuentes, te generan mucho malestar o te frenan, hablarlo con una psicóloga o un psicólogo puede ayudar mucho.",
  none:"No encontramos eso en la rueda. Probá con otra palabra o con una frase que te digas.", count:" distorsiones"
};
