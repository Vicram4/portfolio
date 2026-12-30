import type { Project } from "@/content/types";
import buscador from "./buscador.webp";
import cover from "./cover.webp";
import ficha from "./ficha.webp";
import dia from "./dia.webp";
import movil from "./movil.webp";
import tren from "./tren.webp";
import arquitectura from "./arquitectura.webp";

// Datos tomados de PROGRESS.md y sobre.html de madrid-en-vivo, y de la web publicada
// (capturas del 30-dic-2026). No añadir nada que no esté allí.
export const mapadrid: Project = {
  slug: "mapadrid",
  title: "Mapadrid",
  year: 2026,
  featured: true,
  summary: {
    es: "Madrid en tiempo real sobre un mapa 3D: los autobuses de la EMT, los trenes de Cercanías y las estaciones de BiciMAD, con la luz que hay en la ciudad en ese momento. Como un radar de aviones, pero con la ciudad. Se puede seguir a cada vehículo o buscar una línea, un barrio o una estación.",
    en: "Madrid in real time on a 3D map: EMT buses, Cercanías commuter trains and BiciMAD bike stations, under the light the city has at that very moment. Like a flight radar, but for the city. You can follow any vehicle or search for a line, a neighbourhood or a station.",
  },
  kind: {
    es: "Proyecto personal · Web pública · En desarrollo",
    en: "Personal project · Live site · In development",
  },
  role: {
    es: "Idea, diseño y desarrollo",
    en: "Idea, design and development",
  },
  duration: {
    es: "nov. 2026 – actualidad",
    en: "Nov 2026 – present",
  },
  stack: [
    "JavaScript",
    "MapLibre GL JS",
    "WebGL",
    "Vercel Functions",
    "API de la EMT",
    "OpenStreetMap",
  ],
  links: {
    live: "https://mapadrid.vercel.app",
  },
  liveKind: "site",
  liveNote: {
    es: "Datos reales en directo. Al abrirla, una línea puede tardar unos minutos en mostrar sus autobuses.",
    en: "Live, real data. When you open it, a line may take a few minutes to show its buses.",
  },
  cover: {
    src: cover,
    alt: {
      es: "Mapadrid al atardecer: el centro de Madrid en 3D, con tejados de teja y ventanas encendidas, y decenas de autobuses de la EMT con su número de línea alrededor de Cibeles. Abajo, una panorámica de la ciudad que hace de reloj, a las 18:06, con el nombre en neón, y los contadores: EMT, 677 en vivo; Cercanías, 92 en vivo; Interurbanos, 1193 según horario; BiciMAD, 669 estaciones; Tráfico, simulado.",
      en: "Mapadrid at dusk: central Madrid in 3D, with tiled roofs and lit windows, and dozens of EMT buses with their line number around Cibeles. Below, a city skyline that works as a clock, at 18:06, with the name in neon, and the counters: EMT, 677 live; Cercanías, 92 live; Intercity, 1193 by timetable; BiciMAD, 669 stations; Traffic, simulated.",
    },
  },

  stats: [
    {
      value: "238",
      label: { es: "líneas de la EMT con su recorrido", en: "EMT lines with their full route" },
    },
    {
      value: "192",
      label: {
        es: "paradas consultadas por turnos para ver toda la ciudad",
        en: "stops queried in turns to cover the whole city",
      },
    },
    { value: "0 €", label: { es: "de coste: planes gratuitos", en: "cost: free plans only" } },
  ],

  goal: {
    es: "Ver cómo se mueve Madrid de un vistazo, con datos reales: un mapa vistoso, con la luz de cada hora, donde autobuses y trenes circulan en directo, que funcione en el móvil y no cueste nada mantener.",
    en: "See how Madrid moves at a glance, with real data: a striking map, lit according to the time of day, where buses and trains move live, that works on a phone and costs nothing to run.",
  },
  challenge: {
    es: "La EMT da la posición de los autobuses por paradas y con un límite diario de consultas, así que no se puede preguntar por toda la ciudad a cada momento. Además, cada fuente va a su ritmo: un autobús cambia de posición cada 2 minutos aproximadamente, Renfe publica cada 20 segundos y de los interurbanos solo hay horarios. El mapa tiene que moverse con fluidez y dejar claro en todo momento qué es real, qué es estimado y qué es simulado.",
    en: "The EMT provides bus positions per stop and with a daily query limit, so you can’t ask about the whole city at every moment. On top of that, each source has its own pace: a bus’s position changes roughly every 2 minutes, Renfe publishes every 20 seconds and intercity buses only have timetables. The map has to move smoothly while always making clear what is real, what is estimated and what is simulated.",
  },

  features: [
    {
      group: { es: "En el mapa", en: "On the map" },
      items: {
        es: [
          "Autobuses de la EMT en vivo, como modelos en 3D; entre una posición y la siguiente, su avance se estima siguiendo su recorrido.",
          "Trenes de Cercanías en vivo, con los datos abiertos de Renfe y el color de su línea.",
          "Estaciones de BiciMAD con sus bicis y anclajes libres, al acercarse.",
          "Interurbanos y urbanos de otros municipios según el horario oficial del Consorcio, medio transparentes y avisados como no reales.",
        ],
        en: [
          "Live EMT buses, as 3D models; between one position and the next, their progress is estimated along their route.",
          "Live Cercanías commuter trains, using Renfe’s open data and each line’s colour.",
          "BiciMAD stations with their available bikes and docks, when you zoom in.",
          "Intercity buses and town buses elsewhere in the region, placed by the Consorcio’s official timetable, drawn half-transparent and labelled as not real.",
        ],
      },
    },
    {
      group: { es: "La luz de cada hora", en: "The light of each hour" },
      items: {
        es: [
          "Noche, amanecer, día o atardecer según la hora real de Madrid, con las sombras hacia donde toca y las ventanas y farolas encendidas de noche.",
          "Una panorámica de la ciudad hace de reloj: se arrastra para ver Madrid a otra hora, siempre marcada como «hora simulada».",
          "«Ver un día en un minuto»: 24 horas de luz y tráfico simulado a cámara rápida.",
        ],
        en: [
          "Night, dawn, day or dusk according to the real time in Madrid, with shadows falling the right way and windows and street lamps lit at night.",
          "A city skyline works as a clock: drag it to see Madrid at another time, always labelled as simulated.",
          "“See a day in a minute”: 24 hours of light and simulated traffic, sped up.",
        ],
      },
    },
    {
      group: { es: "Buscar y consultar", en: "Search and details" },
      items: {
        es: [
          "Un solo buscador para líneas, autobuses, trenes, estaciones, BiciMAD, pueblos y barrios, con los resultados agrupados.",
          "Ficha con forma de frontal del vehículo y letrero luminoso: destino, próxima parada, por dónde va del recorrido y antigüedad del último dato real.",
          "Al elegir un autobús o un tren, la cámara lo sigue.",
          "Cada tipo de vehículo se puede ocultar, y la web lo recuerda.",
        ],
        en: [
          "A single search box for lines, buses, trains, stations, BiciMAD, towns and neighbourhoods, with grouped results.",
          "A card shaped like the front of the vehicle, with an LED sign: destination, next stop, progress along the route and the age of the last real data.",
          "When you pick a bus or a train, the camera follows it.",
          "Each type of vehicle can be hidden, and the site remembers your choice.",
        ],
      },
    },
    {
      group: { es: "En desarrollo", en: "In development" },
      items: {
        es: [
          "Volver a ver lo ocurrido: guardar los datos para reproducir cómo se movió la ciudad, sin salir de los 0 €.",
          "Imagen para compartir y un vídeo corto de presentación.",
        ],
        en: [
          "Replay what happened: storing the data to play back how the city moved, while staying at €0.",
          "A sharing image and a short presentation video.",
        ],
      },
    },
  ],

  decisions: [
    {
      title: { es: "Ninguna clave en el navegador", en: "No keys in the browser" },
      text: {
        es: "La página nunca habla directamente con la EMT ni con Renfe: lo hacen funciones de Vercel, con las claves de la EMT guardadas como secretos. Cada respuesta se guarda entre 20 y 60 segundos en la red de Vercel, así que muchas visitas a la vez no multiplican las consultas.",
        en: "The page never talks to the EMT or Renfe directly: Vercel functions do, with the EMT keys stored as secrets. Each response is cached for 20 to 60 seconds on Vercel’s network, so many simultaneous visits don’t multiply the queries.",
      },
    },
    {
      title: { es: "Más datos donde se mira", en: "More data where you’re looking" },
      text: {
        es: "La ciudad entera se consulta por turnos, 32 paradas por ronda. Al acercarse, la página pide además los cuadros de unos 2 km que están a la vista, con las paradas justas para cubrir cada línea y un tope por hora para no pasar del límite diario de la EMT.",
        en: "The whole city is queried in turns, 32 stops per round. When you zoom in, the page also requests the roughly 2 km squares in view, using just enough stops to cover each line and an hourly cap to stay within the EMT’s daily limit.",
      },
    },
    {
      title: { es: "Fluido también en 3D", en: "Smooth in 3D too" },
      text: {
        es: "Los vehículos se dibujan con WebGL propio dentro del mapa, sin añadir otra librería 3D. Los edificios aparecen a partir de cierto zoom y en el móvil hay menos tráfico simulado. Si el aparato va justo, la página quita por sí sola sombras, brillo de farolas y coches.",
        en: "Vehicles are drawn with custom WebGL inside the map, without adding another 3D library. Buildings appear from a certain zoom level and there is less simulated traffic on phones. If the device struggles, the page drops shadows, street-lamp glow and cars on its own.",
      },
    },
    {
      title: { es: "Sincera con los datos", en: "Honest about the data" },
      text: {
        es: "Cada elemento dice lo que es: en vivo, según horario, estimado o simulado. Los vehículos dibujados al pie son a la vez leyenda e interruptores, y una página explica qué es real y qué no, incluso qué parte de la ciudad es solo un dibujo.",
        en: "Every element says what it is: live, by timetable, estimated or simulated. The vehicles drawn at the bottom are both legend and switches, and a page explains what is real and what isn’t, including which parts of the city are just a drawing.",
      },
    },
    {
      title: { es: "Lo más simple posible", en: "As simple as possible" },
      text: {
        es: "JavaScript sin framework y MapLibre para el mapa. Unos scripts de Node preparan de antemano calles, recorridos, vías, horarios y lugares en archivos compactos, así que la web no necesita base de datos.",
        en: "Framework-free JavaScript and MapLibre for the map. A few Node scripts prepare streets, routes, tracks, timetables and places ahead of time as compact files, so the site needs no database.",
      },
    },
  ],

  stackDetail: [
    {
      layer: { es: "Web", en: "Website" },
      items: ["JavaScript", "MapLibre GL JS", "WebGL", "OpenFreeMap", "HTML", "CSS"],
    },
    {
      layer: { es: "Datos", en: "Data" },
      items: [
        "API de la EMT (MobilityLabs)",
        "Datos abiertos de Renfe",
        "Datos abiertos del CRTM",
        "OpenStreetMap",
        "Node.js",
      ],
    },
    {
      layer: { es: "Infraestructura", en: "Infrastructure" },
      items: ["Vercel", "Vercel Functions", "Cloudflare Web Analytics"],
    },
  ],

  gallery: [
    {
      src: ficha,
      size: "large",
      caption: {
        es: "Ficha de un autobús, con su letrero y su avance por la línea",
        en: "A bus card, with its LED sign and its progress along the line",
      },
      alt: {
        es: "Centro de Madrid en 3D al atardecer con un autobús seleccionado. Su ficha imita el frontal del vehículo, con el letrero luminoso «15 La Elipa», y dice: autobús 3387 de la EMT, 2 minutos para llegar a Sol-Sevilla, última posición real hace 38 segundos. Debajo, el botón «Dejar de seguir».",
        en: "Central Madrid in 3D at dusk with a bus selected. Its card imitates the front of the vehicle, with the LED sign “15 La Elipa”, and reads: EMT bus 3387, 2 minutes to Sol-Sevilla, last real position 38 seconds ago. Below, the “Stop following” button.",
      },
    },
    {
      src: movil,
      size: "tall",
      caption: {
        es: "En el móvil, con la ciudad al atardecer",
        en: "On a phone, with the city at dusk",
      },
      alt: {
        es: "Mapadrid en tamaño móvil: el buscador, el centro de Madrid en 3D con autobuses de la EMT y su número de línea, la panorámica que hace de reloj a las 18:06 y, debajo, los cinco tipos de vehículos con sus contadores.",
        en: "Mapadrid at phone size: the search box, central Madrid in 3D with EMT buses and their line numbers, the skyline clock at 18:06 and, below, the five types of vehicle with their counters.",
      },
    },
    {
      src: dia,
      size: "large",
      caption: {
        es: "La misma ciudad a mediodía, arrastrando el reloj",
        en: "The same city at noon, by dragging the clock",
      },
      alt: {
        es: "Centro de Madrid en 3D de día, con tejados de teja, calles claras y el arbolado del Retiro. El reloj marca las 12:00 con el aviso «hora simulada», y el botón dice «Volver a la hora real».",
        en: "Central Madrid in 3D by day, with tiled roofs, light streets and the trees of El Retiro. The clock shows 12:00 with the label “simulated time”, and the button reads “Back to real time”.",
      },
    },
    {
      src: buscador,
      size: "half",
      caption: {
        es: "Un solo buscador para líneas, sitios y estaciones",
        en: "A single search box for lines, places and stations",
      },
      alt: {
        es: "Buscador con «Alcalá» escrito y los resultados agrupados: en sitios y estaciones, Alcalá de Henares, sus estaciones de Cercanías, Valverde de Alcalá y Nueva Alcalá; en líneas de autobús, la 28 de la EMT y la interurbana 260, marcada «según horario».",
        en: "Search box with “Alcalá” typed and grouped results: under places and stations, Alcalá de Henares, its Cercanías stations, Valverde de Alcalá and Nueva Alcalá; under bus lines, EMT line 28 and intercity line 260, labelled “by timetable”.",
      },
    },
    {
      src: tren,
      size: "half",
      caption: {
        es: "Un tren de Cercanías en vivo, con datos de Renfe",
        en: "A live Cercanías train, with data from Renfe",
      },
      alt: {
        es: "Un tren de la línea C5 seleccionado sobre el mapa al atardecer, entre autobuses de la EMT. Su ficha roja dice: tren 19709 de Cercanías, parado en Embajadores, vía 2, posición real de Renfe hace 15 segundos.",
        en: "A line C5 train selected on the map at dusk, among EMT buses. Its red card reads: Cercanías train 19709, stopped at Embajadores, platform 2, real position from Renfe 15 seconds ago.",
      },
    },
    {
      src: arquitectura,
      size: "large",
      caption: {
        es: "Arquitectura: la web en Vercel y unas funciones que consultan a la EMT y a Renfe, con las claves a salvo",
        en: "Architecture: the site on Vercel and functions that query the EMT and Renfe, with the keys kept safe",
      },
      alt: {
        es: "Diagrama de arquitectura. El navegador carga por HTTPS la web en Vercel, hecha con MapLibre GL, JavaScript, WebGL y CSS. Unos scripts de Node.js preparan de antemano los datos de OpenStreetMap, la EMT, el CRTM y Renfe, y OpenFreeMap da el mapa base. La web pide los datos en vivo a funciones de Vercel, con las claves como secretos y una caché de 20 a 60 segundos, que consultan la API MobilityLabs de la EMT (autobuses y BiciMAD) y los datos abiertos de Cercanías de Renfe.",
        en: "Architecture diagram. The browser loads the site on Vercel over HTTPS, built with MapLibre GL, JavaScript, WebGL and CSS. Node.js scripts prepare OpenStreetMap, EMT, CRTM and Renfe data ahead of time, and OpenFreeMap provides the base map. The site requests live data from Vercel functions, with the keys stored as secrets and a 20 to 60-second cache, which query the EMT’s MobilityLabs API (buses and BiciMAD) and Renfe’s Cercanías open data.",
      },
    },
  ],

  credits: {
    es: "Dirigí el proyecto de principio a fin: la idea, las decisiones de producto, diseño y tecnología, la solicitud de acceso a los datos de la EMT y la revisión y prueba de cada parte antes de darla por terminada. Lo desarrollé con Claude Code como asistente de programación.",
    en: "I led the project from start to finish: the idea, the product, design and technology decisions, applying for access to the EMT’s data, and reviewing and testing every part before calling it done. I built it with Claude Code as a coding assistant.",
  },
  notice: {
    es: "No es un servicio oficial de la EMT, del Consorcio Regional de Transportes, de Renfe ni del Ayuntamiento de Madrid. Autobuses, recorridos y BiciMAD: Powered by EMT de Madrid. Horarios de las demás líneas: Powered by CRTM, a partir de sus datos abiertos. Cercanías: origen de los datos, Renfe Operadora (CC BY 4.0). Calles y edificios: © colaboradores de OpenStreetMap.",
    en: "Not an official service of the EMT, the Consorcio Regional de Transportes, Renfe or Madrid City Council. Buses, routes and BiciMAD: Powered by EMT de Madrid. Timetables for the other lines: Powered by CRTM, from its open data. Cercanías: data source, Renfe Operadora (CC BY 4.0). Streets and buildings: © OpenStreetMap contributors.",
  },
};
