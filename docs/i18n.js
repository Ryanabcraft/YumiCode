// Auto-translate the landing page from the browser language. Portuguese is the source copy.
(function () {
  var dictionaries = {
    en: {
      "page.title": "YumiCode - OpenCode with a built-in bypass",
      "meta.description": "OpenCode Desktop with a built-in WARP + Tor bypass, 47 themes and 47 languages. Download the Windows installer and get automatic updates.",
      "nav.inside": "What's inside", "nav.bypass": "Bypass", "nav.download": "Download",
      "nav.split": "Session split", "nav.releases": "Releases", "nav.splitShort": "Split", "nav.tutorial": "Tutorial",
      "hero.eyebrow": "Windows x64 · automatic updates",
      "hero.title": "YumiCode", "hero.online": "Online",
      "hero.lede": "The full development app — sessions, terminal, editor and plugins — with a tunnel that leaves through WARP and switches to Tor when the block runs out, searching until it finds a way out.",
      "what.bypass": "When WARP has no free /64 block left, the app switches to Tor, rotates the circuit with NEWNYM and keeps going until the gateway answers. No hop counts as giving up.",
      "hero.download": "Download for Windows", "hero.inside": "See what's inside", "hero.downloads": "downloads",
      "window.title": "yumicode — bypass", "window.server": "server", "window.carry": "carrying traffic",
      "window.cut": "closed", "window.pointing": "pointed",
      "inside.eyebrow": "The app", "inside.title": "The whole app, not a wrapper",
      "inside.desc": "YumiCode is the real OpenCode Desktop — same engine, same timeline, same terminal — with the missing network layer.",
      "c1.title": "Bypass before the server", "c1.desc": "The tunnel comes up first and proves it carries traffic. Only then does service.json point at it. If it fails, the app goes direct instead of hanging.",
      "c2.title": "Rotation that leaves no stuck socket", "c2.desc": "When the address moves, every tunnel opened on the old address is cut. Without this the client keeps answering from the IP the gateway just refused.",
      "c3.title": "47 themes with a preview", "c3.desc": "Pick on first run by seeing the real colors, not a name in a list.",
      "c4.title": "47 languages", "c4.desc": "Interface, native menus and notifications translated, with each language named in its own language.",
      "c5.title": "Terminal, editor and browser", "c5.desc": "Sessions, diffs, LSP, a real PTY terminal and an integrated browser panel.",
      "c6.title": "Automatic updates", "c6.desc": "The app checks releases itself and installs the newest version without you downloading anything again.",
      "traffic.eyebrow": "Network", "traffic.title": "How traffic leaves", "traffic.desc": "Three hops, all on loopback. The server never talks to WARP directly.",
      "hop1.label": "1 · client", "hop1.desc": "The server points at the local tunnel, which stays stable even when the exit changes.",
      "hop2.label": "2 · exit", "hop2.desc": "The WARP proxy. This is where the key rotates and the IPv6 address changes.",
      "hop3.label": "3 · network", "hop3.desc": "The real exit. The app checks the address before saying the bypass is on.",
      "download.eyebrow": "Download", "download.title": "Download the latest version", "download.desc": "One click on the installer. Future updates arrive through the app itself — this link always serves the latest release.",
      "download.platforms": "Windows 10/11 · x64 · no account, no key", "download.button": "Download installer",
      "footer.text": "YumiCode — built on OpenCode.",
      "nav.home": "Home", "nav.install": "How to install", "nav.docs": "Documentation", "nav.contributors": "Contributors",
      "hero.version": "Version", "hero.size": "Size",
      "section.what": "What it is", "section.requirements": "Requirements", "section.changes": "Recent changes", "section.install": "Installation"
    },
    es: {
      "page.title": "YumiCode - OpenCode con bypass integrado",
      "meta.description": "OpenCode Desktop con bypass WARP + Tor integrado, 47 temas y 47 idiomas. Descarga el instalador de Windows y recibe actualizaciones automáticas.",
      "nav.inside": "Qué incluye", "nav.bypass": "Bypass", "nav.download": "Descargar",
      "nav.split": "División de sesiones", "nav.releases": "Releases", "nav.splitShort": "Split", "nav.tutorial": "Tutorial",
      "hero.eyebrow": "Windows x64 · actualizaciones automáticas",
      "hero.title": "YumiCode", "hero.online": "En línea",
      "hero.lede": "La app de desarrollo completa — sesiones, terminal, editor y plugins — con un túnel que sale por WARP y pasa a Tor cuando se agota el bloque, buscando hasta encontrar una salida.",
      "what.bypass": "Cuando WARP se queda sin bloque /64 libre, la app cambia a Tor, gira el circuito con NEWNYM y sigue hasta que el gateway responde. Ningún salto cuenta como rendición.",
      "hero.download": "Descargar para Windows", "hero.inside": "Ver qué incluye", "hero.downloads": "descargas",
      "window.title": "yumicode — bypass", "window.server": "servidor", "window.carry": "transportando tráfico",
      "window.cut": "cerrados", "window.pointing": "apuntado",
      "inside.eyebrow": "La app", "inside.title": "La app entera, no un envoltorio",
      "inside.desc": "YumiCode es el OpenCode Desktop real — mismo motor, misma timeline, mismo terminal — con la capa de red que faltaba.",
      "c1.title": "Bypass antes del servidor", "c1.desc": "El túnel sube primero y demuestra que transporta tráfico. Solo entonces service.json apunta a él. Si falla, la app vuelve a directo en vez de colgarse.",
      "c2.title": "Rotación sin sockets colgados", "c2.desc": "Al mover la dirección, se cortan todos los túneles abiertos en la dirección anterior. Sin esto el cliente seguiría respondiendo por la IP que el gateway acaba de rechazar.",
      "c3.title": "47 temas con vista previa", "c3.desc": "Elige en el primer inicio viendo los colores reales, no un nombre en una lista.",
      "c4.title": "47 idiomas", "c4.desc": "Interfaz, menús nativos y notificaciones traducidos, con el nombre de cada idioma en su propio idioma.",
      "c5.title": "Terminal, editor y navegador", "c5.desc": "Sesiones, diffs, LSP, terminal con PTY real y panel de navegador integrado.",
      "c6.title": "Actualizaciones automáticas", "c6.desc": "La app revisa las releases por sí sola e instala la versión más nueva sin que descargues nada de nuevo.",
      "traffic.eyebrow": "Red", "traffic.title": "Cómo sale el tráfico", "traffic.desc": "Tres saltos, todos en loopback. El servidor nunca habla directo con WARP.",
      "hop1.label": "1 · cliente", "hop1.desc": "El servidor apunta al túnel local, que se mantiene estable aunque cambie la salida.",
      "hop2.label": "2 · salida", "hop2.desc": "El proxy de WARP. Aquí es donde gira la clave y cambia la dirección IPv6.",
      "hop3.label": "3 · red", "hop3.desc": "La salida real. La app comprueba la dirección antes de decir que el bypass está activo.",
      "download.eyebrow": "Descarga", "download.title": "Descarga la versión más reciente", "download.desc": "Un clic en el instalador. Las próximas actualizaciones llegan por la propia app — este link siempre entrega la última release.",
      "download.platforms": "Windows 10/11 · x64 · sin cuenta, sin clave", "download.button": "Descargar instalador",
      "footer.text": "YumiCode — construido sobre OpenCode.",
      "nav.home": "Inicio", "nav.install": "Cómo instalar", "nav.docs": "Documentación", "nav.contributors": "Contribuidores",
      "hero.version": "Versión", "hero.size": "Tamaño",
      "section.what": "Qué es", "section.requirements": "Requisitos", "section.changes": "Últimos cambios", "section.install": "Instalación"
    },
    fr: {
      "page.title": "YumiCode - OpenCode avec bypass intégré",
      "meta.description": "OpenCode Desktop avec bypass WARP + Tor intégré, 47 thèmes et 47 langues. Téléchargez l'installateur Windows et recevez les mises à jour automatiques.",
      "nav.inside": "Ce qu'il contient", "nav.bypass": "Bypass", "nav.download": "Télécharger",
      "nav.split": "Fractionnement de session", "nav.releases": "Releases", "nav.splitShort": "Split", "nav.tutorial": "Tutoriel",
      "hero.eyebrow": "Windows x64 · mises à jour automatiques",
      "hero.title": "YumiCode", "hero.online": "En ligne",
      "hero.lede": "L'app de développement complète — sessions, terminal, éditeur et plugins — avec un tunnel qui sort par WARP et bascule sur Tor quand le bloc est épuisé, en cherchant jusqu'à trouver une sortie.",
      "what.bypass": "Quand WARP n'a plus de bloc /64 libre, l'app bascule sur Tor, change de circuit avec NEWNYM et continue jusqu'à ce que le gateway réponde. Aucun saut ne compte comme un abandon.",
      "hero.download": "Télécharger pour Windows", "hero.inside": "Voir le contenu", "hero.downloads": "téléchargements",
      "window.title": "yumicode — bypass", "window.server": "serveur", "window.carry": "trafic actif",
      "window.cut": "fermés", "window.pointing": "pointé",
      "inside.eyebrow": "L'app", "inside.title": "L'app entière, pas un wrapper",
      "inside.desc": "YumiCode est le vrai OpenCode Desktop — même moteur, même timeline, même terminal — avec la couche réseau qui manquait.",
      "c1.title": "Bypass avant le serveur", "c1.desc": "Le tunnel démarre d'abord et prouve qu'il transporte le trafic. Ensuite seulement service.json pointe dessus. Sinon l'app repasse en direct au lieu de bloquer.",
      "c2.title": "Rotation sans socket bloqué", "c2.desc": "Quand l'adresse change, tous les tunnels ouverts sur l'ancienne adresse sont coupés. Sans ça le client répondrait encore depuis l'IP que le gateway vient de refuser.",
      "c3.title": "47 thèmes avec aperçu", "c3.desc": "Choisissez au premier lancement en voyant les vraies couleurs, pas un nom dans une liste.",
      "c4.title": "47 langues", "c4.desc": "Interface, menus natifs et notifications traduits, chaque langue portant son nom dans sa propre langue.",
      "c5.title": "Terminal, éditeur et navigateur", "c5.desc": "Sessions, diffs, LSP, terminal avec un vrai PTY et panneau de navigation intégré.",
      "c6.title": "Mises à jour automatiques", "c6.desc": "L'app vérifie les releases elle-même et installe la dernière version sans que vous retéléchargiez quoi que ce soit.",
      "traffic.eyebrow": "Réseau", "traffic.title": "Comment le trafic sort", "traffic.desc": "Trois sauts, tous en loopback. Le serveur ne parle jamais directement à WARP.",
      "hop1.label": "1 · client", "hop1.desc": "Le serveur pointe vers le tunnel local, stable même quand la sortie change.",
      "hop2.label": "2 · sortie", "hop2.desc": "Le proxy WARP. C'est ici que la clé tourne et que l'adresse IPv6 change.",
      "hop3.label": "3 · réseau", "hop3.desc": "La vraie sortie. L'app vérifie l'adresse avant de dire que le bypass est actif.",
      "download.eyebrow": "Téléchargement", "download.title": "Téléchargez la dernière version", "download.desc": "Un clic sur l'installateur. Les prochaines mises à jour arrivent par l'app elle-même — ce lien sert toujours la dernière release.",
      "download.platforms": "Windows 10/11 · x64 · sans compte, sans clé", "download.button": "Télécharger l'installateur",
      "footer.text": "YumiCode — construit sur OpenCode.",
      "nav.home": "Accueil", "nav.install": "Comment installer", "nav.docs": "Documentation", "nav.contributors": "Contributeurs",
      "hero.version": "Version", "hero.size": "Taille",
      "section.what": "Ce que c'est", "section.requirements": "Configuration requise", "section.changes": "Derniers changements", "section.install": "Installation"
    },
    de: {
      "page.title": "YumiCode - OpenCode mit integriertem Bypass",
      "meta.description": "OpenCode Desktop mit integriertem WARP + Tor-Bypass, 47 Themes und 47 Sprachen. Windows-Installer herunterladen und automatische Updates erhalten.",
      "nav.inside": "Was drin ist", "nav.bypass": "Bypass", "nav.download": "Download",
      "nav.split": "Sitzungs-Split", "nav.releases": "Releases", "nav.splitShort": "Split", "nav.tutorial": "Tutorial",
      "hero.eyebrow": "Windows x64 · automatische Updates",
      "hero.title": "YumiCode", "hero.online": "Online",
      "hero.lede": "Die komplette Entwicklungs-App — Sessions, Terminal, Editor und Plugins — mit einem Tunnel, der über WARP rausgeht und bei erschöpftem Block auf Tor wechselt, bis ein Ausgang gefunden ist.",
      "what.bypass": "Wenn WARP keinen freien /64-Block mehr hat, wechselt die App auf Tor, rotiert den Circuit per NEWNYM und sucht weiter, bis das Gateway antwortet. Kein Hop gilt als Aufgabe.",
      "hero.download": "Für Windows herunterladen", "hero.inside": "Inhalt ansehen", "hero.downloads": "Downloads",
      "window.title": "yumicode — bypass", "window.server": "Server", "window.carry": "Traffic läuft",
      "window.cut": "geschlossen", "window.pointing": "zeigt auf",
      "inside.eyebrow": "Die App", "inside.title": "Die ganze App, kein Wrapper",
      "inside.desc": "YumiCode ist das echte OpenCode Desktop — gleiche Engine, gleiche Timeline, gleiches Terminal — mit der fehlenden Netzwerkschicht.",
      "c1.title": "Bypass vor dem Server", "c1.desc": "Der Tunnel startet zuerst und beweist, dass er Traffic trägt. Erst dann zeigt service.json auf ihn. Andernfalls geht die App direkt, statt zu hängen.",
      "c2.title": "Rotation ohne hängenden Socket", "c2.desc": "Beim Adresswechsel werden alle auf der alten Adresse offenen Tunnel getrennt. Sonst antwortet der Client weiter über die IP, die das Gateway gerade abgelehnt hat.",
      "c3.title": "47 Themes mit Vorschau", "c3.desc": "Beim ersten Start die echten Farben sehen, statt eines Namens in einer Liste.",
      "c4.title": "47 Sprachen", "c4.desc": "Oberfläche, native Menüs und Benachrichtigungen übersetzt, jede Sprache in ihrer eigenen Sprache benannt.",
      "c5.title": "Terminal, Editor und Browser", "c5.desc": "Sessions, Diffs, LSP, Terminal mit echtem PTY und integriertes Browser-Panel.",
      "c6.title": "Automatische Updates", "c6.desc": "Die App prüft Releases selbst und installiert die neueste Version, ohne dass du erneut etwas herunterladen musst.",
      "traffic.eyebrow": "Netzwerk", "traffic.title": "Wie der Traffic ausgeht", "traffic.desc": "Drei Hops, alle über Loopback. Der Server spricht nie direkt mit WARP.",
      "hop1.label": "1 · Client", "hop1.desc": "Der Server zeigt auf den lokalen Tunnel, der stabil bleibt, auch wenn sich die Ausgangsadresse ändert.",
      "hop2.label": "2 · Exit", "hop2.desc": "Der WARP-Proxy. Hier rotiert der Schlüssel und die IPv6-Adresse ändert sich.",
      "hop3.label": "3 · Netz", "hop3.desc": "Der echte Ausgang. Die App prüft die Adresse, bevor sie sagt, dass der Bypass aktiv ist.",
      "download.eyebrow": "Download", "download.title": "Neueste Version herunterladen", "download.desc": "Ein Klick auf den Installer. Künftige Updates kommen über die App selbst — dieser Link liefert immer das neueste Release.",
      "download.platforms": "Windows 10/11 · x64 · kein Konto, kein Schlüssel", "download.button": "Installer herunterladen",
      "footer.text": "YumiCode — gebaut auf OpenCode.",
      "nav.home": "Startseite", "nav.install": "So installieren", "nav.docs": "Dokumentation", "nav.contributors": "Mitwirkende",
      "hero.version": "Version", "hero.size": "Größe",
      "section.what": "Was es ist", "section.requirements": "Voraussetzungen", "section.changes": "Letzte Änderungen", "section.install": "Installation"
    }
  }

  var lang = (navigator.language || "pt").split("-")[0].toLowerCase()
  var dict = dictionaries[lang]
  if (!dict) return

  document.documentElement.lang = lang
  if (dict["page.title"]) document.title = dict["page.title"]

  var meta = document.querySelector('meta[name="description"]')
  if (meta && dict["meta.description"]) meta.setAttribute("content", dict["meta.description"])

  var nodes = document.querySelectorAll("[data-i18n]")
  for (var i = 0; i < nodes.length; i += 1) {
    var key = nodes[i].getAttribute("data-i18n")
    if (dict[key] !== undefined) nodes[i].textContent = dict[key]
  }

  var htmlNodes = document.querySelectorAll("[data-i18n-html]")
  for (var j = 0; j < htmlNodes.length; j += 1) {
    var htmlKey = htmlNodes[j].getAttribute("data-i18n-html")
    if (dict[htmlKey] !== undefined) htmlNodes[j].innerHTML = dict[htmlKey]
  }
})()
