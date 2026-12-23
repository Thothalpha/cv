(() => {
  "use strict";
  let term = document.getElementById("term1");
  const screen = document.getElementById("screen");
  const input = document.getElementById("cmdin");
  const form = document.getElementById("form");
  const promptPath = document.getElementById("ppath");
  const titleBar = document.getElementById("wtitle");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const USER = "faycal", HOST = "thothalpha", HOME = "/home/faycal";
  const mailUser = "dragocapital", mailDomain = "protonmail.com";
  const email = () => mailUser + "@" + mailDomain;
  const SUBJ = "Contacto desde tu CV";
  const mailto = () => "mailto:" + email() + "?subject=" + encodeURIComponent(SUBJ);
  const MAIL_OPTS = () => ' <span class="muted">[</span><a href="https://mail.google.com/mail/?view=cm&fs=1&to=' + email() + '&su=' + encodeURIComponent(SUBJ) + '" target="_blank" rel="noopener">gmail</a><span class="muted">] [</span><a href="https://outlook.live.com/mail/0/deeplink/compose?to=' + email() + '&subject=' + encodeURIComponent(SUBJ) + '" target="_blank" rel="noopener">outlook</a><span class="muted">] [</span><a href="#" data-copy="mail">copiar</a><span class="muted">]</span>';
  const LINKEDIN = "https://www.linkedin.com/in/fay%C3%A7al-i-3a4752200/";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const tags = list => list.map(t => '<span class="tag">' + t + '</span>').join("");
  const items = list => list.map(t => '<div class="item">' + t + '</div>').join("");
  const job = (role, when, org) => '<div class="bright">' + role + ' <span class="when">· ' + when + '</span></div>' + (org ? '<div class="ok">' + org + '</div>' : "");

  const ASCII = [
"  ███████╗ █████╗ ██╗   ██╗ ██████╗ █████╗ ██╗",
"  ██╔════╝██╔══██╗╚██╗ ██╔╝██╔════╝██╔══██╗██║",
"  █████╗  ███████║ ╚████╔╝ ██║     ███████║██║",
"  ██╔══╝  ██╔══██║  ╚██╔╝  ██║     ██╔══██║██║",
"  ██║     ██║  ██║   ██║   ╚██████╗██║  ██║███████╗",
"  ╚═╝     ╚═╝  ╚═╝   ╚═╝    ╚═════╝╚═╝  ╚═╝╚══════╝"].join("\n");

  /* ---------- Contenido (idéntico al CV en PDF, versión pública) ---------- */
  const ABOUT = () => '<div class="me"><img src="foto.jpg" alt="Foto de Fayçal Ibghachene Souki" width="96" height="96"><div><div class="bright">Fayçal Ibghachene Souki</div>' +
    '<div class="ok">Desarrollador de software e IA · Responsable de desarrollo en VOTUM LABS</div><div class="muted">Murcia, España</div></div></div><br>' +
    '<div>Desarrollo software e inteligencia artificial aplicada en VOTUM LABS. Me encargo del ciclo completo: entender el problema con el equipo, programar la solución, desplegarla en la nube y mantenerla en producción. Trabajo a diario con IA: Claude Code, agentes y multiagentes, modelos locales y generación de contenido.</div><br>' +
    '<div>Empecé a programar por mi cuenta en 2020 y después me formé con certificados de profesionalidad de nivel 3 en programación y sistemas. Antes instalé fibra óptica y trabajé en hostelería y transporte. De ahí viene mi forma de trabajar: pruebo en modo de solo lectura antes de tocar datos reales, prefiero lo sencillo de mantener y tengo en cuenta la protección de datos desde el principio.</div>';

  const EXPERIENCIA = [
    ["01-votum-labs.md", () => job("Desarrollador de software e IA", "ago. 2026 – actualidad", "VOTUM LABS · Murcia") +
      '<div>Llevo el desarrollo de software, las integraciones y la IA aplicada de la compañía y de sus marcas.</div>' + items([
      "<b>Asistente con IA para SOS by Happy Pets</b> (España e Italia). API en FastAPI con motor de recomendación propio, IA a través de OpenRouter con respuestas en streaming e informes PDF personalizados con ReportLab. Se integra en WordPress como widget y sustituye a la herramienta SaaS anterior.",
      "<b>Privacidad y calidad.</b> Contenido validado por la veterinaria de la marca, política de privacidad propia, conservación de datos limitada a 9 meses y tests automatizados.",
      "<b>Despliegue seguro en AWS EC2:</b> Nginx, systemd, fail2ban con filtros propios, SSH endurecido, copias de seguridad automáticas y despliegue desde GitHub.",
      "<b>Panel de inventario con IA</b> para VOTUM LABS y RUMM (app de escritorio). Lee Odoo y Holded en modo solo lectura, calcula previsión de demanda, punto de pedido y clasificación ABC/XYZ, genera alertas e incluye un asistente de IA. FastAPI, pywebview y compilación con GitHub Actions.",
      "<b>CRM de visita médica (en fase de lanzamiento).</b> Registra visitas médicas y entregas de muestras de Cronidol, Cripets, Sportidol y SOS Pets, con paneles por rol y exportación. Correo de bienvenida, doble factor de autenticación y contraseñas seguras. Tailwind CSS y Chart.js.",
      "<b>Stock entre Holded y Decathlon (Mirakl) para RUMM</b>, empresa socia: script en Python con cron en AWS, probado en simulación y con avisos por Telegram.",
      "<b>Terminal de fichaje NFC para Odoo 18:</b> ESP32 con lector RC522, reloj RTC y cola offline en microSD. Llavero NFC diseñado en 3D.",
      "<b>Localizadores de puntos de venta</b> de SOS Pets (España e Italia) y Cronidol (España), integrados en las webs oficiales: mapas en My Maps con buscador por código postal que muestra el punto más cercano, con geolocalización gratuita sin la API de Google.",
      "<b>Además:</b> agentes de IA sobre Odoo e informe trimestral del área de desarrollo para dirección."])],
    ["02-votum-labs-practicas.md", () => job("Ingeniero de software e integraciones IA · prácticas", "may. – jun. 2026", "VOTUM LABS · Murcia") + items([
      "Agente de IA en AWS que extrae datos de Odoo y calcula KPIs de negocio. Conexión con XML-RPC para autenticar y JSON-RPC para lecturas masivas.",
      "Skills propias para el agente Hermes: consultas por Telegram en lenguaje natural, cálculos sobre facturas y pedidos e informes al momento.",
      "Aplicación de escritorio en C# y .NET (Windows Forms) con acceso a Odoo para filtrar clientes, ventas y pedidos por provincia.",
      "Para RUMM: aplicación en C# que genera códigos de barras, los da de alta en Holded y los publica en Decathlon mediante la API de Mirakl."])],
    ["03-avanza-fibra.md", () => job("Técnico instalador de telecomunicaciones (FTTH)", "jun. – jul. 2023", "Avanza Fibra · Murcia") +
      items(["Instalación de fibra óptica en la reforma de quirófanos del Hospital Clínico Universitario Virgen de la Arrixaca."])],
    ["04-hosteleria.md", () => job("Camarero y encargado de caja", "2016 – 2025 · veranos", "Chiringuito Playa Chica y Kiosco Bar Escuela de Vela Estacio Playa · La Manga") +
      items(["Servicio de barra y sala, cobros en caja y gestión de pedidos."])],
    ["05-otra-experiencia.md", () => job("Otra experiencia", "2015 – 2026") +
      items(["Transporte y reparto (Comercial Colemur, 2021–2022; Takeaway Express, 2024), camarero para eventos (La Torre, 2015–2019; Restaurante Patricia, 2026) y construcción (Escudero Escayolas, 2017)."])]
  ];

  const PROYECTOS = [
    ["agentes-autoalojados.md", "<b>Agentes de IA autoalojados y modelos locales.</b> Hermes Agent en AWS EC2, en Docker con Ollama y en escritorio, por Telegram. Modelos abiertos (DeepSeek, Qwen, Gemma) con LM Studio para no enviar datos a terceros."],
    ["ciberseguridad-defensiva.md", "<b>Laboratorio Linux y ciberseguridad defensiva.</b> Ubuntu 24.04 con Docker, Oracle XE y VirtualBox, y máquinas virtuales con Debian, Fedora, Arch, Kali y Parrot. Retos de OverTheWire, protección de servidores con fail2ban y nginx, y auditoría de mi propia red con Nmap. Mi objetivo es la seguridad ética (white hat)."],
    ["web-por-encargo.md", "<b>Desarrollo web por encargo.</b> Propuesta de web para un centro de entrenamiento de Murcia, landing de captación en WordPress para campañas de Instagram Ads (Calendly y MailerLite) y reservas con Google Calendar."],
    ["form-d-radar.md", "<b>Form D Radar (prototipo).</b> Ranking de startups a partir de los datos públicos de la SEC, con base SQLite, enriquecimiento con Wikidata, noticias y Hacker News, y sección España con rondas verificadas en el BORME. Python sin dependencias y dashboard estático."],
    ["agente-asesorias.md", "<b>Agente de IA para asesorías (prototipo).</b> FastAPI detrás de Nginx con HTTPS. Lee facturas, tickets y emails, y el código verifica cuadres de IVA y NIF antes de dar el dato por bueno: la IA propone y el código comprueba."]
  ];

  const SKILLS = [
    ["ia-y-agentes.txt", "IA y agentes", ["Claude","Claude Code","Skills, subagentes y comandos","claude-code-templates","ChatGPT","Gemini","DeepSeek","Ingeniería de prompts","Sistemas multiagente","Hermes Agent","OpenRouter","IA conversacional","n8n","Bots de Telegram"]],
    ["ia-local-y-generativa.txt", "IA local y generativa", ["Ollama","LM Studio","Modelos según hardware","Gestión de contexto","Imagen y audio con IA","Contenido con IA"]],
    ["lenguajes.txt", "Lenguajes", ["Python","FastAPI","C# / .NET","PHP / Laravel","SQL","PL/SQL","JavaScript","HTML / CSS","Tailwind CSS","C","Flutter / Dart"]],
    ["cloud-y-sistemas.txt", "Cloud y sistemas", ["AWS EC2","Vercel","Netlify","Supabase","nginx","Docker","Docker Compose","Virtualización","Git / GitHub","GitHub Actions","SSH","cron"]],
    ["linux.txt", "Linux", ["Ubuntu (principal)","Debian","Fedora","Arch","Mint","Kali","Parrot","Bash scripting"]],
    ["integraciones-y-erp.txt", "Integraciones y ERP", ["Odoo","XML-RPC","JSON-RPC","APIs REST","Holded","Mirakl","WordPress"]],
    ["bases-de-datos.txt", "Bases de datos", ["Oracle 21c / XE","MySQL","SQL Developer"]],
    ["hardware-y-redes.txt", "Hardware y redes", ["ESP32 (Arduino)","RFID / NFC","Fibra FTTH","CCTV","Montaje de equipos","Microsoldadura","Impresión 3D"]],
    ["seguridad-y-datos.txt", "Seguridad y datos", ["RGPD desde el diseño","Pruebas en solo lectura","fail2ban","Nmap","OverTheWire"]]
  ];
  const HABILIDADES = ["Autodidacta","Resolución de problemas","Comunicación con perfiles no técnicos","Documentación técnica","Validación médica y legal"];

  const FORMACION = [
    ["certificados.txt", "certificados de profesionalidad", () => items([
      '<span class="bright">IFCD0111</span> · Nivel 3 · Programación en lenguajes estructurados · 175 h de prácticas',
      '<span class="bright">IFCT0609</span> · Nivel 3 · 2024 · Programación de sistemas informáticos · 590 h',
      '<span class="bright">IFCT0210</span> · Nivel 2 · 2022 · Operación de sistemas informáticos · 600 h',
      '<span class="bright">ELES0109</span> · Nivel 2 · 2021 · Megafonía, sonorización y CCTV · 590 h'])],
    ["estudios.txt", "formación", () => items([
      "1.º de Bachillerato de Ciencias y Tecnología · IES Ramón y Cajal · 2016",
      "Educación Secundaria Obligatoria · IES Aljada, Puente Tocinos · 2012",
      "Aprendizaje autodidacta desde 2020 · Desarrollo, Linux, AWS e IA"])],
    ["otra-formacion.txt", "otra formación", () => items([
      "Marketing digital y eCommerce · 80 h · FREMM · 2017",
      "PRL en construcción · 60 h · 2017"])],
    ["permisos.txt", "otros datos", () => items(["Permisos B, A y PER · vehículo propio"])]
  ];
  const IDIOMAS = () => '<div class="h">idiomas</div>' + items(["Español · nativo","Árabe · nativo","Inglés · básico-intermedio","Francés · básico-intermedio"]);
  const CONTACTO = () => '<div class="h">contacto</div>' +
    '<div><span class="muted">ubicación</span> Murcia, España</div>' +
    '<div><span class="muted">email    </span> <a href="' + mailto() + '">' + email() + '</a>' + MAIL_OPTS() + '</div>' +
    '<div><span class="muted">linkedin </span> <a href="' + LINKEDIN + '" target="_blank" rel="noopener">linkedin.com/in/fayçal-i-3a4752200</a></div>';

  /* ---------- Alias (lo que ejecutan los botones) ---------- */
  const ALIASES = {
    whoami: "cat ~/about.txt",
    experiencia: "cat ~/experiencia/*",
    proyectos: "cat ~/proyectos/*",
    skills: "cat ~/skills/*",
    formacion: "cat ~/formacion/*",
    idiomas: "cat ~/idiomas.txt",
    contacto: "cat ~/contacto.vcf",
    ll: "ls -la"
  };
  const block = html => '<div class="block">' + html + '</div>';
  const SECTION = {
    whoami: () => block(ABOUT()),
    experiencia: () => block('<div class="h">experiencia profesional</div>' + EXPERIENCIA.map(e => e[1]()).join("<br>")),
    proyectos: () => block('<div class="h">proyectos técnicos propios</div>' + items(PROYECTOS.map(p => p[1]))),
    skills: () => block('<div class="h">competencias técnicas</div>' + SKILLS.map(s => '<div class="muted"># ' + s[1] + '</div>' + tags(s[2])).join("") + '<br><div class="h">habilidades</div>' + tags(HABILIDADES)),
    formacion: () => block(FORMACION.map(f => '<div class="h">' + f[1] + '</div>' + f[2]()).join("<br>")),
    idiomas: () => block(IDIOMAS()),
    contacto: () => block(CONTACTO())
  };

  /* ---------- Sistema de archivos virtual ---------- */
  const file = (render, size) => ({ type: "file", render, size: size || 0 });
  const dir = (children, extra) => Object.assign({ type: "dir", children }, extra || {});
  const BASHRC = () => '<div class="line"><span class="muted"># ~/.bashrc · alias del CV</span>\n' +
    Object.entries(ALIASES).map(([a, c]) => '<span class="ok">alias</span> ' + a + "='" + esc(c) + "'").join("\n") +
    '\n\n<span class="muted"># si has llegado hasta aquí: prueba también sudo, neofetch o hack</span></div>';
  const SECRETO = () => '<div class="ok">Si has llegado hasta aquí, hablamos el mismo idioma.</div><div>Escríbeme: <a href="' + mailto() + '">' + email() + '</a>' + MAIL_OPTS() + '</div>';

  /* ---------- Juegos ---------- */
  const C_SOURCE = "#include <stdio.h>\n\nint main()\n{\n    int fila, columna, opcion;\n    char jugador_1[10],jugador_2[10];\n    char tablero[8][8] = {\n\n                            {' ',' ','1',' ','2',' ','3',' '},\n\n                            {' ','+','-','+','-','+','-','+'},\n\n                            {'1','|',' ','|',' ','|',' ','|'},\n\n                            {' ','+','-','+','-','+','-','+'},\n\n                            {'2','|',' ','|',' ','|',' ','|'},\n\n                            {' ','+','-','+','-','+','-','+'},\n\n                            {'3','|',' ','|',' ','|',' ','|'},\n\n                            {' ','+','-','+','-','+','-','+'}\n                            };\n\ndo\n{\n    printf(\"\\n1. Un jugador VS CPU.\\n2. Dos jugadores 1 VS 1.\\n3. Salir.\\nElige una opcion: \");\n    scanf(\"%d\",&opcion);\n\n    switch(opcion)\n    {\n        case 1:// Imprimir el tablero\n\n                    for(fila = 0; fila < 8; fila++) {\n\n                        for(columna = 0; columna < 8; columna++) {\n\n                            printf(\"%c \", tablero[fila][columna]);\n\n                        }\n\n                        printf(\"\\n\");\n\n                    } ;break;\n        case 2:     //Dos jugadores\n                    printf(\"\\nEscoge un nombre para el jugador 1:\");\n                    scanf(\"%s\",&jugador_1);\n                    printf(\"\\nEscoge un nombre para el jugador 2:\");\n                    scanf(\"%s\",&jugador_2);\n                    printf(\"\\n  | %s | VS | %s |\\n\\n\",jugador_1,jugador_2);\n\n\n                    // Imprimir el tablero\n                    for(fila = 0; fila < 8; fila++) {\n\n                        for(columna = 0; columna < 8; columna++) {\n\n                            printf(\"%c \", tablero[fila][columna]);\n\n                        }\n\n                        printf(\"\\n\");\n\n                    } ;break;\n\n        default: printf(\"Introduzca una opcion valida\");\n    }\n}while(opcion!=3);\n\n\n\n\n}\n\n";
  const LAUNCHER = "#!/bin/sh\n# 3 en raya · versión web del juego que programé en C mientras aprendía\n# (el código original está en .3_en_raya.c, oculto: míralo con ls -a)\n# Uso: sh 3-en-raya.sh\n\nexec ./3_en_raya --modo cpu\n";
  const C_SOURCE5 = "#define _POSIX_C_SOURCE 200809L\n/*\n * 5 en raya (gomoku) · tú (X) contra la CPU (O)\n * Tablero de 15x15. Gana quien consigue 5 fichas seguidas o más\n * en horizontal, vertical o diagonal.\n *\n * Compilar:  gcc -std=c99 -Wall -Wextra -O2 .5_en_raya.c -o 5_en_raya\n * Ejecutar:  ./5_en_raya\n */\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <time.h>\n#include <unistd.h>   /* isatty */\n\n#define N 15            /* lado del tablero */\n#define VACIO ' '\n#define JUGADOR 'X'\n#define CPU 'O'\n\nstatic char tablero[N][N];\nstatic const int DIR[4][2] = { {0, 1}, {1, 0}, {1, 1}, {1, -1} };   /* →  ↓  ↘  ↙ */\n\nstatic void limpiar_tablero(void)\n{\n    memset(tablero, VACIO, sizeof tablero);\n}\n\nstatic int dentro(int f, int c)\n{\n    return f >= 0 && f < N && c >= 0 && c < N;\n}\n\n/* Tablero compacto (cabe en una ventana de terminal normal):\n *       1  2  3  4 ...\n *    +---------------...+\n *  1 | ·  X  ·  [O] ... |      [O] = última jugada de la CPU\n */\nstatic int ult_f = -1, ult_c = -1;\n\nstatic void dibujar_tablero(void)\n{\n    if (isatty(STDOUT_FILENO)) printf(\"\\033[H\\033[2J\");   /* limpia la pantalla y redibuja */\n    printf(\"\\n     \");\n    for (int c = 0; c < N; c++) printf(\"%2d \", c + 1);\n    printf(\"\\n    +\");\n    for (int c = 0; c < N * 3; c++) putchar('-');\n    printf(\"+\\n\");\n    for (int f = 0; f < N; f++) {\n        printf(\"%3d |\", f + 1);\n        for (int c = 0; c < N; c++) {\n            const char *v = tablero[f][c] == VACIO ? \"\\u00b7\" : tablero[f][c] == JUGADOR ? \"X\" : \"O\";\n            if (f == ult_f && c == ult_c) printf(\"[%s]\", v);\n            else printf(\" %s \", v);\n        }\n        printf(\"|\\n\");\n    }\n    printf(\"    +\");\n    for (int c = 0; c < N * 3; c++) putchar('-');\n    printf(\"+\\n\\n\");\n}\n\n/* Cuenta fichas iguales seguidas desde (f,c) en una dirección, sin contar (f,c). */\nstatic int contar(int f, int c, int df, int dc, char ficha)\n{\n    int n = 0;\n    f += df; c += dc;\n    while (dentro(f, c) && tablero[f][c] == ficha) { n++; f += df; c += dc; }\n    return n;\n}\n\n/* ¿La ficha colocada en (f,c) forma 5 o más en alguna dirección? */\nstatic int hace_cinco(int f, int c)\n{\n    char ficha = tablero[f][c];\n    for (int d = 0; d < 4; d++) {\n        int total = 1 + contar(f, c, DIR[d][0], DIR[d][1], ficha)\n                      + contar(f, c, -DIR[d][0], -DIR[d][1], ficha);\n        if (total >= 5) return 1;\n    }\n    return 0;\n}\n\nstatic int tablero_lleno(void)\n{\n    for (int f = 0; f < N; f++)\n        for (int c = 0; c < N; c++)\n            if (tablero[f][c] == VACIO) return 0;\n    return 1;\n}\n\n/* Valor de una línea según cuántas fichas seguidas haría y cuántos extremos quedan libres. */\nstatic long valor_linea(int seguidas, int libres)\n{\n    if (seguidas >= 5) return 1000000;\n    if (libres == 0) return 0;                       /* línea bloqueada por los dos lados */\n    switch (seguidas) {\n        case 4: return libres == 2 ? 100000 : 12000; /* cuatro abierto / cuatro cerrado */\n        case 3: return libres == 2 ? 10000  : 1000;\n        case 2: return libres == 2 ? 600    : 80;\n        case 1: return libres == 2 ? 20     : 4;\n    }\n    return 0;\n}\n\n/* Puntuación de poner `ficha` en (f,c): suma de las cuatro direcciones. */\nstatic long puntuar(int f, int c, char ficha)\n{\n    long total = 0;\n    for (int d = 0; d < 4; d++) {\n        int df = DIR[d][0], dc = DIR[d][1];\n        int a = contar(f, c, df, dc, ficha), b = contar(f, c, -df, -dc, ficha);\n        int libres = 0;\n        if (dentro(f + (a + 1) * df, c + (a + 1) * dc) && tablero[f + (a + 1) * df][c + (a + 1) * dc] == VACIO) libres++;\n        if (dentro(f - (b + 1) * df, c - (b + 1) * dc) && tablero[f - (b + 1) * df][c - (b + 1) * dc] == VACIO) libres++;\n        total += valor_linea(1 + a + b, libres);\n    }\n    return total;\n}\n\n/* ¿Hay alguna ficha a 2 casillas o menos? Así la CPU solo mira jugadas con sentido. */\nstatic int tiene_vecinos(int f, int c)\n{\n    for (int i = -2; i <= 2; i++)\n        for (int j = -2; j <= 2; j++)\n            if ((i || j) && dentro(f + i, c + j) && tablero[f + i][c + j] != VACIO) return 1;\n    return 0;\n}\n\n/* La CPU elige la casilla que más le ayuda a ella y más estorba al jugador.\n * Atacar pesa un poco más que defender, para que también busque ganar. */\nstatic void jugada_cpu(int *fila, int *col)\n{\n    long mejor = -1;\n    int empates = 0;\n    *fila = N / 2; *col = N / 2;\n    for (int f = 0; f < N; f++)\n        for (int c = 0; c < N; c++) {\n            if (tablero[f][c] != VACIO || !tiene_vecinos(f, c)) continue;\n            long ataque = puntuar(f, c, CPU), defensa = puntuar(f, c, JUGADOR);\n            long v = ataque * 11 / 10 + defensa;\n            if (ataque >= 1000000) v = 10000000;     /* si puede ganar, gana */\n            if (v > mejor) { mejor = v; *fila = f; *col = c; empates = 1; }\n            else if (v == mejor && rand() % ++empates == 0) { *fila = f; *col = c; }\n        }\n    if (mejor < 0)                                   /* sin candidatas: primera casilla libre */\n        for (int f = 0; f < N; f++)\n            for (int c = 0; c < N; c++)\n                if (tablero[f][c] == VACIO) { *fila = f; *col = c; return; }\n}\n\n/* Lee una jugada \"fila columna\" (también \"8,8\"). Devuelve 1 si es válida. */\nstatic int leer_jugada(int *fila, int *col)\n{\n    char linea[64];\n    if (!fgets(linea, sizeof linea, stdin)) exit(0);\n    for (char *p = linea; *p; p++) if (*p == ',' || *p == '-') *p = ' ';\n    if (sscanf(linea, \"%d %d\", fila, col) != 2) {\n        printf(\"Jugada no valida: escribe fila y columna del 1 al %d, por ejemplo 8 8\\n\", N);\n        return 0;\n    }\n    if (*fila < 1 || *fila > N || *col < 1 || *col > N) {\n        printf(\"Fuera del tablero: la fila y la columna van del 1 al %d\\n\", N);\n        return 0;\n    }\n    (*fila)--; (*col)--;\n    if (tablero[*fila][*col] != VACIO) {\n        printf(\"Esa casilla ya esta ocupada.\\n\");\n        return 0;\n    }\n    return 1;\n}\n\n/* Juega una partida completa. Devuelve 'X', 'O' o 'E' (empate). */\nstatic char partida(void)\n{\n    int f, c;\n    limpiar_tablero();\n    ult_f = ult_c = -1;\n    dibujar_tablero();\n    printf(\"Escribe fila y columna, por ejemplo: 8 8\\n\");\n    for (;;) {\n        do { printf(\"Tu jugada (fila columna): \"); fflush(stdout); } while (!leer_jugada(&f, &c));\n        tablero[f][c] = JUGADOR;\n        if (hace_cinco(f, c)) { dibujar_tablero(); return JUGADOR; }\n        if (tablero_lleno())  { dibujar_tablero(); return 'E'; }\n\n        jugada_cpu(&f, &c);\n        tablero[f][c] = CPU;\n        ult_f = f; ult_c = c;\n        dibujar_tablero();\n        printf(\"La CPU juega en %d %d\\n\", f + 1, c + 1);\n        if (hace_cinco(f, c)) return CPU;\n        if (tablero_lleno())  return 'E';\n    }\n}\n\n#ifndef SIN_MAIN\nint main(void)\n{\n    int ganadas = 0, perdidas = 0, empates = 0;\n    char opcion[16];\n    srand((unsigned) time(NULL));\n    for (;;) {\n        printf(\"\\n  5 EN RAYA (gomoku)  · tu (X) contra la CPU (O) · tablero %dx%d\\n\\n\", N, N);\n        printf(\"1. Jugar\\n2. Salir\\n\\nElige una opcion: \"); fflush(stdout);\n        if (!fgets(opcion, sizeof opcion, stdin)) break;\n        if (opcion[0] == '1') {\n            char r = partida();\n            if (r == JUGADOR)  { ganadas++;  printf(\"Has ganado! Cinco en raya.\\n\"); }\n            else if (r == CPU) { perdidas++; printf(\"Gana la CPU. A la proxima.\\n\"); }\n            else               { empates++;  printf(\"Empate: tablero lleno.\\n\"); }\n        } else if (opcion[0] == '2') {\n            break;\n        } else {\n            printf(\"Introduzca una opcion valida\\n\");\n        }\n    }\n    printf(\"Hasta la proxima. Marcador: %d ganadas, %d perdidas, %d empates\\n\", ganadas, perdidas, empates);\n    return 0;\n}\n#endif\n";
  const LAUNCHER5 = "#!/bin/sh\n# 5 en raya (gomoku) · tablero 15x15, gana quien haga cinco seguidas o más\n# (versión web del programa en C: .5_en_raya.c, oculto: míralo con ls -a)\n# Uso: sh 5-en-raya.sh\n\nexec ./5_en_raya\n";
  const GAME_FILES = { [HOME + "/juegos/3-en-raya.sh"]: "3", [HOME + "/juegos/5-en-raya.sh"]: "5" };

  const fsHome = dir({
    "about.txt": file(() => ABOUT(), 1180),
    "contacto.vcf": file(() => CONTACTO(), 240),
    "idiomas.txt": file(() => IDIOMAS(), 96),
    "foto.jpg": file(() => '<div class="me"><img src="foto.jpg" alt="Foto de Fayçal Ibghachene Souki" width="160" height="160"></div>', 14336),
    "experiencia": dir(Object.fromEntries(EXPERIENCIA.map(e => [e[0], file(() => e[1](), 900)]))),
    "proyectos": dir(Object.fromEntries(PROYECTOS.map(p => [p[0], file(() => items([p[1]]), 420)]))),
    "skills": dir(Object.assign(
      Object.fromEntries(SKILLS.map(s => [s[0], file(() => '<div class="muted"># ' + s[1] + '</div>' + tags(s[2]), 180)])),
      { "habilidades.txt": file(() => '<div class="h">habilidades</div>' + tags(HABILIDADES), 140) })),
    "formacion": dir(Object.fromEntries(FORMACION.map(f => [f[0], file(() => '<div class="h">' + f[1] + '</div>' + f[2](), 260)]))),
    "juegos": dir({
      "3-en-raya.sh": file(() => '<div class="line">' + esc(LAUNCHER) + '</div>', LAUNCHER.length),
      ".3_en_raya.c": file(() => '<div class="line">' + esc(C_SOURCE) + '</div>', C_SOURCE.length),
      "5-en-raya.sh": file(() => '<div class="line">' + esc(LAUNCHER5) + '</div>', LAUNCHER5.length),
      ".5_en_raya.c": file(() => '<div class="line">' + esc(C_SOURCE5) + '</div>', C_SOURCE5.length)
    }),
    ".bashrc": file(BASHRC, 312),
    ".secreto": file(SECRETO, 88),
    ".ssh": dir({}, { locked: true })
  });
  const fsRoot = dir({ home: dir({ faycal: fsHome }) });

  let cwd = HOME, prevDir = HOME;
  const T0 = Date.now();
  const pretty = p => p === HOME ? "~" : p.startsWith(HOME + "/") ? "~" + p.slice(HOME.length) : p;
  const normalize = (path) => {
    if (!path || path === "~") return HOME;
    let p = path.replace(/^~(?=\/|$)/, HOME);
    if (!p.startsWith("/")) p = cwd + "/" + p;
    const parts = [];
    p.split("/").forEach(seg => {
      if (!seg || seg === ".") return;
      if (seg === "..") parts.pop(); else parts.push(seg);
    });
    return "/" + parts.join("/");
  };
  const lookup = abs => {
    let node = fsRoot;
    for (const seg of abs.split("/").filter(Boolean)) {
      if (node.type !== "dir" || !node.children[seg]) return null;
      node = node.children[seg];
    }
    return node;
  };
  const names = (node, all) => Object.keys(node.children).filter(n => all || !n.startsWith(".")).sort((a, b) => a.replace(/^\./, "").localeCompare(b.replace(/^\./, ""), "es"));
  const colorName = (n, node) => (n === "." || n === "..") ? '<span class="path">' + n + '</span>' : node.type === "dir" ? '<span class="path">' + esc(n) + '/</span>' : n.startsWith(".") ? '<span class="muted">' + esc(n) + '</span>' : esc(n);
  const setPrompt = () => { const p = pretty(cwd); promptPath.textContent = p; titleBar.textContent = USER + "@" + HOST + ": " + p; };

  // Expande comodines del tipo dir/* o *.md
  const expand = arg => {
    if (!arg.includes("*")) return [arg];
    const absolute = arg.startsWith("/") || arg.startsWith("~");
    const parts = arg.split("/");
    let cands = [{ shown: parts[0] === "" ? "" : null, path: null }];
    // primer segmento: «/», «~» o relativo al directorio actual
    if (arg.startsWith("/")) cands = [{ shown: "", path: "/" }];
    else if (parts[0] === "~") cands = [{ shown: "~", path: HOME }];
    else cands = [{ shown: null, path: cwd }];
    const segs = absolute ? parts.slice(1) : parts;
    for (let i = 0; i < segs.length; i++) {
      const seg = segs[i], last = i === segs.length - 1, next = [];
      for (const c of cands) {
        const node = lookup(c.path);
        if (!node || node.type !== "dir" || node.locked) continue;
        const join = n => ({ shown: c.shown === null ? n : c.shown + "/" + n, path: (c.path === "/" ? "" : c.path) + "/" + n });
        if (seg === "" ) { if (last) next.push(c); continue; }
        if (!seg.includes("*")) {
          if (seg === "." || seg === "..") { next.push({ shown: c.shown === null ? seg : c.shown + "/" + seg, path: normalize(c.path + "/" + seg) }); continue; }
          if (node.children[seg] && (last || node.children[seg].type === "dir")) next.push(join(seg));
          continue;
        }
        const re = new RegExp("^" + seg.split("*").map(x => x.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$");
        names(node, seg.startsWith(".")).filter(n => re.test(n) && (last || node.children[n].type === "dir")).forEach(n => next.push(join(n)));
      }
      cands = next;
      if (!cands.length) return [arg];
    }
    return cands.map(c => c.shown === "" ? "/" : c.shown);
  };

  /* ---------- Comandos ---------- */
  const NOENT = "No existe el fichero o el directorio";
  const plainText = node => {
    const d = document.createElement("div");
    d.style.cssText = "position:absolute;left:-99999px;top:0;width:900px;white-space:pre-wrap";
    d.innerHTML = node.render(); document.body.appendChild(d);
    d.querySelectorAll(".tag").forEach(t => { const nx = t.nextElementSibling; if (nx && nx.classList.contains("tag")) t.after(" · "); });
    const t = d.innerText.replace(/\n+$/, ""); d.remove();
    return t.split("\n");
  };
  const headTail = (cmd, args) => {
    let n = 10; const files = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "-n") { if (i + 1 >= args.length) return err(cmd + ": la opción requiere un argumento -- 'n'"); n = args[++i]; }
      else if (/^-n.+/.test(a)) n = a.slice(2);
      else if (/^-\d+$/.test(a)) n = a.slice(1);
      else if (a.startsWith("-") && a !== "-") return err(cmd + ": opción inválida -- '" + esc(a.replace(/^-+/, "")) + "'");
      else files.push(a);
    }
    if (!/^\d+$/.test(String(n))) return err(cmd + ": número de líneas no válido: '" + esc(String(n)) + "'");
    n = +n;
    if (!files.length && STDIN) { const part = cmd === "head" ? STDIN.slice(0, n) : (n ? STDIN.slice(-n) : []); return part.length ? '<div class="line">' + esc(part.join("\n")) + "</div>" : ""; }
    if (!files.length) return '<div class="muted">' + cmd + ': indica un archivo. Prueba: ' + cmd + ' -n 5 about.txt</div>';
    return files.map((f, i) => {
      const node = lookup(normalize(f));
      if (!node) return err(cmd + ": no se puede abrir '" + esc(f) + "' para lectura: " + NOENT);
      if (node.type === "dir") return err(cmd + ": error al leer '" + esc(f) + "': Es un directorio");
      const lines = plainText(node), part = cmd === "head" ? lines.slice(0, n) : (n ? lines.slice(-n) : []);
      return (files.length > 1 ? '<div class="muted">' + (i ? "\n" : "") + "==> " + esc(f) + " <==</div>" : "") +
        (part.length ? '<div class="line">' + esc(part.join("\n")) + "</div>" : "");
    }).join("");
  };
  const err = s => '<div class="err">' + s + '</div>';
  const parseFlags = args => {
    const flags = new Set(), rest = [];
    args.forEach(a => { if (/^-[a-zA-Z]+$/.test(a)) a.slice(1).split("").forEach(f => flags.add(f)); else rest.push(a); });
    return { flags, rest };
  };
  const plain = html => { const d = document.createElement("div"); d.innerHTML = html.replace(/<br\s*\/?>/g, "\n").replace(/<\/div>/g, "</div>\n"); return d.textContent; };
  const walk = (node, path, cb) => {
    Object.keys(node.children).forEach(n => {
      const child = node.children[n], p = path + "/" + n;
      if (child.type === "dir") { if (!child.locked) walk(child, p, cb); } else cb(p, child);
    });
  };

  const HELP = [
    ["alias", "alias [nombre ...]", "Muestra los alias definidos en ~/.bashrc."],
    ["cat", "cat [archivo ...]", "Muestra el contenido de los archivos. Admite comodines, por ejemplo: cat proyectos/*"],
    ["cd", "cd [-] [dir]", "Cambia el directorio de trabajo. «cd ..» sube un nivel, «cd» o «cd ~» vuelve a la carpeta personal y «cd -» al directorio anterior."],
    ["clear", "clear", "Limpia la pantalla. También con Ctrl+L."],
    ["date", "date", "Muestra la fecha y la hora."],
    ["echo", "echo [arg ...]", "Escribe los argumentos. Expande $USER, $HOME y $PWD."],
    ["exit", "exit", "Sale del shell."],
    ["grep", "grep [-ir] patrón [ruta]", "Busca un patrón. -i ignora mayúsculas y minúsculas; -r busca dentro de directorios."],
    ["head", "head [-n N] [archivo ...]", "Muestra las primeras líneas de un archivo (10 si no indicas -n)."],
    ["help", "help [orden ...]", "Muestra información sobre las órdenes."],
    ["history", "history", "Muestra el historial de órdenes."],
    ["hostname", "hostname", "Muestra el nombre del equipo."],
    ["id", "id", "Muestra la identidad del usuario."],
    ["ls", "ls [-al] [archivo ...]", "Lista el contenido de un directorio. -a incluye los archivos ocultos; -l usa el formato largo."],
    ["man", "man [orden]", "Muestra la página de manual de una orden."],
    ["pwd", "pwd", "Muestra el directorio de trabajo actual."],
    ["sh", "sh [archivo]", "Ejecuta un script del shell."],
    ["tail", "tail [-n N] [archivo ...]", "Muestra las últimas líneas de un archivo (10 si no indicas -n)."],
    ["tree", "tree [-a] [dir]", "Dibuja el árbol de directorios. -a incluye los ocultos."],
    ["type", "type nombre [nombre ...]", "Indica cómo se interpretaría cada nombre usado como orden."],
    ["uname", "uname [-a]", "Muestra información del sistema."]
  ];

  const CMDS = {
    help: args => {
      if (args.length) return args.map(a => {
        const h = HELP.find(([n]) => n === a);
        return h ? '<div class="line">' + esc(a + ": " + h[1]) + "\n    " + esc(h[2]) + '</div>'
          : err("bash: help: no hay temas de ayuda que coincidan con `" + esc(a) + "'. Pruebe `help help' o `man -k " + esc(a) + "'.");
      }).join("");
      const syn = HELP.map(h => h[1]);
      const cw = (() => { const m = document.createElement("span"); m.textContent = "0".repeat(20); m.style.cssText = "position:absolute;visibility:hidden;white-space:pre"; term.appendChild(m); const w = m.getBoundingClientRect().width / 20; m.remove(); return w || 8; })();
      const cols = Math.floor((term.clientWidth - 32) / cw);
      const W = 37, two = cols >= W * 2 + 1;
      const fit = t => t.length > W - 2 ? t.slice(0, W - 3) + ">" : t;
      let body;
      if (two) {
        const half = Math.ceil(syn.length / 2);
        body = syn.slice(0, half).map((t, i) => " " + fit(t).padEnd(W, " ") + (syn[i + half] ? " " + fit(syn[i + half]) : "")).join("\n");
      } else body = syn.map(t => " " + t).join("\n");
      return '<div class="line" style="white-space:pre;overflow-x:auto">' + esc(
        "GNU bash, versión 5.2.21(1)-release (x86_64-pc-linux-gnu)\n" +
        "Estas órdenes del shell están definidas internamente. Teclee `help' para ver esta lista.\n" +
        "Teclee `help nombre' para saber más sobre la función `nombre'.\n\n") + body + '</div>';
    },
    pwd: () => '<div>' + cwd + '</div>',
    cd: args => {
      if (args.length > 1) return err("bash: cd: demasiados argumentos");
      let target = args[0];
      const dash = target === "-";
      if (dash) target = prevDir;
      const abs = normalize(target);
      const node = lookup(abs);
      if (!node) return err("bash: cd: " + esc(args[0]) + ": " + NOENT);
      if (node.type !== "dir") return err("bash: cd: " + esc(args[0]) + ": No es un directorio");
      if (node.locked) return err("bash: cd: " + esc(args[0]) + ": Permiso denegado");
      prevDir = cwd; cwd = abs; setPrompt();
      return dash ? '<div>' + esc(pretty(cwd)) + '</div>' : null;
    },
    ls: args => {
      const { flags, rest } = parseFlags(args);
      const all = flags.has("a"), long = flags.has("l");
      const targets = rest.length ? rest.flatMap(expand) : ["."];
      return targets.map(t => {
        const abs = normalize(t), node = lookup(abs);
        if (!node) return err("ls: no se puede acceder a '" + esc(t) + "': " + NOENT);
        if (node.type === "file") return '<div>' + esc(t) + '</div>';
        if (node.locked) return err("ls: no se puede abrir el directorio '" + esc(t) + "': Permiso denegado");
        let list = names(node, all);
        if (all) list = [".", ".."].concat(list);
        const head = targets.length > 1 ? '<div class="bright">' + esc(t) + ':</div>' : "";
        if (!long) return head + '<div>' + list.map(n => colorName(n, n === "." || n === ".." ? { type: "dir" } : node.children[n])).join("  ") + '</div>';
        const rows = list.map(n => {
          const c = n === "." || n === ".." ? { type: "dir" } : node.children[n];
          const perm = c.type === "dir" ? (c.locked ? "drwx------" : "drwxr-xr-x") : "-rw-r--r--";
          const size = String(c.type === "dir" ? 4096 : c.size).padStart(6, " ");
          return '<div><span class="muted">' + perm + '  faycal faycal ' + size + '  dic 20</span>  ' + colorName(n, c) + '</div>';
        });
        return head + '<div class="muted">total ' + list.length * 4 + '</div>' + rows.join("");
      }).join("");
    },
    head: args => headTail("head", args),
    tail: args => headTail("tail", args),
    cat: args => {
      if (!args.length && STDIN) return '<div class="line">' + esc(STDIN.join("\n")) + '</div>';
      if (!args.length) return '<div class="muted">cat: falta un archivo. Prueba: cat about.txt</div>';
      const paths = args.flatMap(expand);
      return block(paths.map(t => {
        const node = lookup(normalize(t));
        if (!node) return err("cat: " + esc(t) + ": " + NOENT);
        if (node.type === "dir") return err("cat: " + esc(t) + ": Es un directorio");
        return node.render();
      }).join("<br>"));
    },
    tree: args => {
      const { flags, rest } = parseFlags(args);
      const all = flags.has("a");
      const abs = normalize(rest[0] || ".");
      const node = lookup(abs);
      if (!node || node.type !== "dir") return err("tree: " + esc(rest[0] || ".") + ": " + NOENT);
      let dirs = 0, files = 0;
      const lines = ['<span class="path">' + esc(rest[0] || pretty(abs)) + '</span>'];
      const draw = (n, prefix) => {
        const list = names(n, all);
        list.forEach((name, i) => {
          const c = n.children[name], last = i === list.length - 1;
          lines.push('<span class="muted">' + prefix + (last ? "└── " : "├── ") + '</span>' + colorName(name, c));
          if (c.type === "dir") { dirs++; if (!c.locked) draw(c, prefix + (last ? "    " : "│   ")); } else files++;
        });
      };
      draw(node, "");
      return '<div class="line">' + lines.join("\n") + '\n\n' + dirs + ' directorios, ' + files + ' archivos</div>';
    },
    grep: args => {
      const { flags, rest } = parseFlags(args);
      if (!rest.length) return err("Uso: grep [-i] [-r] TEXTO [RUTA]");
      const needle = rest[0].replace(/^["']|["']$/g, "");
      const ci = flags.has("i");
      if (STDIN && rest.length === 1) {
        const re = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ci ? "gi" : "g");
        const hit = STDIN.filter(l => ci ? l.toLowerCase().includes(needle.toLowerCase()) : l.includes(needle));
        return hit.length ? '<div class="line">' + hit.map(l => esc(l).replace(re, m => '<span class="warn">' + m + '</span>')).join("\n") + '</div>' : "";
      }
      const start = normalize(rest[1] || ".");
      const node = lookup(start);
      if (!node) return err("grep: " + esc(rest[1]) + ": " + NOENT);
      const hits = [];
      const test = s => ci ? s.toLowerCase().includes(needle.toLowerCase()) : s.includes(needle);
      const scan = (p, f) => plain(f.render()).split("\n").map(l => l.trim()).filter(l => l && test(l)).forEach(l => {
        const shown = esc(l).replace(new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ci ? "gi" : "g"), m => '<span class="warn">' + m + '</span>');
        hits.push('<div><span class="path">' + esc(pretty(p)) + '</span><span class="muted">:</span> ' + shown + '</div>');
      });
      if (node.type === "file") scan(start, node);
      else if (!flags.has("r")) return err("grep: " + esc(rest[1] || ".") + ": Es un directorio (usa -r)");
      else walk(node, start === "/" ? "" : start, scan);
      return hits.length ? hits.join("") : '<div class="muted">Sin resultados para «' + esc(needle) + '».</div>';
    },
    history: () => '<div class="line">' + history.map((h, i) => String(i + 1).padStart(4, " ") + "  " + esc(h)).join("\n") + '</div>',
    alias: () => '<div class="line">' + Object.entries(ALIASES).map(([a, c]) => "alias " + a + "='" + esc(c) + "'").join("\n") + '</div>',
    type: args => args.map(a => ALIASES[a] ? '<div>' + esc(a) + ' es un alias de «' + esc(ALIASES[a]) + '»</div>' : CMDS[a] ? '<div>' + esc(a) + ' es una orden interna del shell</div>' : err("bash: type: " + esc(a) + ": no se encontró")).join(""),
    echo: args => '<div>' + esc(args.join(" ").replace(/\$USER/g, USER).replace(/\$HOME/g, HOME).replace(/\$PWD/g, cwd)) + '</div>',
    clear: () => { term.innerHTML = ""; return null; },
    date: () => '<div>' + esc(new Date().toLocaleString("es-ES", { dateStyle: "full", timeStyle: "medium" })) + '</div>',
    uname: args => '<div>' + (args.includes("-a") ? "Linux thothalpha 6.8.0-cv #2026 SMP x86_64 GNU/Linux" : "Linux") + '</div>',
    sh: args => {
      if (!args.length) return '<div class="muted">sh: indica un script. Prueba: sh juegos/3-en-raya.sh o sh juegos/5-en-raya.sh</div>';
      const abs = normalize(args[0]), node = lookup(abs);
      if (!node) return err("sh: 0: No se puede abrir " + esc(args[0]));
      if (node.type === "dir") return err("sh: 0: No se puede abrir " + esc(args[0]) + ": es un directorio");
      if (!GAME_FILES[abs]) return err("sh: 1: " + esc(args[0]) + ": no es un script ejecutable");
      return startGame(GAME_FILES[abs]);
    },
    hostname: () => '<div>' + HOST + '</div>',
    id: () => '<div>uid=1000(faycal) gid=1000(faycal) grupos=1000(faycal),27(whitehat)</div>',
    man: args => '<div class="muted">No hay entrada de manual para ' + esc(args[0] || "eso") + '. Prueba <span class="ok">help</span>.</div>',
    sudo: () => err("[sudo] permiso denegado.") + '<div class="muted">Este sistema es white hat: aquí no se escalan privilegios sin autorización. ;)</div>',
    hack: () => '<div class="warn">Iniciando ataque…</div><div class="muted">Es broma. Solo pruebo sistemas propios o con permiso por escrito.</div>',
    exit: () => '<div class="muted">No hay salida: mejor escribe <span class="ok">contacto</span>.</div>',
    neofetch: () => {
      const up = Math.floor((Date.now() - T0) / 1000), mins = Math.floor(up / 60);
      const fsCount = (() => { let n = 0; walk(fsRoot, "", () => n++); return n; })();
      const k = (key, val) => '<span class="ok">' + key + '</span>: ' + val;
      const info = [
        '<span class="ok">' + USER + '</span>@<span class="ok">' + HOST + '</span>',
        "-".repeat((USER + HOST).length + 1),
        k("OS", "Ubuntu 24.04 LTS x86_64"),
        k("Host", "CV interactivo v2.0"),
        k("Kernel", "6.8.0-cv"),
        k("Uptime", mins ? mins + (mins === 1 ? " min" : " mins") : up + " s"),
        k("Packages", fsCount + " (cv)"),
        k("Shell", "bash 5.2.21"),
        k("Resolution", screen.ownerDocument.defaultView.screen.width + "x" + screen.ownerDocument.defaultView.screen.height),
        k("WM", "Hyprland"),
        k("Terminal", "thothalpha.github.io/cv"),
        k("Rol", "Desarrollador de software e IA"),
        k("Editor", "Claude Code + VS Code"),
        k("Programando", "desde 2020"),
        "",
        ["#000000", "#e5484d", "#3ee67a", "#f5b942", "#6fb7ff", "#b07cff", "#3fd0c9", "#cfdfd3"].map(c => '<span style="background:' + c + '">   </span>').join(""),
        ["#4b5a50", "#ff6b6f", "#7dffaa", "#ffd27a", "#9fd0ff", "#cfa8ff", "#7ff0ea", "#ffffff"].map(c => '<span style="background:' + c + '">   </span>').join("")
      ];
      return '<div class="neo"><img class="neo-logo" src="babuino-40e6a220.webp" width="280" height="280" alt="Babuino rugiendo en la selva, en tonos verdes y con un borde circular de caracteres de terminal"><div class="neo-info">' + info.join("\n") + '</div></div>';
    },
  };
  CMDS.bash = CMDS.sh;
  ["rm", "mkdir", "touch", "mv", "cp", "rmdir", "chmod", "chown", "nano", "vim", "vi"].forEach(c => {
    CMDS[c] = args => args.join(" ") === "-rf /" ? err("Buen intento.") : err(c + ": sistema de archivos de solo lectura") + '<div class="muted">Este CV se mira, no se toca. ;)</div>';
  });

  /* ---------- Barra de estado (i3 / Hyprland) ---------- */
  const clockEl = document.getElementById("clock"), cpuEl = document.getElementById("cpu");
  const tick = () => {
    const d = new Date();
    clockEl.textContent = d.toLocaleDateString("es-ES", { day: "numeric", month: "short" }).replace(".", "") + " " + d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    cpuEl.textContent = game ? 18 + Math.floor(Math.random() * 10) : 3 + Math.floor(Math.random() * 7);
  };
  setInterval(tick, 2000); setTimeout(tick, 0);

  /* ---------- 3 en raya (versión web del programa en C) ---------- */
  let game = null;
  const LINES3 = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winner = b => { for (const [a, c, d] of LINES3) if (b[a] !== " " && b[a] === b[c] && b[a] === b[d]) return b[a]; return b.includes(" ") ? null : "empate"; };
  const drawBoard = b => {
    const cell = v => v === "X" ? '<span class="ok">X</span>' : v === "O" ? '<span class="warn">O</span>' : " ";
    const sep = '<span class="muted">  +---+---+---+</span>';
    const rows = [0, 1, 2].map(r => '<span class="muted">' + (r + 1) + ' |</span> ' + [0, 1, 2].map(c => cell(b[r * 3 + c])).join(' <span class="muted">|</span> ') + ' <span class="muted">|</span>');
    return '<div class="line"><span class="muted">    1   2   3</span>\n' + sep + "\n" + rows.join("\n" + sep + "\n") + "\n" + sep + '</div>';
  };
  const cpuMove = b => {
    const free = b.map((v, i) => v === " " ? i : -1).filter(i => i >= 0);
    const tryFor = mark => { for (const i of free) { const t = b.slice(); t[i] = mark; if (winner(t) === mark) return i; } return -1; };
    let m = tryFor("O"); if (m >= 0) return m;       // ganar
    m = tryFor("X"); if (m >= 0) return m;           // bloquear
    if (b[4] === " " && Math.random() < 0.85) return 4; // centro (casi siempre)
    const corners = [0, 2, 6, 8].filter(i => b[i] === " ");
    if (corners.length && Math.random() < 0.8) return corners[Math.floor(Math.random() * corners.length)];
    return free[Math.floor(Math.random() * free.length)];
  };
  /* ---------- 5 en raya / gomoku (versión web de 5_en_raya.c, misma lógica) ---------- */
  const N5 = 15, DIR5 = [[0, 1], [1, 0], [1, 1], [1, -1]];
  const in5 = (f, c) => f >= 0 && f < N5 && c >= 0 && c < N5;
  const count5 = (b, f, c, df, dc, p) => { let k = 0; f += df; c += dc; while (in5(f, c) && b[f * N5 + c] === p) { k++; f += df; c += dc; } return k; };
  const five5 = (b, f, c) => { const p = b[f * N5 + c]; return DIR5.some(([df, dc]) => 1 + count5(b, f, c, df, dc, p) + count5(b, f, c, -df, -dc, p) >= 5); };
  const lineValue5 = (run, open) => {
    if (run >= 5) return 1000000;
    if (!open) return 0;
    return { 4: open === 2 ? 100000 : 12000, 3: open === 2 ? 10000 : 1000, 2: open === 2 ? 600 : 80, 1: open === 2 ? 20 : 4 }[run] || 0;
  };
  const score5 = (b, f, c, p) => DIR5.reduce((t, [df, dc]) => {
    const a = count5(b, f, c, df, dc, p), z = count5(b, f, c, -df, -dc, p);
    const end = (ff, cc) => in5(ff, cc) && b[ff * N5 + cc] === " " ? 1 : 0;
    return t + lineValue5(1 + a + z, end(f + (a + 1) * df, c + (a + 1) * dc) + end(f - (z + 1) * df, c - (z + 1) * dc));
  }, 0);
  const near5 = (b, f, c) => { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if ((i || j) && in5(f + i, c + j) && b[(f + i) * N5 + c + j] !== " ") return true; return false; };
  const cpu5 = b => {
    let best = -1, pick = -1, ties = 0;
    for (let f = 0; f < N5; f++) for (let c = 0; c < N5; c++) {
      if (b[f * N5 + c] !== " " || !near5(b, f, c)) continue;
      const atk = score5(b, f, c, "O"), def = score5(b, f, c, "X");
      const v = atk >= 1000000 ? 1e7 : Math.floor(atk * 11 / 10) + def;
      if (v > best) { best = v; pick = f * N5 + c; ties = 1; }
      else if (v === best && Math.random() * ++ties < 1) pick = f * N5 + c;
    }
    return pick >= 0 ? pick : b.indexOf(" ");
  };
  const drawBoard5 = (b, last) => {
    const rule = '<span class="muted">    +' + "-".repeat(N5 * 3) + '+</span>';
    const head = '<span class="muted">     ' + Array.from({ length: N5 }, (_, c) => String(c + 1).padStart(2) + " ").join("") + '</span>';
    const rows = Array.from({ length: N5 }, (_, f) => '<span class="muted">' + String(f + 1).padStart(3) + ' |</span>' +
      Array.from({ length: N5 }, (_, c) => {
        const i = f * N5 + c, v = b[i];
        const mark = v === "X" ? '<span class="ok">X</span>' : v === "O" ? '<span class="warn">O</span>' : '<span class="muted">·</span>';
        const txt = i === last ? '<span class="warn">[</span>' + mark + '<span class="warn">]</span>' : " " + mark + " ";
        return v === " " ? '<span class="cell5" data-move="' + (f + 1) + " " + (c + 1) + '" role="button" aria-label="Fila ' + (f + 1) + ', columna ' + (c + 1) + '">' + txt + "</span>" : txt;
      }).join("") + '<span class="muted">|</span>');
    return '<div class="line board5">' + head + "\n" + rule + "\n" + rows.join("\n") + "\n" + rule + '</div>';
  };
  // pantalla completa del 5 en raya: título, tablero (o menú) y una línea de estado, redibujados en el sitio
  const view5 = (status, showBoard) => '<div class="alt5">' +
    '<div class="line"><span class="bright">  5 EN RAYA (gomoku)</span>  <span class="muted">· tú (X) contra la CPU (O) · cinco seguidas ganan</span></div>' +
    (showBoard ? drawBoard5(game.board, game.last) : "") +
    '<div class="status5">' + (status || "") + '</div>' +
    (game.stage === "menu" ? '<div class="line menu5"><span class="opt5" data-move="1" role="button">1. Jugar</span>   <span class="opt5" data-move="2" role="button">2. Salir</span></div>' : "") +
    '<div class="muted small5">' + (game.stage === "menu" ? "Elige con 1 o 2, o pulsa una opción." : "Escribe fila y columna (p. ej. 8 8) o toca una casilla · Ctrl+C para salir") + ' · Marcador: ' +
      game.wins + "-" + game.losses + "-" + game.draws + '</div></div>';

  const GAMES = {
    "3": { title: "3 EN RAYA", sub: "tú (X) contra la CPU (O)", script: "3-en-raya.sh", hint: "2 3" },
    "5": { title: "5 EN RAYA (gomoku)", sub: "tú (X) contra la CPU (O) · tablero 15x15 · gana quien haga cinco", script: "5-en-raya.sh", hint: "8 8" }
  };
  const menuOf = kind => '<div class="line">\n<span class="bright">  ' + GAMES[kind].title + '</span>  <span class="muted">· ' + GAMES[kind].sub + '</span>\n\n1. Jugar\n2. Salir\n</div>';
  const setGamePrompt = text => {
    if (text) titleBar.textContent = "sh " + GAMES[game ? game.kind : "3"].script + " — " + USER + "@" + HOST; else setPrompt();
    document.getElementById("pshell").hidden = !!text;
    const g = document.getElementById("pgame");
    g.hidden = !text; g.textContent = text || "";
  };
  const touch = matchMedia("(pointer: coarse)").matches;
  function startGame(kind) {
    game = { kind: kind || "3", stage: "menu", board: null, last: -1, wins: 0, losses: 0, draws: 0 };
    setGamePrompt("Elige una opcion:");
    if (game.kind !== "5") return menuOf(game.kind);
    game.alt = true;
    game.saved = [...term.childNodes];          // guarda la terminal, como la «pantalla alternativa» de vim o top
    queueMicrotask(() => { term.replaceChildren(); term.innerHTML = view5("", false); screen.scrollTop = 0; if (touch) input.blur(); });
    return "";
  }
  const n = (k, one, many) => k + " " + (k === 1 ? one : many);
  function endGame() {
    const score = game ? '<div class="muted">Marcador: ' + n(game.wins, "ganada", "ganadas") + ' · ' + n(game.losses, "perdida", "perdidas") + ' · ' + n(game.draws, "empate", "empates") + '</div>' : "";
    if (game && game.alt) { term.replaceChildren(...game.saved); }   // vuelve la terminal tal como estaba
    game = null; setGamePrompt(null);
    return score;
  }
  function gameInput(raw) {
    const v = raw.trim();
    if (game.stage === "menu") {
      if (game.kind === "5" && v === "1") {
        game.stage = "play"; game.board = Array(N5 * N5).fill(" "); game.last = -1;
        setGamePrompt("Tu jugada (fila columna):");
        return view5('<span class="muted">Empiezas tú. Sueles empezar por el centro: 8 8.</span>', true);
      }
      if (game.kind === "5" && v !== "2") return view5(err("Introduzca una opcion valida"), !!game.board);
      if (v === "1") {
        game.stage = "play"; game.board = Array(game.kind === "5" ? N5 * N5 : 9).fill(" ");
        setGamePrompt("Tu jugada (fila columna):");
        return (game.kind === "5" ? drawBoard5 : drawBoard)(game.board) + '<div class="muted">Escribe fila y columna, por ejemplo: ' + GAMES[game.kind].hint + '</div>';
      }
      if (v === "2") return '<div>Hasta la próxima.</div>' + endGame();
      return err("Introduzca una opcion valida") + menuOf(game.kind);
    }
    if (game.kind === "5") return gomokuMove(v);
    const m = v.match(/^([1-3])\s*[ ,.-]?\s*([1-3])$/);
    if (!m) return err("Jugada no válida: escribe fila y columna del 1 al 3, por ejemplo 2 3");
    const i = (+m[1] - 1) * 3 + (+m[2] - 1);
    if (game.board[i] !== " ") return err("Esa casilla ya está ocupada.");
    game.board[i] = "X";
    let res = winner(game.board), html = "";
    if (!res) {
      const c = cpuMove(game.board);
      game.board[c] = "O";
      html += '<div class="muted">La CPU juega en ' + (Math.floor(c / 3) + 1) + " " + (c % 3 + 1) + '</div>';
      res = winner(game.board);
    }
    html += drawBoard(game.board);
    if (res) {
      if (res === "X") { game.wins++; html += '<div class="ok">¡Has ganado! La CPU no lo vio venir.</div>'; }
      else if (res === "O") { game.losses++; html += '<div class="warn">Gana la CPU. Ya sabes: a la próxima.</div>'; }
      else { game.draws++; html += '<div class="muted">Empate. Como casi siempre en el 3 en raya bien jugado.</div>'; }
      game.stage = "menu"; setGamePrompt("Elige una opcion:");
      html += menuOf(game.kind);
    }
    return html;
  }
  function gomokuMove(v) {
    const m = v.match(/^(\d{1,2})\s*[ ,.-]\s*(\d{1,2})$/) || v.match(/^(\d{1,2})\s+(\d{1,2})$/);
    if (!m) return view5(err("Jugada no válida: escribe fila y columna del 1 al 15, por ejemplo 8 8"), true);
    const f = +m[1] - 1, c = +m[2] - 1;
    if (!in5(f, c)) return view5(err("Fuera del tablero: la fila y la columna van del 1 al 15"), true);
    const b = game.board;
    if (b[f * N5 + c] !== " ") return view5(err("Esa casilla ya está ocupada."), true);
    b[f * N5 + c] = "X";
    let res = five5(b, f, c) ? "X" : !b.includes(" ") ? "empate" : null, msg = '<span class="muted">Has jugado en ' + (f + 1) + " " + (c + 1) + ".</span>";
    if (!res) {
      const p = cpu5(b), pf = Math.floor(p / N5), pc = p % N5;
      b[p] = "O"; game.last = p;
      msg = '<span class="muted">Has jugado en ' + (f + 1) + " " + (c + 1) + ' · la CPU juega en</span> <span class="warn">' + (pf + 1) + " " + (pc + 1) + "</span>";
      res = five5(b, pf, pc) ? "O" : !b.includes(" ") ? "empate" : null;
    }
    if (res) {
      if (res === "X") { game.wins++; msg = '<span class="ok">¡Has ganado! Cinco en raya.</span>'; }
      else if (res === "O") { game.losses++; msg = '<span class="warn">Gana la CPU. A la próxima.</span>'; }
      else { game.draws++; msg = '<span class="muted">Empate: tablero lleno.</span>'; }
      game.stage = "menu"; setGamePrompt("Elige una opcion:");
    }
    return view5(msg, true);
  }
  window.__gomoku = { cpu5, five5, score5, N5 };   // para las pruebas automáticas

  /* ---------- Salida ---------- */
  let history = []; let hIdx = 0;
  function echo(cmd) {
    const d = document.createElement("div");
    d.className = "line";
    d.innerHTML = '<span class="prompt">' + USER + "@" + HOST + '</span><span class="muted">:</span><span class="path"></span><span class="muted">$</span> <span class="cmd"></span>';
    d.querySelector(".path").textContent = pretty(cwd);
    d.querySelector(".cmd").textContent = cmd;
    term.appendChild(d);
  }
  function out(html) {
    if (html == null || html === "") return;
    const d = document.createElement("div");
    d.innerHTML = html;
    term.appendChild(d);
    if (!reduced) d.animate([{ opacity: 0, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }], { duration: 180, easing: "ease-out" });
  }
  const tokenize = s => (s.match(/"[^"]*"|'[^']*'|\S+/g) || []).map(t => t.replace(/^(["'])(.*)\1$/, "$2"));

  // tuberías: «orden1 | orden2». La salida (como texto) de cada orden es la entrada de la siguiente
  let STDIN = null;
  const splitPipe = line => { const out = []; let cur = "", q = null;
    for (const ch of line) { if (q) { if (ch === q) q = null; cur += ch; } else if (ch === '"' || ch === "'") { q = ch; cur += ch; } else if (ch === "|") { out.push(cur); cur = ""; } else cur += ch; }
    out.push(cur); return out; };
  function exec(line) {
    const segs = splitPipe(line);
    if (segs.length > 1) {
      if (segs.some(x => !x.trim())) return err("bash: error sintáctico cerca del elemento inesperado `|'");
      let html = null;
      for (const seg of segs) {
        STDIN = html === null ? null : plainText({ render: () => html });
        try { html = execOne(seg) || ""; } finally { STDIN = null; }
      }
      return html;
    }
    return execOne(line);
  }
  function execOne(line) {
    const parts = tokenize(line);
    if (!parts.length) return null;
    const name = parts[0];
    // como bash: los comodines se expanden antes de ejecutar la orden (salvo el patrón de grep y las órdenes de ayuda)
    const NOGLOB = ["grep", "help", "man", "type", "alias"];
    const args = NOGLOB.includes(name) ? parts.slice(1) : parts.slice(1).flatMap(expand);
    if (ALIASES[name] && !args.length && SECTION[name]) return SECTION[name]();
    if (ALIASES[name]) return execOne(ALIASES[name] + " " + args.join(" "));
    if (CMDS[name]) return CMDS[name](args);
    const node = lookup(normalize(name));
    if (name.includes("/") && node) return err("bash: " + esc(name) + ": " + (node.type === "dir" ? "Es un directorio" : "Permiso denegado"));
    return err("bash: " + esc(name) + ": orden no encontrada") + '<div class="muted">Escribe <span class="ok">help</span> para ver los comandos.</div>';
  }
  function run(raw, fromButton) {
    if (game && fromButton) { const sc = endGame(); if (sc) out(sc); }
    if (game && game.alt) {
      const html = gameInput(raw);
      if (game) { term.innerHTML = html; screen.scrollTop = 0; }
      else { out(html); screen.scrollTop = screen.scrollHeight; }
      return;
    }
    if (game) {
      const d = document.createElement("div");
      d.className = "line";
      d.innerHTML = '<span class="muted"></span> <span class="cmd"></span>';
      d.querySelector(".muted").textContent = document.getElementById("pgame").textContent;
      d.querySelector(".cmd").textContent = raw;
      term.appendChild(d);
      out(gameInput(raw));
      screen.scrollTop = screen.scrollHeight;
      return;
    }
    const cmd = raw.trim();
    echo(cmd);
    if (cmd) { history.push(cmd); hIdx = history.length; }
    if (cmd === "rm -rf /" || cmd === "sudo rm -rf /") out(err("Buen intento."));
    else if (fromButton && SECTION[cmd]) out(SECTION[cmd]());
    else out(exec(cmd));
    screen.scrollTop = screen.scrollHeight;
  }

  /* ---------- Entrada: historial y autocompletado ---------- */
  const complete = () => {
    const v = input.value;
    const parts = v.split(/\s+/);
    const last = parts[parts.length - 1];
    let options = [];
    if (parts.length === 1) {
      options = Object.keys(CMDS).concat(Object.keys(ALIASES)).filter(c => c.startsWith(last)).sort();
    } else {
      const slash = last.lastIndexOf("/");
      const base = slash >= 0 ? last.slice(0, slash) || "/" : ".";
      const pre = slash >= 0 ? last.slice(slash + 1) : last;
      const node = lookup(normalize(base));
      if (node && node.type === "dir") {
        options = names(node, pre.startsWith(".")).filter(n => n.startsWith(pre))
          .map(n => (slash >= 0 ? last.slice(0, slash + 1) : "") + n + (node.children[n].type === "dir" ? "/" : ""));
      }
    }
    if (!options.length) return;
    if (options.length === 1) {
      parts[parts.length - 1] = options[0];
      input.value = parts.join(" ") + (options[0].endsWith("/") ? "" : " ");
      return;
    }
    let common = options[0];
    options.forEach(o => { while (!o.startsWith(common)) common = common.slice(0, -1); });
    if (common.length > last.length) { parts[parts.length - 1] = common; input.value = parts.join(" "); return; }
    echo(v);
    out('<div class="muted">' + options.map(o => esc(o.replace(/^.*\/(?=.)/, ""))).join("   ") + '</div>');
    screen.scrollTop = screen.scrollHeight;
  };

  form.addEventListener("submit", e => { e.preventDefault(); const v = input.value; input.value = ""; run(v); });
  input.addEventListener("keydown", e => {
    if (e.altKey && /^[123]$/.test(e.key)) { e.preventDefault(); switchWs(+e.key); return; }
    if (e.key === "ArrowUp") { if (hIdx > 0) { hIdx--; input.value = history[hIdx]; } e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (hIdx < history.length - 1) { hIdx++; input.value = history[hIdx]; } else { hIdx = history.length; input.value = ""; } e.preventDefault(); }
    else if (e.key === "Tab") { e.preventDefault(); if (!game) complete(); }
    else if (e.key.toLowerCase() === "l" && e.ctrlKey) { e.preventDefault(); term.innerHTML = ""; }
    else if (e.key.toLowerCase() === "c" && e.ctrlKey && !window.getSelection().toString()) { e.preventDefault(); if (game) { out('<div class="muted">^C</div>' + endGame()); } else { echo(input.value + "^C"); } input.value = ""; screen.scrollTop = screen.scrollHeight; }
  });
  document.querySelectorAll(".chips button").forEach(b => b.addEventListener("click", () => { run(b.dataset.cmd, true); input.focus({ preventScroll: true }); }));
  screen.addEventListener("click", e => {
    const mv = e.target.closest("[data-move]");
    if (mv && game && game.alt) { e.preventDefault(); e.stopImmediatePropagation(); run(mv.dataset.move); if (!touch) input.focus({ preventScroll: true }); return; }
    const c = e.target.closest("[data-copy]");
    if (!c) return;
    e.preventDefault();
    const done = () => { c.textContent = "copiado"; setTimeout(() => { c.textContent = "copiar"; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(email()).then(done, () => { c.textContent = email(); });
    else c.textContent = email();
  });
  screen.addEventListener("click", () => { if (!window.getSelection().toString()) input.focus({ preventScroll: true }); });

  /* ---------- Banner (se dibuja en streaming, estilo imagen a ASCII) ---------- */
    const BANNER_S = ["://+++++- `+:+: -o//   `+/+ .:++++:`    :/:+`   :/+`", "+os/:::/- ooyos` +so+ .sos.+sso//oss/  .soyoo   +os`", "/os-`.`. /so/oos  :sooooo`-so/    ::/  soo/os/  /os`", "/oooooos:s+s`+oo/  -s+oo  /os.        /oo+`s+y. +os`", "/+s`    s+ooooo+s.  /os`  .soo. `-oso.s+ooooo+s /os.", "+os`   +ss:   .sos  /ss`   .+osooso+`sos.   /ss//sooooos`", "```    ```     ``.  ```      `.sho   .``     .``````````", "                              `+o:"];
  const pickBanner = () => BANNER_S;
  let BW = Math.max(...BANNER_S.map(l => l.length));
  const fitBanner = el => {
    const art = pickBanner(); BW = Math.max(...art.map(l => l.length));
    if (el.dataset.done) el.innerHTML = art.map(l => rowHtml(l, l.length)).join("\n");
    const probe = document.createElement("span"); probe.textContent = "0".repeat(50); probe.style.cssText = "position:absolute;visibility:hidden;font-size:10px;white-space:pre";
    el.appendChild(probe); const cw = probe.getBoundingClientRect().width / 50; probe.remove();
    el.style.fontSize = Math.min(12, (term.clientWidth || screen.clientWidth - 40) / (BW * cw / 10)).toFixed(2) + "px";
  };
  const colAt = () => "var(--green)";
  const rowHtml = (line, n) => {
    let html = "", cur = -1, buf = "";
    const flush = () => { if (buf) html += cur < 0 ? buf : '<span style="color:' + colAt(cur * 6) + '">' + esc(buf) + "</span>"; buf = ""; };
    for (let x = 0; x < Math.min(n, line.length); x++) {
      const b = line[x] === " " ? -1 : Math.floor(x / 6);
      if (b !== cur) { flush(); cur = b; }
      buf += line[x];
    }
    flush();
    return html;
  };
  function drawBanner(done) {
    const el = document.createElement("div");
    el.className = "banner"; el.setAttribute("aria-label", "FAYÇAL"); el.setAttribute("role", "img");
    term.appendChild(el); fitBanner(el);
    const art = pickBanner();
    const total = art.reduce((a, l) => a + l.length, 0);
    let k = reduced ? total : 0;
    const step = () => {
      let left = k, html = [];
      for (const line of art) { html.push(rowHtml(line, left)); left -= line.length; if (left <= 0) break; }
      el.innerHTML = html.join("\n") + (k < total ? '<span class="k">▌</span>' : "");
      screen.scrollTop = screen.scrollHeight;
      if (k < total) { k += 7; requestAnimationFrame(step); } else { el.dataset.done = "1"; done && done(); }
    };
    step();
  }
  window.addEventListener("resize", () => document.querySelectorAll(".banner").forEach(fitBanner));

  /* ---------- Espacios de trabajo 1 · 2 · 3 ---------- */
  const spaces = { 1: null, 2: null, 3: null };
  let current = 1, booting = true, pendingWs = null;
  function switchWs(n) {
    if (n === current) return;
    if (booting) { pendingWs = n; return; }
    spaces[current] = { cwd, prevDir, history, hIdx, game, value: input.value, scroll: screen.scrollTop };
    term.hidden = true;
    current = n;
    term = document.getElementById("term" + n);
    term.hidden = false;
    const st = spaces[n] || { cwd: HOME, prevDir: HOME, history: [], hIdx: 0, game: null, value: "", scroll: 0 };
    cwd = st.cwd; prevDir = st.prevDir; history = st.history; hIdx = st.hIdx; game = st.game; input.value = st.value;
    [1, 2, 3].forEach(i => { const b = document.getElementById("ws" + i); b.classList.toggle("on", i === n); b.setAttribute("aria-pressed", i === n); });
    if (game) setGamePrompt(game.stage === "menu" ? "Elige una opcion:" : "Tu jugada (fila columna):"); else { setGamePrompt(null); setPrompt(); }
    screen.scrollTop = st.scroll;
    input.focus({ preventScroll: true });
  }
  document.querySelectorAll(".wsbar .ws").forEach(b => b.addEventListener("click", () => switchWs(+b.dataset.ws)));

  /* ---------- Arranque ---------- */
  setPrompt();
  const boot = [
    '<div class="muted">CV interactivo · v2.0 · escrito a mano, sin frameworks</div>',
    '<div class="ok">[ ok ] montando /home/faycal…</div>',
    '<div class="ok">[ ok ] comprobando integridad: white hat</div><br>'
  ];
  let i = 0;
  drawBanner(function next() {
    if (i < boot.length) { out(boot[i++]); setTimeout(next, reduced ? 0 : 220); }
    else {
      run("whoami", true);
      out('<div class="muted">Escribe <span class="ok">help</span> para ver los comandos, o <span class="ok">ls</span> para explorar.</div><br>');
      if (window.matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
      booting = false;
      screen.style.scrollBehavior = "auto"; screen.scrollTop = 0; screen.style.scrollBehavior = "";
      if (pendingWs) switchWs(pendingWs);
    }
  });
})();
