// Spanish text. The page is written in English in index.html; this file holds the
// Spanish version of every piece of text, keyed the same way.
//
//   ui        page text: key -> HTML (the key is the data-i18n attribute in index.html)
//   projects  per project (by id): title, period, summary, bullets, links (labels only)
//
// Anything missing here stays in English.

window.ES = {
  ui: {
    "status.open": "disponible · mayo 2027",
    "tab.readme": "LEEME.md",
    "tab.projects": "proyectos/",
    "tab.skills": "habilidades.toml",
    "tab.experience": "experiencia.log",
    "tab.education": "educacion.txt",
    "tab.contact": "contacto.txt",
    "tab.resume": "curriculum.pdf ↓",
    "tree.readme": "LEEME.md",
    "tree.projects": "▾ proyectos/",
    "tree.skills": "habilidades.toml",
    "tree.experience": "experiencia.log",
    "tree.education": "educacion.txt",
    "tree.resume": "curriculum.pdf",
    "tree.contact": "contacto.txt",

    "readme.prompt": "<b>bryan@fit</b>:<i>~</i>$ cat LEEME.md",
    "readme.role": "Ingeniero de software · B.S. en Ingeniería de Software, Florida Tech, mayo 2027 · Melbourne / Miami, FL",
    "readme.lede": "Trabajo en todas las capas: firmware ESP32 para un reloj inteligente Bluetooth que diseñé, instaladores en Bash y autenticación para un servidor casero autoalojado, un semestre de simulaciones de gráficos por computadora, y Armament, un RPG sandbox 2D que estoy construyendo solo en Godot. Busco un puesto de ingeniería de software para recién graduados a partir de mayo de 2027, en Florida o remoto.",
    "readme.btn.projects": "./proyectos --todos",
    "readme.btn.resume": "curriculum.pdf",
    "stat.1": "<b>4 días</b><span>batería · reloj inteligente, prototipo 2</span>",
    "stat.2": "<b>~10.000</b><span>sistemas estelares generados en Armament</span>",
    "stat.3": "<b>~100 / sem</b><span>respuestas de LLM evaluadas en Handshake AI</span>",
    "stat.4": "<b>EN · ES</b><span>inglés y español con fluidez</span>",
    "now.label": "# ahora",
    "now.1": "Proyecto de último año: Home Network Solutions, instaladores en Bash y autenticación",
    "now.2": "Construyendo <a href=\"https://aurora-projects.github.io/armament-site/\" rel=\"noopener\">Armament RPG</a> en Godot (publicado bajo mi nombre de desarrollador, Aurora)",
    "now.3": "Me gradúo en mayo de 2027 · abierto a puestos de software, embebidos, gráficos y videojuegos",

    "projects.prompt": "<b>bryan@fit</b>:<i>~</i>$ ls -l proyectos/ --sort=impacto",
    "projects.th.name": "nombre",
    "projects.th.what": "qué",
    "projects.th.stack": "stack",
    "projects.th.year": "año",
    "projects.run": "<b>bryan@fit</b>:<i>~</i>$ ./proyectos <span class=\"flag\" data-flag>--todos</span>",
    "filter.all": "--todos",
    "filter.embedded": "--embebidos",
    "filter.graphics": "--graficos",
    "filter.systems": "--sistemas",
    "filter.games": "--juegos",
    "filter.ai": "--ia",
    "filter.web": "--web",
    "filter.mobile": "--movil",
    "filter.data": "--datos",
    "projects.hint": "Haz clic en cualquier imagen para ampliarla. El código fuente está enlazado en cada tarjeta.",
    "projects.empty": "Todavía no hay nada en esta categoría.",

    "skills.prompt": "<b>bryan@fit</b>:<i>~</i>$ cat habilidades.toml",
    "skills.1": "[lenguajes]",
    "skills.2": "[embebidos]",
    "skills.3": "[sistemas_y_herramientas]",
    "skills.4": "[practica]",
    "skills.1.list": "<li>Java</li><li>Python</li><li>C/C++</li><li>GDScript</li><li>SQL</li><li>Bash</li><li>JavaScript</li><li>Ensamblador (básico)</li>",
    "skills.2.list": "<li>ESP32</li><li>Arduino</li><li>Firmware para microcontroladores</li><li>Bluetooth</li><li>Periféricos táctiles</li><li>Optimización de energía / batería</li><li>Prototipado rápido</li>",
    "skills.3.list": "<li>Linux (Ubuntu)</li><li>Scripts de shell</li><li>Git y GitHub</li><li>Docker</li><li>Godot</li><li>Ollama</li><li>Jira / Scrum</li><li>CAD en SolidWorks</li>",
    "skills.4.list": "<li>Diseño orientado a objetos</li><li>Estructuras de datos</li><li>Bases de datos relacionales</li><li>Evaluación y QA de salidas de LLM</li><li>Depuración sobre hardware real</li>",

    "exp.prompt": "<b>bryan@fit</b>:<i>~</i>$ tail experiencia.log",
    "exp.1.title": "Entrenador de modelos de IA <span class=\"org\">· Handshake AI (contrato, remoto)</span>",
    "exp.1.list": "<li>Evalué y califiqué salidas de grandes modelos de lenguaje con rúbricas detalladas de corrección, razonamiento y seguimiento de instrucciones para producir datos de entrenamiento y validación.</li><li>Revisé ~100 respuestas del modelo por semana en tareas de programación, matemáticas, lenguaje y patrones visuales.</li><li>Completé un proyecto interno/de cliente de principio a fin; obtuve la credencial <em>Model Validation 2 – Expert</em> (Credly).</li>",
    "exp.2.title": "Asociado de datos de inventario y precios <span class=\"org\">· ProPlay Games, Miami, FL</span>",
    "exp.2.list": "<li>Fijé precios del inventario de cartas coleccionables según datos de mercado en vivo y registré precio, ID y estado de cada carta en la base de datos de la tienda.</li><li>Mantuve registros precisos del inventario de alto valor, procesando cientos de cartas por semana.</li>",

    "edu.prompt": "<b>bryan@fit</b>:<i>~</i>$ cat educacion.txt",
    "edu.school.meta": "Melbourne, FL · B.S. en Ingeniería de Software · GPA 3.14 · graduación prevista mayo 2027",
    "edu.school.courses": "<strong>Cursos:</strong> Sistemas Operativos, Gráficos por Computadora, Ingeniería de Software, Pruebas de Software, Introducción a la Gestión de Proyectos, Ecuaciones Diferenciales y Álgebra Lineal.",
    "edu.certs.title": "Certificaciones",
    "edu.certs.list": "<li>Model Validation 2 – Expert, Handshake AI (Credly)</li><li>Certificación técnica SolidProfessor (CAD en SolidWorks), mayo 2021</li>",
    "edu.work": "Ciudadano estadounidense, autorizado para trabajar sin patrocinio.",

    "contact.prompt": "<b>bryan@fit</b>:<i>~</i>$ cat contacto.txt",
    "contact.copy": "copiar correo",
    "contact.resume": "curriculum.pdf",
    "contact.where": "Melbourne, FL / Miami, FL · remoto también funciona.",
    "foot.top": "volver arriba ↑",
    "status.issues": "✓ sin problemas",
    "tools.theme": "tema",
    "copied": "copiado ✓"
  },

  projects: {
    "oppia": {
      title: "Oppia (código abierto)",
      period: "Primavera 2025",
      summary: "[Contribución a la plataforma de aprendizaje Oppia — detalles por añadir.]",
      links: ["Fork en GitHub"]
    },
    "armament": {
      title: "Armament RPG",
      period: "Proyecto indie en solitario · Godot 4.7, GDScript · alfa, en desarrollo",
      summary: "Un RPG sandbox original al estilo de Terraria y Starbound. Parece 2D, pero el mundo son cinco carriles de cubos bajo una cámara en perspectiva, así que construyes, cavas y peleas en profundidad. Elige una raza y una clase, construye una nave y viaja por una galaxia generada proceduralmente de ~10.000 sistemas.",
      bullets: [
        "Mundo de bloques por chunks con líquidos que fluyen, polvo que cae, texturas conectadas y un motor de iluminación propio que corre en su propio hilo, más un gestor de oclusión para reducir el costo de renderizado.",
        "Galaxias, sistemas, planetas, clima, pueblos y horarios de NPC se generan a partir de semillas, arquetipos y planos reutilizables; Venus, la primera ubicación de la historia, está hecha a mano sobre el mismo generador.",
        "Sistema de hechizos modular y guiado por datos: los hechizos nuevos se componen de piezas reutilizables sin tocar el código central.",
        "Naves construidas celda a celda con kits de piezas; todos los tiles, bloques, sprites y la interfaz en pixel art son originales. Planeo un lanzamiento comercial.",
        "Nota: el sitio del juego acredita a \"Aurora\"; ese es mi nombre de desarrollador, que uso por privacidad. El proyecto es mío."
      ],
      links: ["Sitio del juego", "Bitácora de desarrollo"]
    },
    "smart-watch": {
      title: "Reloj inteligente Bluetooth",
      period: "Jun 2025 – Sep 2025",
      summary: "Un dispositivo de muñeca construido desde cero: selección de componentes, diseño de la placa y firmware propio que maneja una pantalla táctil, radio Bluetooth y batería sobre un ESP32.",
      bullets: [
        "Diagnostiqué tres fallos del primer prototipo (batería que se agotaba rápido, enlace Bluetooth que se caía, entrada táctil poco fiable) midiendo el consumo y registrando los eventos de conexión.",
        "Reescribí el manejo de conexión y la gestión de energía para el segundo prototipo.",
        "Validé el segundo prototipo con pruebas de uso de varios días; aguanta el uso diario con hasta 4 días de batería por carga."
      ]
    },
    "local-ai": {
      title: "Asistente de IA sin conexión (LLM local)",
      period: "Proyecto personal · Ago 2026 · construido con ayuda de IA",
      summary: "Un asistente de IA de línea de comandos que corre por completo en mi propia PC contra un modelo Llama 3.2 servido localmente por Ollama, así que no se llama a ninguna API en la nube. Usé un asistente de IA para generar un curso de seis lecciones con su código, y luego instalé y ejecuté cada lección en mi PC con Windows.",
      bullets: [
        "Memoria de conversación (el historial completo se reenvía a /api/chat de Ollama en cada turno), respuestas en streaming, y ventana de contexto y temperatura configurables.",
        "Llamada a herramientas: el modelo puede pedir leer un archivo local; el script ejecuta la función y devuelve el resultado para la respuesta final del modelo.",
        "Manejo de errores para un servidor de modelos detenido al arrancar, una conexión perdida a mitad del chat, un archivo inexistente y entrada vacía; las transcripciones de mis ejecuciones están en el repositorio.",
        "Solo biblioteca estándar de Python (urllib, json); el script de cada lección se construye sobre el anterior."
      ],
      links: ["Código"]
    },
    "location-tracker": {
      title: "Rastreador de ubicación de amigos",
      period: "Proyecto personal · Primavera 2026 · Android",
      summary: "Una app Android para compartir tu ubicación en vivo con amigos. Cada teléfono recibe un ID corto. Agregas amigos por su ID y sus posiciones aparecen como marcadores en un mapa.",
      bullets: [
        "Observa el GPS del teléfono con expo-location y escribe las coordenadas en una Firebase Realtime Database cada 5 segundos, con inicio de sesión anónimo de Firebase.",
        "Lista de amigos guardada en el dispositivo con AsyncStorage; los amigos se dibujan como marcadores en un mapa de react-native-maps, con Encuéntrame e indicaciones de Google Maps con un toque.",
        "Compilada como APK instalable de Android con perfiles de EAS Build."
      ],
      links: ["Código"]
    },
    "cursor-effects": {
      title: "Cursor Effects (personalizador de cursor tipo gacha)",
      period: "Proyecto personal · Primavera 2026 · app de escritorio en Python",
      summary: "Un juguete de escritorio que dibuja efectos animados (fuego, nubes de polvo, hojas girando) alrededor del cursor del ratón. Desbloqueas efectos nuevos tirando en un aleatorizador tipo gacha.",
      bullets: [
        "Overlay PyQt6 sin marco, siempre encima y transparente a los clics, que sigue al cursor y reproduce animaciones PNG cuadro a cuadro, más una animación de clic aparte desde un escuchador global del ratón.",
        "Variantes teñidas de color del efecto de fuego base; cada efecto combina animaciones de reposo, estela y clic.",
        "Tirada ponderada (70 % común, ~29 % raro, ~1 % legendario) con animaciones de revelado según la rareza, y una ventana de catálogo arrastrable para equipar los efectos desbloqueados. Los desbloqueos se guardan en JSON."
      ],
      links: ["Código"]
    },
    "singing-animatronic": {
      title: "Animatrónico cantante",
      period: "Proyecto personal · Verano 2024 · Arduino",
      summary: "Firmware para un personaje animatrónico que canta. Reproduce canciones desde un módulo MP3, mueve la boca servo al ritmo del audio y parpadea con ojos LED animados.",
      bullets: [
        "Controla un módulo reproductor MP3 serial con tramas de comando crudas por SoftwareSerial. Los botones saltan pistas; un codificador rotatorio, leído con interrupciones de hardware, ajusta el volumen y pausa.",
        "Sincronía labial: una lectura analógica del nivel de audio abre la boca servo cuando cruza un umbral que escala con el volumen, y luego la cierra suavemente.",
        "Ojos de matriz LED WS2812 de 4×8 manejados con FastLED, con una animación de parpadeo temporizada de varios cuadros."
      ],
      links: ["Código"]
    },
    "hns": {
      title: "Home Network Solutions",
      period: "Proyecto de último año CSE 4101 · equipo de 4 · Otoño 2026, en curso",
      summary: "Una plataforma de servidor casero autoalojado. Soy dueño de los instaladores en Bash que descargan, instalan y configuran las herramientas de la plataforma en Ubuntu, y construí el sistema de hash de contraseñas para las credenciales de usuario.",
      bullets: [
        "Los instaladores descargan, instalan y configuran cada servicio sobre una instalación limpia de Ubuntu Server.",
        "Sistema de hash de contraseñas para las credenciales de usuario.",
        "Mis compañeros se encargan de los servicios Jellyfin y Pi-hole; todo corre en contenedores Docker y se coordina por Git."
      ],
      links: ["Portal del proyecto", "Código"]
    },
    "camera-trajectory": {
      title: "Animación de trayectoria de cámara con interpolación en grupos de Lie",
      period: "CSE 5280 Gráficos por Computadora · Abr 2026",
      summary: "Trayectorias de cámara suaves a través de fotogramas clave 3D interpolando en el grupo de Lie SE(3) en lugar de mezclar matrices ingenuamente, de modo que cada cuadro intermedio sigue siendo una transformación rígida válida.",
      bullets: [
        "Interpolación geodésica entre poses clave con los mapas exponencial y logarítmico de SE(3).",
        "Comparación lado a lado con la interpolación euclidiana ingenua: la trayectoria en el grupo de Lie mantiene la rotación ortogonal (det = 1) donde la ingenua se desvía.",
        "Órbita cerrada de 8 fotogramas clave a altura constante, renderizada cuadro a cuadro en una animación."
      ],
      links: ["Código"]
    },
    "ray-tracer": {
      title: "Trazador de rayos",
      period: "CSE 5280 Gráficos por Computadora · Abr 2026",
      summary: "Un trazador de rayos escrito desde cero que renderiza una escena de tres esferas (mate, reflectante y de vidrio) sobre un piso reflectante desde vistas frontal, lateral y superior.",
      bullets: [
        "Intersección rayo–esfera y rayo–plano, sombreado, sombras, reflexión y refracción.",
        "Modelo de cámara con posición y dirección de vista configurables."
      ],
      links: ["Código"]
    },
    "space-carving": {
      title: "Reconstrucción 3D por tallado de espacio",
      period: "CSE 5280 Gráficos por Computadora · Abr 2026",
      summary: "Reconstruye un objeto 3D a partir de 20 vistas de cámara calibradas tallando los vóxeles que quedan fuera de las siluetas, y luego convierte la nube de puntos en una malla.",
      bullets: [
        "Extracción de siluetas multivista y tallado de vóxeles.",
        "Reconstrucción de superficie de Poisson de la nube de puntos tallada (227 mil puntos) con Open3D."
      ],
      links: ["Código"]
    },
    "evacuation": {
      title: "Evacuación de edificio y cinemática de brazo robótico",
      period: "CSE 5280 Gráficos por Computadora · Feb – Mar 2026",
      summary: "Una simulación de evacuación de un edificio de tres plantas (25 agentes, pisos conectados por escaleras), ampliada con un brazo robótico que usa cinemática inversa para alcanzar y mover agentes.",
      bullets: [
        "Los agentes recorren pisos y escaleras hacia las salidas; se registra el número de evacuados en cada paso.",
        "Brazo robótico resuelto con cinemática inversa, con predicción del efector final y selección de grupos como objetivo."
      ],
      links: ["Brazo robótico", "Evacuación"]
    },
    "particles": {
      title: "Fuerzas sociales multipartícula y penalizaciones de plano de planta",
      period: "CSE 5280 Gráficos por Computadora · Feb 2026",
      summary: "Partículas guiadas hacia una meta a través de un plano de planta por descenso de gradiente sobre un campo de costo, con penalizaciones de pared (cuadrática, exponencial, logarítmica) y fuerzas sociales isotrópicas y anisotrópicas entre partículas.",
      bullets: [
        "Comparé cómo el radio de influencia y la forma de la penalización cambian la trayectoria, y dónde se atasca cada una (pasillos estrechos, «cubetas» simétricas).",
        "Analicé el comportamiento de oscilación y bloqueo de los modelos isotrópico y anisotrópico en cuellos de botella."
      ],
      links: ["Partículas", "Plano de planta"]
    },
    "os": {
      title: "Sistemas operativos: semáforos, API de procesos, OS/161",
      period: "CSE 4001 Sistemas Operativos · Otoño 2025",
      summary: "Problemas clásicos de concurrencia resueltos con semáforos, más trabajo práctico con la API de procesos de Unix y nuevas llamadas al sistema en el kernel educativo OS/161.",
      bullets: [
        "Productor/consumidor, lector/escritor (con prioridad al escritor) y filósofos comensales (incluida la solución asimétrica) con una clase de semáforo propia.",
        "Programas que ejercitan fork / exec / wait y comunicación entre procesos en Linux.",
        "Implementé nuevas llamadas al sistema en el kernel OS/161."
      ],
      links: ["Semáforos", "API de procesos"]
    },
    "ecpla": {
      title: "ECPLA, mercado de artesanos locales",
      period: "CSE 4410 Introducción a la Gestión de Proyectos · equipo · en curso",
      summary: "Una aplicación web de mercado donde artesanos locales publican productos y los compradores buscan, compran, reseñan y devuelven. Desarrollada en sprints de Scrum seguidos en Jira, con informes de estado por sprint.",
      links: ["Código"]
    },
    "signaldesk": {
      title: "SignalDesk, chequeo de salud de flujos de trabajo",
      period: "Reto para pasantía en ciencia de datos · Ago 2026",
      summary: "Una prueba para casa de ~45 minutos: un script que recorre eventos de uso del producto, calcula tasas de éxito por flujo de trabajo y señala «puntos ciegos» donde el modelo está muy seguro pero los humanos rechazan la salida.",
      bullets: [
        "Revisión básica de calidad de datos con manejo general de excepciones para campos faltantes o mal tipados.",
        "Breve informe escrito con hallazgos, supuestos y próximos pasos."
      ],
      links: ["Código"]
    }
  }
};
