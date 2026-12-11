/* PR Immigration Application Services: scripted site assistant.
   Runs entirely in the browser. No server, no API, no keys, no third-party service.
   Answers use only wording already on this website. Do not add prices, hours,
   timelines or new claims. Edit ENTRIES below to change what it says. */
(function (root) {
  var PHONE = "561-632-3671";
  var TEL = "tel:+15616323671";
  var SMS = "sms:+15616323671";
  var MAPS = "https://maps.app.goo.gl/XRAtYvdmb637fNGv5";

  var UI = {
    es: {
      title: "PR Immigration Application Services",
      kicker: "Chat",
      note: "No somos abogados y no ofrecemos asesoría legal.",
      greeting: "¡Hola! Soy el asistente de PR Immigration Application Services. Puedo ayudarle con preguntas sobre nuestros servicios, las citas y nuestra oficina en Palm Springs, FL.",
      placeholder: "Escriba su pregunta",
      send: "Enviar",
      call: "Llamar",
      text: "Enviar texto",
      callAria: "Llamar al 561-632-3671",
      textAria: "Enviar texto al 561-632-3671",
      open: "Abrir chat",
      close: "Cerrar chat",
      contactGroup: "Contactar a PR Immigration Application Services",
      orChoose: "O elija una pregunta",
      common: "Preguntas frecuentes",
      suggested: "Preguntas sugeridas",
      askLabel: "Escriba una pregunta",
      sendAria: "Enviar pregunta"
    },
    en: {
      title: "PR Immigration Application Services",
      kicker: "Chat",
      note: "We are not attorneys and we do not offer legal advice.",
      greeting: "Hi! I'm the PR Immigration Application Services assistant. I can answer questions about our services, appointments, and our office in Palm Springs, FL.",
      placeholder: "Type your question",
      send: "Send",
      call: "Call",
      text: "Send a Text",
      callAria: "Call 561-632-3671",
      textAria: "Send a text to 561-632-3671",
      open: "Open chat",
      close: "Close chat",
      contactGroup: "Contact PR Immigration Application Services",
      orChoose: "Or choose a question",
      common: "Common questions",
      suggested: "Suggested questions",
      askLabel: "Type a question",
      sendAria: "Send question"
    }
  };

  var TOWNS = [
    { name: "Lake Clarke Shores", path: "/lake-clarke-shores/", keys: ["lake clarke"], es: "unos 5 minutos", en: "about 5 minutes" },
    { name: "Lake Worth Beach", path: "/lake-worth-beach/", keys: ["lake worth"], es: "unos 8 a 10 minutos", en: "about 8 to 10 minutes" },
    { name: "Atlantis", path: "/atlantis/", keys: ["atlantis"], es: "unos 8 a 10 minutos", en: "about 8 to 10 minutes" },
    { name: "Greenacres", path: "/greenacres/", keys: ["greenacres", "green acres"], es: "unos 11 minutos", en: "about 11 minutes" },
    { name: "Haverhill", path: "/haverhill/", keys: ["haverhill"], es: "unos 11 minutos", en: "about 11 minutes" },
    { name: "West Palm Beach", path: "/west-palm-beach/", keys: ["west palm"], es: "unos 13 a 15 minutos al centro", en: "about 13 to 15 minutes to downtown" },
    { name: "Lantana", path: "/lantana/", keys: ["lantana"], es: "unos 13 minutos", en: "about 13 minutes" },
    { name: "South Palm Beach", path: "/south-palm-beach/", keys: ["south palm"], es: "unos 13 minutos", en: "about 13 minutes" },
    { name: "Hypoluxo", path: "/hypoluxo/", keys: ["hypoluxo"], es: "unos 14 a 15 minutos", en: "about 14 to 15 minutes" }
  ];

  var SERVICE_LINKS = [
    ["Peticiones Familiares", "Peticiones Familiares", "/peticiones-familiares/"],
    ["Ciudadanía", "Ciudadanía", "/ciudadania/"],
    ["Permisos de Trabajo", "Permisos de Trabajo", "/permisos-de-trabajo/"],
    ["Renovación de Residencia", "Renovación de Residencia", "/renovacion-de-residencia/"],
    ["Traducciones de Documentos", "Traducciones de Documentos", "/traducciones/"],
    ["Preparación de Formularios", "Preparación de Formularios", "/preparacion-de-formularios/"]
  ];

  var SERVICES_EN_NOTE = " The service pages on this site are written in Spanish.";

  var ENTRIES = [
    {
      id: "services",
      es: { q: "¿Qué servicios ofrecen?", a: "Preparación de formularios y apoyo administrativo para peticiones familiares, ciudadanía (naturalización), permisos de trabajo, renovación o reemplazo de residencia, traducciones de documentos y ayuda para organizar sus documentos y fechas." },
      en: { q: "What services do you offer?", a: "Administrative form preparation and support for family petitions, citizenship (naturalization), work permits, residence renewal or replacement, document translations, and help organizing your documents and dates." + SERVICES_EN_NOTE },
      links: SERVICE_LINKS,
      keys: [["que servicios", 8], ["servicios", 6], ["servicio", 4], ["que hacen", 7], ["que ofrecen", 7], ["en que me pueden ayudar", 8], ["en que pueden ayudar", 8], ["ayudan con", 4], ["what services", 8], ["services", 6], ["service", 4], ["what do you do", 8], ["what do you offer", 8], ["how can you help", 7], ["help with", 4]]
    },
    {
      id: "familiar",
      es: { q: "¿Me ayudan a llenar los formularios de petición familiar?", a: "Sí. Solo ayudamos a preparar los formularios y a organizar los documentos para peticiones familiares. No hacemos nada más en este servicio. No somos abogados y no ofrecemos asesoría legal." },
      en: { q: "Do you help with family petition forms?", a: "We only prepare forms and organize documents for family petitions. It is an administrative support service, not legal advice." },
      links: [["Peticiones Familiares", "Peticiones Familiares", "/peticiones-familiares/"]],
      keys: [["peticion familiar", 9], ["peticiones familiares", 9], ["peticion de familiar", 9], ["petition", 8], ["family petition", 9], ["petitions", 8], ["familiar", 5], ["family", 4], ["i 130", 8], ["i130", 8]]
    },
    {
      id: "ciudadania",
      es: { q: "¿Hacen formularios para ciudadanía o naturalización?", a: "Sí. Damos ayuda administrativa con formularios y documentos para el proceso de naturalización. No somos abogados y no ofrecemos asesoría legal." },
      en: { q: "Do you do citizenship (naturalization) forms?", a: "We give administrative help with forms and documents for the naturalization process. We are not attorneys and we do not offer legal advice." },
      links: [["Ciudadanía", "Ciudadanía", "/ciudadania/"]],
      keys: [["ciudadania", 9], ["naturalizacion", 9], ["naturalizar", 8], ["citizenship", 9], ["naturalization", 9], ["n 400", 8], ["n400", 8], ["ciudadano", 6], ["citizen", 6]]
    },
    {
      id: "permisos",
      es: { q: "¿Me pueden ayudar con un permiso de trabajo?", a: "Sí. Preparamos y organizamos documentos para solicitudes o renovaciones de permisos de trabajo. El servicio es de apoyo administrativo." },
      en: { q: "Can you help with a work permit?", a: "We prepare and organize documents for work permit applications or renewals. The service is administrative support." },
      links: [["Permisos de Trabajo", "Permisos de Trabajo", "/permisos-de-trabajo/"]],
      keys: [["permiso de trabajo", 9], ["permisos de trabajo", 9], ["permiso trabajo", 8], ["work permit", 9], ["work permits", 9], ["work authorization", 8], ["ead", 6], ["i 765", 8], ["i765", 8], ["trabajo", 4]]
    },
    {
      id: "residencia",
      es: { q: "¿Ayudan a renovar la residencia o la green card?", a: "Sí. Damos apoyo con formularios y documentación para renovación o reemplazo de residencia. No garantizamos resultados ni tiempos de aprobación." },
      en: { q: "Do you help renew a residence card or green card?", a: "We give support with forms and documents for residence renewal or replacement. We do not guarantee results or approval times." },
      links: [["Renovación de Residencia", "Renovación de Residencia", "/renovacion-de-residencia/"]],
      keys: [["renovar la residencia", 9], ["renovacion de residencia", 9], ["renovacion", 6], ["renovar", 6], ["residencia", 7], ["green card", 9], ["greencard", 9], ["tarjeta de residencia", 8], ["residence renewal", 9], ["residence", 6], ["renew", 6], ["renewal", 6], ["replacement", 5], ["reemplazo", 6], ["i 90", 8], ["i90", 8]]
    },
    {
      id: "traducciones",
      es: { q: "¿Hacen traducciones de documentos?", a: "Sí. Coordinamos y preparamos documentos traducidos para sus trámites." },
      en: { q: "Do you translate documents?", a: "We coordinate and prepare translated documents for your filings." },
      links: [["Traducciones de Documentos", "Traducciones de Documentos", "/traducciones/"]],
      keys: [["traducciones", 9], ["traduccion", 9], ["traducir", 8], ["traducen", 8], ["traducidos", 8], ["translation", 9], ["translations", 9], ["translate", 9], ["translated", 8]]
    },
    {
      id: "formularios",
      es: { q: "¿Me ayudan a preparar formularios de inmigración?", a: "Brindamos asistencia administrativa para completar y organizar formularios migratorios, de forma clara y ordenada. También ofrecemos ayuda para organizar sus documentos y fechas." },
      en: { q: "Do you help prepare immigration forms?", a: "We provide administrative assistance to complete and organize immigration forms, clearly and in order. We also help organize your documents and dates." },
      links: [["Preparación de Formularios", "Preparación de Formularios", "/preparacion-de-formularios/"]],
      keys: [["llenar formularios", 8], ["llenar mis formularios", 8], ["llenar los formularios", 8], ["preparacion de formularios", 9], ["preparar formularios", 8], ["formularios", 6], ["formulario", 4], ["llenar", 5], ["forms", 6], ["form preparation", 9], ["fill out", 6], ["filling", 6], ["paperwork", 6], ["documentos", 3], ["papeles", 5]]
    },
    {
      id: "cita",
      es: { q: "¿Necesito cita?", a: "Sí, la oficina atiende solo por cita. Llame o envíe un mensaje de texto al 561-632-3671, o envíe un mensaje en la página de inicio." },
      en: { q: "Do I need an appointment?", a: "Yes. The office is by appointment only. Call or text us at 561-632-3671, or send a message with our contact form." },
      keys: [["necesito cita", 9], ["necesito una cita", 9], ["agendo una cita", 9], ["agendar", 8], ["agendar cita", 9], ["una cita", 7], ["cita", 6], ["citas", 6], ["reservar", 6], ["appointment", 8], ["appointments", 8], ["schedule", 7], ["book", 5], ["make an appointment", 9]]
    },
    {
      id: "agendar",
      es: { q: "¿Cómo agendo una cita?", a: "La oficina atiende solo por cita. Llame o envíe un mensaje de texto al 561-632-3671, o envíe un mensaje en la página de inicio." },
      en: { q: "How do I schedule an appointment?", a: "The office is by appointment only. Call or text us at 561-632-3671, or send a message with our contact form." },
      keys: [["como agendo", 30], ["como agendar", 30], ["como hago una cita", 30], ["como hago cita", 30], ["como pido una cita", 30], ["como saco una cita", 30], ["como reservo", 30], ["como puedo agendar", 30], ["como solicito una cita", 30], ["how do i schedule", 30], ["how do i make an appointment", 30], ["how do i book", 30], ["how to schedule", 30], ["how can i schedule", 30], ["how can i make an appointment", 30], ["how do i set up", 30]]
    },
    {
      id: "sincita",
      es: { q: "¿Puedo llegar sin cita?", a: "No. La oficina atiende solo por cita. Llame o envíe un mensaje de texto al 561-632-3671, o envíe un mensaje en la página de inicio." },
      en: { q: "Can I walk in without an appointment?", a: "No. The office is by appointment only. Call or text us at 561-632-3671, or send a message with our contact form." },
      keys: [["sin cita", 14], ["llegar sin", 12], ["sin una cita", 14], ["walk in", 14], ["walk ins", 14], ["without an appointment", 14], ["without appointment", 14], ["drop in", 12], ["pasar sin", 10], ["sin previo aviso", 10]]
    },
    {
      id: "donde",
      es: { q: "¿Dónde están?", a: "En PR Immigration Application Services, 2393 S Congress Ave, Palm Springs, FL 33406. Atendemos solo por cita; llame o envíe un mensaje de texto al 561-632-3671." },
      en: { q: "Where are you located?", a: "At PR Immigration Application Services, 2393 S Congress Ave, Palm Springs, FL 33406. We see clients by appointment only. Call or text us at 561-632-3671. Service available in English and Spanish." },
      links: [["Cómo llegar en Google Maps", "Directions on Google Maps", MAPS], ["Palm Springs", "Palm Springs", "/palm-springs/"]],
      keys: [["donde estan", 12], ["donde queda", 12], ["donde esta", 10], ["donde estan ubicados", 12], ["ubicacion", 9], ["ubicados", 9], ["direccion", 9], ["address", 9], ["oficina", 6], ["office", 6], ["palm springs", 9], ["cerca de mi", 8], ["near me", 8], ["where are you", 12], ["where is", 8], ["located", 8], ["location", 9], ["como llegar", 9], ["directions", 8], ["donde", 5], ["where", 5], ["s congress", 9], ["congress ave", 9]]
    },
    {
      id: "sucursal",
      es: { q: "¿Tienen sucursales?", a: "Nuestra oficina está en 2393 S Congress Ave, Palm Springs, FL 33406. No tenemos sucursales en otros pueblos. Atendemos solo por cita; llame o envíe un mensaje de texto al 561-632-3671." },
      en: { q: "Do you have other offices?", a: "Our office is at 2393 S Congress Ave, Palm Springs, FL 33406. We do not have offices in other towns. By appointment only; call or text us at 561-632-3671." },
      keys: [["tienen sucursal", 30], ["tienen sucursales", 30], ["tienen una oficina", 30], ["tienen otra oficina", 30], ["otras oficinas", 30], ["otra oficina", 30], ["sucursal", 20], ["sucursales", 20], ["do you have an office", 30], ["do you have a branch", 30], ["do you have other", 30], ["other offices", 30], ["another office", 30], ["branch", 20], ["branches", 20], ["do you have offices", 30]]
    },
    {
      id: "pueblos",
      es: { q: "¿A qué pueblos atienden?", a: "Atendemos a clientes de estas áreas desde nuestra oficina en Palm Springs, FL: Lake Clarke Shores (unos 5 minutos), Lake Worth Beach (unos 8 a 10 minutos), Atlantis (unos 8 a 10 minutos), Greenacres (unos 11 minutos), Haverhill (unos 11 minutos), West Palm Beach (unos 13 a 15 minutos al centro), Lantana (unos 13 minutos), South Palm Beach (unos 13 minutos) y Hypoluxo (unos 14 a 15 minutos). Los tiempos son aproximados, en tráfico ligero. No tenemos sucursales en otros pueblos." },
      en: { q: "Which towns do you serve?", a: "We see clients from these areas at our office in Palm Springs, FL: Lake Clarke Shores (about 5 minutes), Lake Worth Beach (about 8 to 10 minutes), Atlantis (about 8 to 10 minutes), Greenacres (about 11 minutes), Haverhill (about 11 minutes), West Palm Beach (about 13 to 15 minutes to downtown), Lantana (about 13 minutes), South Palm Beach (about 13 minutes), and Hypoluxo (about 14 to 15 minutes). Drive times are approximate, in light traffic. We do not have offices in other towns." },
      keys: [["pueblos", 9], ["pueblo", 8], ["que areas", 9], ["areas", 7], ["area", 5], ["zonas", 7], ["ciudades", 7], ["ciudad", 5], ["atienden en", 6], ["sirven a", 6], ["towns", 9], ["town", 7], ["cities", 7], ["city", 5], ["which areas", 9], ["areas do you serve", 10], ["do you serve", 7], ["you serve", 7], ["cerca", 3], ["nearby", 6]]
    },
    {
      id: "idiomas",
      es: { q: "¿Atienden en español?", a: "Sí. Atendemos en español e inglés." },
      en: { q: "Is service available in English and Spanish?", a: "Yes. Service available in English and Spanish." },
      keys: [["en espanol", 10], ["hablan espanol", 10], ["espanol", 8], ["ingles", 8], ["en ingles", 10], ["idioma", 8], ["idiomas", 8], ["spanish", 8], ["english", 8], ["language", 8], ["languages", 8], ["bilingual", 8], ["bilingue", 8], ["speak", 6], ["hablan", 6]]
    },
    {
      id: "telefono",
      es: { q: "¿Cuál es el teléfono?", a: "561-632-3671. También puede enviar un mensaje de texto o enviar un mensaje en la página de inicio." },
      en: { q: "What is your phone number?", a: "561-632-3671. You can call or text us, or send a message with our contact form." },
      keys: [["telefono", 10], ["numero", 7], ["numero de telefono", 11], ["llamar", 7], ["llamarles", 7], ["contactar", 7], ["contacto", 6], ["como los contacto", 10], ["como contacto", 10], ["phone", 9], ["phone number", 11], ["call you", 8], ["call", 5], ["contact", 7], ["reach you", 8], ["number", 6], ["formulario de contacto", 8], ["contact form", 8]]
    },
    {
      id: "texto",
      es: { q: "¿Puedo enviarles un mensaje de texto?", a: "Sí. Puede enviar un mensaje de texto al 561-632-3671." },
      en: { q: "Can I send you a text message?", a: "Yes. You can send a text message to 561-632-3671." },
      keys: [["mensaje de texto", 11], ["mensajes de texto", 11], ["texto", 8], ["textear", 8], ["sms", 9], ["text message", 11], ["text you", 9], ["text us", 9], ["can i text", 11], ["text", 6], ["mandar mensaje", 7], ["escribirles", 7], ["escribir", 4], ["mensaje", 4]]
    },
    {
      id: "abogados",
      es: { q: "¿Son abogados?", a: "No. No somos abogados y no ofrecemos asesoría legal. Brindamos apoyo administrativo, preparación de formularios y organización de documentos. Si necesita asesoría o representación legal, consulte con un abogado de inmigración o un representante acreditado." },
      en: { q: "Are you attorneys?", a: "No. We are not attorneys and we do not offer legal advice. We provide administrative support, form preparation, and document organization. If you need legal advice or legal representation, you should consult an immigration attorney or an accredited representative." },
      keys: [["son abogados", 14], ["es abogada", 14], ["son abogadas", 14], ["abogado", 9], ["abogada", 9], ["abogados", 9], ["licencia", 9], ["licenciados", 9], ["licenciada", 9], ["acreditado", 9], ["acreditada", 9], ["attorney", 9], ["attorneys", 9], ["lawyer", 9], ["lawyers", 9], ["licensed", 9], ["accredited", 9], ["represent", 9], ["representar", 9], ["representacion", 9], ["notario", 9], ["notary", 9]]
    },
    {
      id: "garantia",
      es: { q: "¿Garantizan que me aprueben el trámite?", a: "No. Nuestro servicio es de apoyo administrativo. No garantizamos resultados ni tiempos de aprobación." },
      en: { q: "Do you guarantee approval?", a: "No. Our service is administrative support. We do not guarantee results or approval times." },
      keys: [["garantizan", 12], ["garantia", 10], ["garantizar", 10], ["garantizado", 10], ["garantiza", 10], ["aprueben", 10], ["aprobacion", 10], ["aprobar", 9], ["guarantee", 12], ["guarantees", 12], ["guaranteed", 12], ["approval", 10], ["approved", 9], ["approve", 9], ["how long does it take", 8], ["cuanto tarda", 8], ["cuanto demora", 8], ["tiempo de aprobacion", 12]]
    },
    {
      id: "documentos",
      es: { q: "¿Puedo enviar mis documentos o el número de caso por el formulario de la página?", a: "No. Por favor no envíe documentos ni números de caso por ese formulario." },
      en: { q: "Can I send documents or a case number through the website form?", a: "No. Please do not send documents or case numbers through that form." },
      keys: [["enviar documentos", 12], ["enviar mis documentos", 12], ["mandar documentos", 11], ["numero de caso", 12], ["numero del caso", 12], ["receipt number", 12], ["case number", 12], ["send documents", 12], ["send my documents", 12], ["upload", 9], ["adjuntar", 9], ["mandar mis documentos", 12], ["documentos por el formulario", 13]]
    },
    {
      id: "horario",
      es: { q: "¿Cuál es el horario?", a: "La oficina atiende solo por cita. Llámenos o envíenos un mensaje de texto para agendar." },
      en: { q: "What are your hours?", a: "The office is by appointment only. Call us or text us to schedule." },
      keys: [["horario", 10], ["horarios", 10], ["hora de atencion", 10], ["a que hora", 9], ["abren", 8], ["cierran", 8], ["abierto", 8], ["abiertos", 8], ["estan abiertos", 10], ["hours", 10], ["open", 7], ["opening", 7], ["close", 6], ["closing", 6], ["sabado", 8], ["domingo", 8], ["saturday", 8], ["sunday", 8], ["weekend", 8], ["fin de semana", 8], ["what time", 9]]
    }
  ];

  var QUICK = ["services", "cita", "donde", "pueblos", "idiomas"];

  var LEGAL = {
    es: "No somos abogados y no ofrecemos asesoría legal, así que no podemos orientarle sobre su caso. Si necesita asesoría legal o representación legal, debe consultar con un abogado de inmigración o un representante acreditado. Para preguntas sobre nuestro servicio de apoyo administrativo, llámenos o envíenos un mensaje de texto al 561-632-3671.",
    en: "We are not attorneys and we do not offer legal advice, so we cannot advise you about your case. If you need legal advice or legal representation, you should consult an immigration attorney or an accredited representative. For questions about our administrative support service, call us or text us at 561-632-3671."
  };
  var PRICE = {
    es: "Los precios no se publican en este sitio. Para preguntar, llame o envíe un mensaje de texto al 561-632-3671.",
    en: "Prices are not posted on this website. To ask, call or text us at 561-632-3671."
  };
  var FALLBACK = {
    es: "No estoy seguro de esa pregunta. Llame o envíe un mensaje de texto al 561-632-3671, o envíe un mensaje en la página de inicio.",
    en: "I'm not sure about that one. Call or text us at 561-632-3671, or send a message with our contact form."
  };
  var HELLO = {
    es: "¡Hola! ¿En qué le puedo ayudar? Puede preguntarme por nuestros servicios, las citas o la ubicación de la oficina.",
    en: "Hello! How can I help? You can ask about our services, appointments, or the office location."
  };
  var THANKS = {
    es: "Con gusto. Si necesita algo más, llámenos o envíenos un mensaje de texto al 561-632-3671.",
    en: "You're welcome. If you need anything else, call us or text us at 561-632-3671."
  };

  function strip(s) {
    s = String(s || "").toLowerCase().replace(/&/g, " and ");
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function norm(s) { return " " + strip(s) + " "; }

  function has(hay, phrase) {
    var base = strip(phrase);
    if (!base) return false;
    var opts = [base, base + "s"];
    if (/(s|sh|ch|x|z)$/.test(base)) opts.push(base + "es");
    for (var i = 0; i < opts.length; i++) {
      if (hay.indexOf(" " + opts[i] + " ") !== -1) return true;
    }
    return false;
  }
  function hasAny(hay, list) {
    for (var i = 0; i < list.length; i++) if (has(hay, list[i])) return true;
    return false;
  }

  /* Intent lists (accents removed, lower case). */
  var LEGAL_TRIGGERS = [
    "califico", "calificar", "califica", "calificamos", "calificado", "elegible", "elegibilidad", "eligible", "eligibility", "qualify", "qualified", "qualification",
    "puedo aplicar", "debo aplicar", "puedo solicitar", "debo solicitar", "me conviene", "should i apply", "can i apply", "should i file", "do i need to file",
    "que formulario", "cual formulario", "que forma debo", "cual forma", "which form", "what form should", "what form do i", "what form do i need",
    "mi caso", "my case", "mi situacion", "my situation", "mi tramite",
    "fecha limite", "plazo", "vencio", "vencida", "vencido", "deadline", "overstay", "expired",
    "deportacion", "deportar", "deportado", "deportada", "deport", "deportation", "asilo", "asylum", "juez", "judge", "corte", "court", "ice", "arrestado", "arrestaron", "antecedentes", "criminal record", "arrested",
    "negaron", "negada", "negado", "denegaron", "denegada", "rechazaron", "rechazada", "denied", "rejected", "denial",
    "me aprobaran", "me van a aprobar", "van a aprobar", "probabilidad", "probabilidades", "posibilidad", "posibilidades", "chances", "chance", "odds", "will i be approved", "will it be approved", "will i get approved",
    "asesoria legal", "consejo legal", "legal advice", "arreglar mis papeles", "arreglar papeles", "legalizar", "legalize", "que visa", "which visa", "waiver"
  ];
  var PRICE_TRIGGERS = [
    "precio", "precios", "cuanto cuesta", "cuanto cobran", "cuanto es", "cuanto sale", "cuanto vale", "cuanto me cobran", "cuanto cobra", "cobran", "cobro", "costo", "costos", "cuesta", "tarifa", "tarifas", "por hora", "honorarios", "barato", "caro", "gratis", "gratuito",
    "price", "prices", "pricing", "how much", "cost", "costs", "fee", "fees", "rate", "rates", "hourly", "per hour", "charge", "charges", "cheap", "expensive", "free", "quote", "cotizacion", "presupuesto"
  ];
  var HELLO_ONLY = /^ ?(hola|buenas|buenos dias|buenas tardes|buenas noches|hello|hi|hey|good morning|good afternoon|good evening) ?$/;
  var THANKS_ONLY = /^ ?(gracias|muchas gracias|thanks|thank you|ok gracias|ok thanks|ok thank you|listo gracias) ?$/;
  var WA_RE = /\bw(?:h)?a(?:t)?s\s?a+p+\b|\bguasap\b/;
  var EN_WORDS = ["the", "you", "your", "do you", "how", "what", "where", "when", "are you", "can i", "do i", "is there", "hours", "price", "cost", "appointment", "attorney", "lawyer", "office", "located", "help", "services", "walk in", "text", "call", "work permit", "citizenship", "which", "language", "translate", "translation", "guarantee", "documents", "qualify", "eligible"];
  var ES_WORDS = ["que", "como", "donde", "cuando", "cuanto", "cuanta", "ustedes", "necesito", "puedo", "tienen", "hacen", "ayudan", "son", "estan", "cita", "citas", "sin", "mi", "para", "por", "oficina", "abogado", "abogados", "servicios", "precio", "precios", "hola", "gracias", "califico", "documentos", "formulario", "formularios", "espanol", "ingles"];

  function detectLang(text, pageLang) {
    var n = norm(text), e = 0, s = 0, i;
    if (/[\u00bf\u00a1\u00f1\u00e1\u00e9\u00ed\u00f3\u00fa]/i.test(String(text))) s += 2;
    for (i = 0; i < EN_WORDS.length; i++) if (has(n, EN_WORDS[i])) e++;
    for (i = 0; i < ES_WORDS.length; i++) if (has(n, ES_WORDS[i])) s++;
    if (pageLang === "es" && e >= 2 && e > s) return "en";
    if (pageLang === "en" && s >= 2 && s > e) return "es";
    return pageLang;
  }

  function townIn(n) {
    for (var i = 0; i < TOWNS.length; i++) {
      for (var k = 0; k < TOWNS[i].keys.length; k++) {
        if (has(n, TOWNS[i].keys[k])) return TOWNS[i];
      }
    }
    return null;
  }

  function scoreEntry(entry, n) {
    var s = 0;
    for (var i = 0; i < entry.keys.length; i++) {
      if (has(n, entry.keys[i][0])) s += entry.keys[i][1];
    }
    return s;
  }

  function entryById(id) {
    for (var i = 0; i < ENTRIES.length; i++) if (ENTRIES[i].id === id) return ENTRIES[i];
    return null;
  }

  /* Returns {type, id?, town?} where type is one of:
     entry, town, legal, price, text, hello, thanks, fallback */
  function classify(text) {
    var n = norm(text);
    if (n.trim() === "") return { type: "fallback" };
    if (HELLO_ONLY.test(strip(text))) return { type: "hello" };
    if (THANKS_ONLY.test(strip(text))) return { type: "thanks" };
    if (WA_RE.test(strip(text))) return { type: "entry", id: "texto" };
    if (hasAny(n, LEGAL_TRIGGERS)) return { type: "legal" };
    if (hasAny(n, PRICE_TRIGGERS)) return { type: "price" };
    var town = townIn(n);
    var best = 0, second = 0, bestId = null;
    for (var i = 0; i < ENTRIES.length; i++) {
      var s = scoreEntry(ENTRIES[i], n);
      if (s > best) { second = best; best = s; bestId = ENTRIES[i].id; }
      else if (s > second) second = s;
    }
    if (town && !(bestId === "donde" && has(n, "palm springs") && best >= 9 && !has(n, town.keys[0]))) {
      if (best < 12 || bestId === "pueblos" || bestId === "donde" || bestId === "idiomas") return { type: "town", town: town };
    }
    if (best < 5) return { type: "fallback" };
    if (best - second < 2) return { type: "fallback" };
    return { type: "entry", id: bestId };
  }

  function answerFor(result, lang) {
    var L = lang === "en" ? "en" : "es";
    var out = { text: "", links: [], cta: false };
    if (result.type === "entry") {
      var e = entryById(result.id);
      out.text = e[L].a;
      out.links = (e.links || []).map(function (l) { return { label: l[L === "en" ? 1 : 0], href: l[2] }; });
      out.id = e.id;
    } else if (result.type === "town") {
      var t = result.town;
      out.text = L === "es"
        ? "Atendemos a clientes de " + t.name + " desde nuestra oficina en Palm Springs, FL (2393 S Congress Ave). " + t.name + " queda a " + t.es + ", en tráfico ligero. No tenemos una oficina en " + t.name + ". Atendemos solo por cita; llame o envíe un mensaje de texto al 561-632-3671."
        : "We see clients from " + t.name + " at our office in Palm Springs, FL (2393 S Congress Ave). " + t.name + " is " + t.en + " away, in light traffic. We do not have an office in " + t.name + ". By appointment only; call or text us at 561-632-3671.";
      out.links = [{ label: t.name, href: t.path }];
      out.id = "town";
    } else if (result.type === "legal") {
      out.text = LEGAL[L]; out.cta = true; out.id = "legal";
    } else if (result.type === "price") {
      out.text = PRICE[L]; out.cta = true; out.id = "price";
    } else if (result.type === "hello") {
      out.text = HELLO[L]; out.id = "hello";
    } else if (result.type === "thanks") {
      out.text = THANKS[L]; out.id = "thanks";
    } else {
      out.text = FALLBACK[L]; out.cta = true; out.id = "fallback";
    }
    return out;
  }

  function reply(text, pageLang) {
    var lang = detectLang(text, pageLang === "en" ? "en" : "es");
    var r = classify(text);
    var a = answerFor(r, lang);
    a.lang = lang;
    a.type = r.type;
    return a;
  }

  var api = {
    ENTRIES: ENTRIES, UI: UI, QUICK: QUICK, TOWNS: TOWNS,
    LEGAL: LEGAL, PRICE: PRICE, FALLBACK: FALLBACK, HELLO: HELLO, THANKS: THANKS,
    classify: classify, answerFor: answerFor, reply: reply, detectLang: detectLang
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (!root || !root.document) return;

  var doc = root.document;
  var pageLang = (doc.documentElement.getAttribute("lang") || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es";
  var T = UI[pageLang];
  var LINK_RE = /(561-632-3671|2393 S Congress Ave, Palm Springs, FL 33406|página de inicio|contact form)/g;
  var started = false;
  var rootEl, panel, launcher, log, live, input;

  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function linked(parent, text) {
    var p = el("p");
    var parts = String(text).split(LINK_RE);
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      var a = null;
      if (part === "561-632-3671") { a = el("a", null, part); a.href = TEL; }
      else if (part.indexOf("2393 S Congress") === 0) { a = el("a", null, part); a.href = MAPS; a.target = "_blank"; a.rel = "noopener"; }
      else if (part === "página de inicio") { a = el("a", null, part); a.href = "/#contacto"; }
      else if (part === "contact form") { a = el("a", null, part); a.href = "/en/#contact"; }
      if (a) p.appendChild(a); else p.appendChild(doc.createTextNode(part));
    }
    parent.appendChild(p);
  }

  function ctaRow() {
    var row = el("div", "prc-cta");
    var c = el("a", null, T.call); c.href = TEL; c.setAttribute("aria-label", T.callAria);
    var t = el("a", null, T.text); t.href = SMS; t.setAttribute("aria-label", T.textAria);
    row.appendChild(c); row.appendChild(t);
    return row;
  }

  function announce(text) {
    if (!live) return;
    live.textContent = "";
    root.setTimeout(function () { live.textContent = text; }, 30);
  }

  function scrollToNode(node) {
    if (!log || !node) return;
    var top = node.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop;
    log.scrollTop = Math.max(0, top - 8);
  }

  function addUser(text) {
    var m = el("div", "prc-msg prc-user");
    m.appendChild(el("p", null, text));
    log.appendChild(m);
    return m;
  }

  function addBot(a) {
    var m = el("div", "prc-msg prc-bot");
    if (a.lang && a.lang !== pageLang) m.setAttribute("lang", a.lang);
    linked(m, a.text);
    if (a.links && a.links.length) {
      var wrap = el("div", "prc-links");
      for (var i = 0; i < a.links.length; i++) {
        var l = el("a", null, a.links[i].label);
        l.href = a.links[i].href;
        if (/^https?:/.test(a.links[i].href)) { l.target = "_blank"; l.rel = "noopener"; }
        wrap.appendChild(l);
      }
      m.appendChild(wrap);
    }
    if (a.cta) m.appendChild(ctaRow());
    log.appendChild(m);
    return m;
  }

  function suggestions() {
    var wrap = el("div", "prc-suggest");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", T.suggested);
    wrap.appendChild(el("p", "prc-suggest-label", T.orChoose));
    for (var i = 0; i < ENTRIES.length; i++) {
      (function (e) {
        var b = el("button", "prc-chip prc-chip-wide", e[pageLang].q);
        b.type = "button";
        b.addEventListener("click", function () { askEntry(e.id); });
        wrap.appendChild(b);
      })(ENTRIES[i]);
    }
    return wrap;
  }

  function askEntry(id) {
    var e = entryById(id);
    var u = addUser(e[pageLang].q);
    var a = answerFor({ type: "entry", id: id }, pageLang);
    a.lang = pageLang;
    addBot(a);
    announce(a.text);
    scrollToNode(u);
  }

  function askText(text) {
    var cleaned = String(text || "").trim();
    if (!cleaned) return;
    var u = addUser(cleaned);
    var a = reply(cleaned, pageLang);
    var b = addBot(a);
    if (a.type === "fallback" && !log.querySelector(".prc-suggest")) log.appendChild(suggestions());
    announce(a.text);
    scrollToNode(u);
  }

  function greet() {
    var m = el("div", "prc-msg prc-bot");
    m.appendChild(el("p", null, T.greeting));
    log.appendChild(m);
    var quick = el("div", "prc-quick");
    quick.setAttribute("role", "group");
    quick.setAttribute("aria-label", T.common);
    for (var i = 0; i < QUICK.length; i++) {
      (function (id) {
        var e = entryById(id);
        var label = pageLang === "es"
          ? { services: "Servicios", cita: "¿Necesito cita?", donde: "¿Dónde están?", pueblos: "Pueblos que atienden", idiomas: "¿Atienden en español?" }[id]
          : { services: "Services", cita: "Do I need an appointment?", donde: "Where are you?", pueblos: "Towns we serve", idiomas: "Languages" }[id];
        var b = el("button", "prc-chip", label);
        b.type = "button";
        b.addEventListener("click", function () { askEntry(id); });
        quick.appendChild(b);
      })(QUICK[i]);
    }
    log.appendChild(quick);
  }

  var ICON_CHAT = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.8 3 2.5 6.4 2.5 10.7c0 2.4 1.4 4.5 3.5 5.9-.1 1.3-.6 2.6-1.5 3.7a.5.5 0 0 0 .5.8c2.1-.2 3.9-1 5.2-2 .8.2 1.6.3 2.3.3 5.2 0 9.5-3.4 9.5-7.7S17.2 3 12 3zm-4 8.8a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M6.2 5.1 5.1 6.2 10.9 12l-5.8 5.8 1.1 1.1L12 13.1l5.8 5.8 1.1-1.1L13.1 12l5.8-5.8-1.1-1.1L12 10.9z"/></svg>';

  function openPanel() {
    if (!started) { started = true; greet(); log.scrollTop = 0; announce(T.greeting); }
    panel.hidden = false;
    rootEl.className = "prc prc-open";
    launcher.setAttribute("aria-expanded", "true");
    launcher.setAttribute("aria-label", T.close);
    launcher.innerHTML = ICON_CLOSE;
    panel.focus();
  }
  function closePanel() {
    panel.hidden = true;
    rootEl.className = "prc";
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", T.open);
    launcher.innerHTML = ICON_CHAT;
    launcher.focus();
  }

  function build() {
    if (doc.getElementById("prc")) return;
    rootEl = el("div", "prc"); rootEl.id = "prc"; rootEl.lang = pageLang;

    panel = el("div", "prc-panel"); panel.id = "prc-panel"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-labelledby", "prc-title"); panel.tabIndex = -1;

    var header = el("div", "prc-header");
    var titles = el("div");
    titles.appendChild(el("span", "prc-kicker", T.kicker));
    var h = el("h2", null, T.title); h.id = "prc-title";
    titles.appendChild(h);
    header.appendChild(titles);
    var x = el("button", "prc-close"); x.type = "button"; x.setAttribute("aria-label", T.close); x.innerHTML = ICON_CLOSE;
    x.addEventListener("click", closePanel);
    header.appendChild(x);

    var note = el("p", "prc-note", T.note);

    log = el("div", "prc-log"); log.id = "prc-log";

    var contact = el("div", "prc-contact"); contact.setAttribute("role", "group"); contact.setAttribute("aria-label", T.contactGroup);
    var c1 = el("a", null, T.call); c1.href = TEL; c1.setAttribute("aria-label", T.callAria);
    var c2 = el("a", null, T.text); c2.href = SMS; c2.setAttribute("aria-label", T.textAria);
    contact.appendChild(c1); contact.appendChild(c2);

    var form = el("form", "prc-composer");
    input = el("input"); input.type = "text"; input.maxLength = 300; input.autocomplete = "off";
    input.placeholder = T.placeholder; input.setAttribute("aria-label", T.askLabel);
    var send = el("button", null, T.send); send.type = "submit"; send.setAttribute("aria-label", T.sendAria);
    form.appendChild(input); form.appendChild(send);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = "";
      askText(v);
      input.focus();
    });

    panel.appendChild(header); panel.appendChild(note); panel.appendChild(log); panel.appendChild(contact); panel.appendChild(form);

    launcher = el("button", "prc-launcher"); launcher.type = "button";
    launcher.setAttribute("aria-controls", "prc-panel"); launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-haspopup", "dialog"); launcher.setAttribute("aria-label", T.open);
    launcher.innerHTML = ICON_CHAT;
    launcher.addEventListener("click", function () { if (panel.hidden) openPanel(); else closePanel(); });

    live = el("div", "prc-sr"); live.setAttribute("aria-live", "polite"); live.setAttribute("aria-atomic", "true");

    rootEl.appendChild(panel); rootEl.appendChild(launcher); rootEl.appendChild(live);
    doc.body.appendChild(rootEl);
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel && !panel.hidden) { e.preventDefault(); closePanel(); }
    });
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", build); else build();
})(typeof window !== "undefined" ? window : globalThis);
