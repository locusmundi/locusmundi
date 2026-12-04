// LOCUS MUNDI — «Cómo funciona» / «How it works» / «Com funciona» (v5, 04/12/2026)
// v5 · 04/12/2026 · D7, rediseño 2.0 (R.11): guion de la D6 (Continuidad, sesión «D6, 03/12/2026», punto 4): Leer 2 «autor, título, país…»;
//   Escribir 3 «Tu primer recuerdo», 4 «El editor» (Esquema), 5 «Datos de la obra», 6 «desde Extras», 8 «Asistente de escritura»,
//   10 «Subir a la Biblioteca» con las Condiciones; fuera «Datos del libro» y «Condiciones de Publicación». Ventana con el vestido
//   nuevo (guía 2.0). 39 capturas nuevas, solo de ordenador, «?v=5». Para volver: v4 en el commit 64830d8.
// v4 · 22/11/2026 · Capturas en catalán (ca-*.webp) y castellanas rehechas (salvo escribir-7); «?v=4» en las imágenes.
// v3 · 22/11/2026 · Catalán (TEXTOS.CA), con las capturas castellanas. Ref.: Continuidad, sesión «22/11/2026».
// v2 · 12/11/2026 · Pruebas de usuario v1.2: C1, precios vigentes (09/11) en las pantallas 6 y 9 (antes «1 € cada una, en lotes de 5»
//   y «5 €»); M8, «se guarda automáticamente» (antes «se guarda solo» / «saves itself»). Ref.: Continuidad, sesión «12/11/2026».
// v1 · 30/10/2026 · Primera versión.
// Presentación por pantallas: se elige «Leer» (3) o «Escribir» (10). Solo se carga al pulsar el enlace
// del Inicio (index.html, ComoFuncionaEnlace). Capturas en /como-funciona/<es|en>-<leer|escribir>-<n>.webp (4:3).
// Textos cerrados con Javier (Continuidad, sesión «30/10/2026 (mejoras de la web, parte 1)», punto 3).
// Sin JSX: React.createElement, con el React de la página.
(function(){
  "use strict";
  var h = React.createElement, useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;

  var TEXTOS = {
    // [CA-1 22/11/2026] Catalán (borrador CA_03, 19/11). Capturas: las castellanas.
    CA: {
      "titulo": "Com funciona",
      "pregunta": "Què vols fer?",
      "leer": "Llegir",
      "escribir": "Escriure",
      "leerSub": "3 pantalles",
      "escribirSub": "10 pantalles",
      "anterior": "‹ Anterior",
      "siguiente": "Següent ›",
      "volver": "‹ Tornar",
      "de": "de",
      "cerrar": "Tancar",
      "fin": {
        "leer": "Anar a la Biblioteca",
        "escribir": "Escriu la teva història"
      },
      "leerP": [
        [
          "Inici",
          "Locus Mundi és una biblioteca d'històries explicades pels qui les van viure. Llegir és gratuït i no cal cap compte."
        ],
        [
          "Biblioteca",
          "A la «Biblioteca», les històries més recents surten primer. Cerca per autor, títol, país… i prem una targeta per obrir el llibre."
        ],
        [
          "Lectura",
          "Llegeix el llibre en el seu idioma original o prem «Traduir i llegir» per llegir-lo en el teu. També pots fer més gran la lletra."
        ]
      ],
      "escribirP": [
        [
          "Crear el compte",
          "Prem «Escriu la teva història» i crea el teu compte: correu, contrasenya i el teu nom complet, que no es publica. És gratuït."
        ],
        [
          "Revisa el teu correu",
          "T'enviem un enllaç: obre'l per entrar per primera vegada. Si no el veus, mira a la carpeta de correu brossa."
        ],
        [
          "El teu primer record",
          "En entrar, el teu llibre ja comença amb un capítol: «El meu primer record». Escriu-lo tal com l'explicaries en veu alta. El títol i el teu nom d'Autor poden esperar."
        ],
        [
          "L'editor",
          "Continua amb «+ Capítol» i «+ Apartat», en l'ordre que vulguis. L'Esquema («N capítols ▾») et mostra com va quedant. Tot es desa automàticament."
        ],
        [
          "Dades de l'obra",
          "A «Dades de l'obra» tries el teu nom d'Autor (així signaràs), el títol, la dedicatòria i la portada, que és gratuïta. Tot es pot canviar després."
        ],
        [
          "Fotos",
          "Des d'«Extres», afegeix fotografies al teu llibre i col·loca-les on vulguis del text, amb el seu peu. Es compren en lots: 5 fotos per 10 € o 10 per 18 €. Hi caben fins a 20 per llibre. La portada és gratuïta."
        ],
        [
          "Dona vida a les teves fotos velles",
          "Amb l'editor de fotos amb IA pots restaurar una foto vella (ratlles, taques, llum), donar-li color o totes dues coses. Passar-la a blanc i negre o a sèpia és gratuït."
        ],
        [
          "L'Assistent d'escriptura (opcional)",
          "Si vols ajuda, l'Assistent d'escriptura et corregeix, t'ajuda a ordenar i t'escolta si prefereixes dictar. Pagues només el que fas servir, des de 5 €."
        ],
        [
          "El teu llibre en PDF",
          "Crea un arxiu PDF del teu llibre, en DIN A4 o A5, per imprimir-lo o regalar-lo. Costa 7 €, amb 15 descàrregues."
        ],
        [
          "Publica mentre escrius",
          "Prem «Pujar a la Biblioteca». La primera vegada acceptes les Condicions de Publicació i reps el teu número d'Autor. Abans, una revisió automàtica comprova el text. Continua escrivint i puja els canvis quan vulguis; també pots compartir l'enllaç del teu llibre."
        ]
      ]
    },
    ES: {
      titulo: "Cómo funciona", pregunta: "¿Qué quieres hacer?",
      leer: "Leer", escribir: "Escribir", leerSub: "3 pantallas", escribirSub: "10 pantallas",
      anterior: "‹ Anterior", siguiente: "Siguiente ›", volver: "‹ Volver", de: "de", cerrar: "Cerrar",
      fin: { leer: "Ir a la Biblioteca", escribir: "Escribe tu historia" },
      leerP: [
        ["Inicio", "Locus Mundi es una biblioteca de historias contadas por quienes las vivieron. Leer es gratis y no hace falta cuenta."],
        ["Biblioteca", "En la «Biblioteca», las historias más recientes salen primero. Busca por autor, título, país… y pulsa una tarjeta para abrir el libro."],
        ["Lectura", "Lee el libro en su idioma original o pulsa «Traducir y leer» para leerlo en el tuyo. También puedes agrandar la letra."]
      ],
      escribirP: [
        ["Crear la cuenta", "Pulsa «Escribe tu historia» y crea tu cuenta: correo, contraseña y tu nombre completo, que no se publica. Es gratis."],
        ["Revisa tu correo", "Te enviamos un enlace: ábrelo para entrar por primera vez. Si no lo ves, mira en la carpeta de spam."],
        ["Tu primer recuerdo", "Al entrar, tu libro ya empieza con un capítulo: «Mi primer recuerdo». Escríbelo tal como lo contarías en voz alta. El título y tu nombre de Autor pueden esperar."],
        ["El editor", "Sigue con «+ Capítulo» y «+ Apartado», en el orden que quieras. El Esquema («N capítulos ▾») te enseña cómo va quedando. Todo se guarda automáticamente."],
        ["Datos de la obra", "En «Datos de la obra» eliges tu nombre de Autor (así firmarás), el título, la dedicatoria y la portada, que es gratis. Todo se puede cambiar después."],
        ["Fotos", "Desde «Extras», añade fotografías a tu libro y colócalas donde quieras del texto, con su pie. Se compran en lotes: 5 fotos por 10 € o 10 por 18 €. Caben hasta 20 por libro. La portada es gratis."],
        ["Dales vida a tus fotos viejas", "Con el editor de fotos con IA puedes restaurar una foto vieja (rayas, manchas, luz), darle color o las dos cosas. Pasarla a blanco y negro o a sepia es gratis."],
        ["El Asistente de escritura (opcional)", "Si quieres ayuda, el Asistente de escritura te corrige, te ayuda a ordenar y te escucha si prefieres dictar. Pagas solo lo que usas, desde 5 €."],
        ["Tu libro en PDF", "Crea un archivo PDF de tu libro, en DIN A4 o A5, para imprimirlo o regalarlo. Cuesta 7 €, con 15 descargas."],
        ["Publica mientras escribes", "Pulsa «Subir a la Biblioteca». La primera vez aceptas las Condiciones de Publicación y recibes tu número de Autor. Antes, una revisión automática comprueba el texto. Sigue escribiendo y sube los cambios cuando quieras; también puedes compartir el enlace de tu libro."]
      ]
    },
    EN: {
      titulo: "How it works", pregunta: "What would you like to do?",
      leer: "Read", escribir: "Write", leerSub: "3 screens", escribirSub: "10 screens",
      anterior: "‹ Previous", siguiente: "Next ›", volver: "‹ Back", de: "of", cerrar: "Close",
      fin: { leer: "Go to the Library", escribir: "Write your story" },
      leerP: [
        ["Home", "Locus Mundi is a library of stories told by those who lived them. Reading is free, and you don't need an account."],
        ["Library", "In the “Library”, the newest stories come first. Search by author, title, country… and tap a card to open the book."],
        ["Reading", "Read the book in its original language, or tap “Translate and read” to read it in yours. You can also make the text larger."]
      ],
      escribirP: [
        ["Create your account", "Tap “Write your story” and create your account: email, password and your full name, which is never shown. It's free."],
        ["Check your email", "We'll send you a link: open it to sign in for the first time. If you can't see it, check your spam folder."],
        ["Your first memory", "When you sign in, your book already begins with a chapter: “My first memory”. Write it as you would tell it out loud. The title and your Author name can wait."],
        ["The editor", "Carry on with “+ Chapter” and “+ Section”, in whatever order you like. The outline (“N chapters ▾”) shows you how it is taking shape. Everything is saved automatically."],
        ["About the book", "In “About the book” you choose your Author name (how you'll sign), the title, the dedication and the cover, which is free. You can change everything later."],
        ["Photos", "From “Extras”, add photos to your book and place them anywhere in the text, with a caption. They come in packs: 5 photos for €10 or 10 for €18. Up to 20 per book. The cover is free."],
        ["Bring your old photos to life", "With the AI photo editor you can restore an old photo (scratches, stains, lighting), colour it, or both. Switching to black and white or sepia is free."],
        ["The Writing Assistant (optional)", "If you'd like help, the Writing Assistant corrects, helps you organise and listens if you'd rather dictate. You only pay for what you use, from €5."],
        ["Your book as a PDF", "Create a PDF of your book, in A4 or A5, to print it or give it as a gift. It costs €7, with 15 downloads."],
        ["Publish as you write", "Tap “Upload to the Library”. The first time, you accept the Publication Terms and receive your Author number. Before anything goes up, an automatic review checks the text. Keep writing and upload your changes whenever you like; you can also share your book's link."]
      ]
    }
  };
  var VISTA_FINAL = { leer: "library", escribir: "write" };
  var img = function(L, recorrido, n){ return "/como-funciona/" + L.toLowerCase() + /* [CA-6] capturas propias en catalán */ "-" + recorrido + "-" + n + ".webp?v=5"; };

  // [D7 R.11] Vestido 2.0 (guía de estilo 2.0, §4: ventanas). Antes (v4): caja crema radio 3, botones azules, «fin» dorado.
  var CSS = [
    ".cf-ov{position:fixed;inset:0;z-index:1000;background:rgba(26,14,7,0.55);display:flex;align-items:center;justify-content:center;padding:1.2rem}",
    ".cf-caja{position:relative;background:#FFFFFF;width:100%;max-width:760px;max-height:calc(100vh - 2.4rem);overflow:auto;border-radius:16px;border:1px solid #EADFCB;box-shadow:0 12px 40px rgba(60,40,20,0.22);padding:1.7rem 1.9rem 1.4rem;display:flex;flex-direction:column}",
    ".cf-x{position:absolute;top:0.6rem;right:0.75rem;border:none;background:none;font-size:1.6rem;line-height:1;color:#6B5440;cursor:pointer;padding:0.3rem 0.5rem}",
    ".cf-h{font-family:'Cormorant Garamond',var(--serif,serif);font-size:2.1rem;font-weight:600;color:#1B3A6B;margin:0 0 0.3rem}",
    ".cf-p{font-family:'Crimson Pro',var(--body,serif);font-size:1.1rem;color:#3A3A3A;margin:0 0 1.4rem}",
    ".cf-elige{display:grid;grid-template-columns:1fr 1fr;gap:1rem}",
    ".cf-op{font-family:'Crimson Pro',var(--body,serif);border:1px solid #EADFCB;background:#FFFDF9;padding:1.7rem 1rem;cursor:pointer;border-radius:14px;text-align:center;box-shadow:0 6px 24px rgba(60,40,20,0.08);transition:border-color .2s,box-shadow .2s}",
    ".cf-op:hover{border-color:#C4932A;box-shadow:0 8px 28px rgba(60,40,20,0.12)}",
    ".cf-op b{display:block;font-family:'Cormorant Garamond',var(--serif,serif);font-size:1.75rem;font-weight:600;color:#1B3A6B}",
    ".cf-op span{font-size:0.95rem;color:#6B5440}",
    ".cf-volver{align-self:flex-start;border:none;background:none;font-family:'Crimson Pro',var(--body,serif);font-size:0.95rem;color:#1B3A6B;cursor:pointer;padding:0 0 0.7rem}",
    ".cf-volver:hover{text-decoration:underline}",
    ".cf-img{width:100%;aspect-ratio:4/3;background:#FAF6EF;border:1px solid #EADFCB;border-radius:10px;display:block;object-fit:contain}",
    ".cf-t{font-family:'Cormorant Garamond',var(--serif,serif);font-size:1.6rem;font-weight:600;color:#1B3A6B;margin:1rem 0 0.35rem}",
    ".cf-x2{font-family:'Crimson Pro',var(--body,serif);font-size:1.1rem;line-height:1.6;color:#1A1A1A;margin:0;min-height:4.9em}",
    ".cf-pie{display:flex;align-items:center;justify-content:space-between;gap:0.8rem;margin-top:1rem}",
    ".cf-b{font-family:'Crimson Pro',var(--body,serif);font-size:1rem;font-weight:600;min-height:44px;padding:0.5rem 1.1rem;border-radius:10px;cursor:pointer;border:1.5px solid #8E1B24;background:#FFFFFF;color:#8E1B24;white-space:nowrap}",
    ".cf-b.cf-sig,.cf-b.cf-fin{background:#8E1B24;border-color:#8E1B24;color:#fff;border-radius:12px;box-shadow:0 6px 18px rgba(142,27,36,.25)}",
    ".cf-b[disabled]{visibility:hidden}",
    ".cf-puntos{display:flex;flex-direction:column;align-items:center;gap:0.3rem;font-family:'Crimson Pro',var(--body,serif);font-size:0.9rem;color:#6B5440}",
    ".cf-puntos i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#E3D6BE;margin:0 3px}",
    ".cf-puntos i.on{background:#8E1B24}",
    "@media(max-width:680px){.cf-ov{padding:0}.cf-caja{max-width:none;height:100%;max-height:none;border-radius:0;border:none;padding:1rem 1rem 0.8rem}",
    ".cf-h{font-size:1.8rem;margin-top:1.4rem}.cf-t{font-size:1.35rem;margin-top:0.8rem}.cf-x2{font-size:1rem;min-height:0}",
    ".cf-pie{margin-top:auto;padding-top:0.9rem}.cf-b{padding:0.5rem 0.75rem;font-size:0.92rem}.cf-puntos i{width:6px;height:6px;margin:0 2px}",
    ".cf-elige{grid-template-columns:1fr}}"
  ].join("\n");
  function ponerCss(){
    if (document.getElementById("cf-css")) return;
    var s = document.createElement("style"); s.id = "cf-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  function ComoFunciona(props){
    var L = props.lang === "EN" ? "EN" : props.lang === "CA" ? "CA" : "ES"; // [CA-1]
    var tx = TEXTOS[L];
    var st = useState(null), recorrido = st[0], setRecorrido = st[1];   // null | "leer" | "escribir"
    var sp = useState(0), paso = sp[0], setPaso = sp[1];
    var cajaRef = useRef(null), toque = useRef(null);
    var pantallas = recorrido ? tx[recorrido + "P"] : [];
    var total = pantallas.length, ultimo = paso === total - 1;

    useEffect(function(){ ponerCss(); var prev = document.body.style.overflow; document.body.style.overflow = "hidden";
      if (cajaRef.current) cajaRef.current.focus();
      return function(){ document.body.style.overflow = prev; }; }, []);
    // Teclado: Esc cierra; flechas, pantalla anterior o siguiente.
    useEffect(function(){
      var tecla = function(e){
        if (e.key === "Escape") { props.onClose(); return; }
        if (!recorrido) return;
        if (e.key === "ArrowRight") setPaso(function(p){ return Math.min(total - 1, p + 1); });
        if (e.key === "ArrowLeft") setPaso(function(p){ return Math.max(0, p - 1); });
      };
      window.addEventListener("keydown", tecla);
      return function(){ window.removeEventListener("keydown", tecla); };
    }, [recorrido, total]);
    // La captura siguiente se pide por adelantado, para que no tarde al pasar.
    useEffect(function(){ if (recorrido && paso + 1 < total) { var i = new Image(); i.src = img(L, recorrido, paso + 2); } }, [recorrido, paso, L]);

    var elegir = function(r){ setRecorrido(r); setPaso(0); };
    var inicioToque = function(e){ var t = e.touches && e.touches[0]; toque.current = t ? { x:t.clientX, y:t.clientY } : null; };
    var finToque = function(e){
      var a = toque.current, t = e.changedTouches && e.changedTouches[0]; toque.current = null;
      if (!a || !t || !recorrido) return;
      var dx = t.clientX - a.x, dy = t.clientY - a.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0) setPaso(function(p){ return Math.min(total - 1, p + 1); });
      else setPaso(function(p){ return Math.max(0, p - 1); });
    };

    var contenido;
    if (!recorrido) {
      contenido = [
        h("h2", { key:"h", className:"cf-h", id:"cf-titulo" }, tx.titulo),
        h("p", { key:"p", className:"cf-p" }, tx.pregunta),
        h("div", { key:"e", className:"cf-elige" },
          h("button", { type:"button", className:"cf-op", onClick:function(){ elegir("leer"); } }, h("b", null, tx.leer), h("span", null, tx.leerSub)),
          h("button", { type:"button", className:"cf-op", onClick:function(){ elegir("escribir"); } }, h("b", null, tx.escribir), h("span", null, tx.escribirSub)))
      ];
    } else {
      var pant = pantallas[paso], puntos = [];
      for (var k = 0; k < total; k++) puntos.push(h("i", { key:k, className: k === paso ? "on" : "" }));
      contenido = [
        h("button", { key:"v", type:"button", className:"cf-volver", onClick:function(){ setRecorrido(null); } }, tx.volver),
        h("img", { key:"i" + recorrido + paso, className:"cf-img", src: img(L, recorrido, paso + 1), alt: pant[0] }),
        h("h3", { key:"t", className:"cf-t", id:"cf-titulo" }, pant[0]),
        h("p", { key:"x", className:"cf-x2" }, pant[1]),
        h("div", { key:"pie", className:"cf-pie" },
          h("button", { type:"button", className:"cf-b", disabled: paso === 0, onClick:function(){ setPaso(paso - 1); } }, tx.anterior),
          h("div", { className:"cf-puntos", "aria-live":"polite" }, h("div", null, puntos), h("span", null, (paso + 1) + " " + tx.de + " " + total)),
          ultimo
            ? h("button", { type:"button", className:"cf-b cf-fin", onClick:function(){ props.irA(VISTA_FINAL[recorrido]); } }, tx.fin[recorrido])
            : h("button", { type:"button", className:"cf-b cf-sig", onClick:function(){ setPaso(paso + 1); } }, tx.siguiente))
      ];
    }
    return h("div", { className:"cf-ov", onClick:function(e){ if (e.target === e.currentTarget) props.onClose(); } },
      h("div", { className:"cf-caja", role:"dialog", "aria-modal":"true", "aria-labelledby":"cf-titulo", tabIndex:-1, ref:cajaRef,
                 onTouchStart:inicioToque, onTouchEnd:finToque },
        h("button", { type:"button", className:"cf-x", "aria-label":tx.cerrar, onClick:props.onClose }, "×"),
        contenido));
  }
  ComoFunciona.TEXTOS = TEXTOS;   // para el banco de pruebas
  window.LM_COMO_FUNCIONA = ComoFunciona;
})();
