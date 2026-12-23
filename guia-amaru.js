(() => {
  const scriptUrl = document.currentScript ? document.currentScript.src : location.href;
  const root = new URL('.', scriptUrl);
  const modules = [
    ['Pueblos y territorios','Conozcamos los pueblos y los territorios que forman parte de la diversidad de América.'],
    ['Lenguas originarias','Las lenguas guardan historias, conocimientos y formas de nombrar el mundo. ¡Escuchemos con respeto!'],
    ['Saberes y tradiciones','Aquí descubriremos conocimientos comunitarios, celebraciones, relatos y prácticas que se transmiten entre generaciones.'],
    ['Música y arte','La música, la danza, los tejidos y otras expresiones artísticas cuentan historias de los pueblos.'],
    ['Recursos educativos','En este espacio encontrarás actividades para aprender, conversar y poner a prueba tus conocimientos.'],
    ['Historia y memoria','Exploremos la memoria de los pueblos desde sus voces, experiencias y perspectivas.']
  ];
  const path = location.pathname;
  const match = path.match(/modulos\/(pueblos-y-territorios|lenguas-originarias|saberes-y-tradiciones|musica-y-arte|recursos-educativos|historia-y-memoria)/);
  const current = match ? ({
    'pueblos-y-territorios':0,'lenguas-originarias':1,'saberes-y-tradiciones':2,
    'musica-y-arte':3,'recursos-educativos':4,'historia-y-memoria':5
  })[match[1]] : -1;
  const message = current < 0
    ? '¡Hola! Soy Amaru, tu guía virtual. Te acompañaré a explorar los pueblos, las lenguas, los saberes, las artes y la memoria de América. Elige un módulo para comenzar.'
    : '¡Bienvenido! Estás en «' + modules[current][0] + '». ' + modules[current][1];
  const style = document.createElement('style');
  style.textContent = `
    #amaru-launch{position:fixed;right:20px;bottom:18px;z-index:9998;border:0;border-radius:999px;padding:9px 15px 9px 9px;background:#123d32;color:#fff;display:flex;align-items:center;gap:10px;box-shadow:0 8px 25px #102f2940;cursor:pointer;font:700 13px 'DM Sans',Arial,sans-serif}
    #amaru-launch:hover{background:#21664e}
    #amaru-avatar{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#f4d99e,#d9a94e);color:#123d32;font:800 12px Manrope,Arial,sans-serif;border:2px solid #fff}
    #amaru-panel{position:fixed;right:20px;bottom:76px;z-index:9999;width:min(340px,calc(100vw - 32px));background:#fff;border:1px solid #dce5dc;border-radius:18px;box-shadow:0 15px 45px #102f2930;overflow:hidden;color:#20352e;font:14px/1.55 'DM Sans',Arial,sans-serif}
    #amaru-panel[hidden]{display:none}
    #amaru-head{background:#123d32;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:11px}
    #amaru-head strong{display:block;font:800 16px Manrope,Arial,sans-serif}
    #amaru-head small{color:#e7b85c;font-size:11px}
    #amaru-close{margin-left:auto;background:transparent;border:0;color:#fff;font-size:22px;cursor:pointer;padding:0 4px}
    #amaru-body{padding:15px 16px}
    #amaru-body p{margin:0 0 12px}
    #amaru-voice{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}\n    #amaru-voice button{border:0;border-radius:9px;padding:9px 11px;background:#e7b85c;color:#173c31;font-weight:800;font-size:12px;cursor:pointer}\n    #amaru-voice button:last-child{background:#edf3e9;color:#214b39}\n    #amaru-links{display:grid;grid-template-columns:1fr 1fr;gap:7px}
    #amaru-links a{display:block;text-decoration:none;background:#edf3e9;color:#214b39;border-radius:9px;padding:8px 9px;font-size:11px;font-weight:700}
    #amaru-links a:hover{background:#e7b85c}
    @media(max-width:480px){#amaru-launch{right:12px;bottom:12px}#amaru-panel{right:12px;bottom:68px}}
  `;
  document.head.appendChild(style);
  const panel = document.createElement('section');
  panel.id = 'amaru-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label','Guía virtual Amaru');
  panel.innerHTML = '<div id="amaru-head"><div id="amaru-avatar">AM</div><div><strong>Amaru</strong><small>Guardián de las voces ancestrales · guía virtual</small></div><button id="amaru-close" type="button" aria-label="Cerrar">×</button></div><div id="amaru-body"><p></p><div id="amaru-voice"><button id="amaru-speak" type="button">▶ Escuchar presentación</button><button id="amaru-stop" type="button">■ Detener voz</button></div><div id="amaru-links"></div></div>';
  panel.querySelector('#amaru-body p').textContent = message;
  const links = panel.querySelector('#amaru-links');
  modules.forEach((item,index) => {
    const a = document.createElement('a');
    a.href = new URL('modulos/' + ['pueblos-y-territorios','lenguas-originarias','saberes-y-tradiciones','musica-y-arte','recursos-educativos','historia-y-memoria'][index] + '/', root).href;
    a.textContent = String(index+1).padStart(2,'0') + ' · ' + item[0];
    links.appendChild(a);
  });
  const launcher = document.createElement('button');
  launcher.id = 'amaru-launch';
  launcher.type = 'button';
  launcher.setAttribute('aria-expanded','false');
  launcher.innerHTML = '<span id="amaru-avatar">AM</span><span>Conoce a Amaru</span>';
  const intro = current < 0\n    ? 'Hola. Qué alegría encontrarnos. Soy Amaru, tu guía virtual en Voces Nativas de América. Te invito a emprender un viaje por nuestro continente para descubrir sus pueblos originarios, sus lenguas, sus historias, sus músicas y sus saberes. En cada módulo encontrarás conocimientos, relatos y actividades para aprender. Recuerda: cada pueblo tiene una voz, cada lengua guarda una historia y cada cultura merece nuestro respeto. ¡Comencemos esta aventura! América tiene muchas voces y hoy vamos a escucharlas.'\n    : 'Hola, soy Amaru. Te doy la bienvenida al módulo ' + modules[current][0] + '. ' + modules[current][1] + ' Explora los contenidos y aprende con respeto y curiosidad.';\n  const speak = () => {\n    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {\n      panel.querySelector('#amaru-body p').textContent = message + ' Tu navegador no tiene disponible la función de voz; puedes leer esta presentación en pantalla.';\n      return;\n    }\n    window.speechSynthesis.cancel();\n    const utterance = new SpeechSynthesisUtterance(intro);\n    utterance.lang = 'es-CO';\n    utterance.rate = 0.91;\n    utterance.pitch = 1.02;\n    utterance.volume = 1;\n    const voices = window.speechSynthesis.getVoices();\n    const spanishVoice = voices.find(v => /^es(-|_)/i.test(v.lang) && /colombia|mexico|españa|spanish|español/i.test(v.name)) || voices.find(v => /^es(-|_)/i.test(v.lang));\n    if (spanishVoice) utterance.voice = spanishVoice;\n    window.speechSynthesis.speak(utterance);\n  };\n  panel.querySelector('#amaru-speak').addEventListener('click',speak);\n  panel.querySelector('#amaru-stop').addEventListener('click',() => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });\n  const close = () => {panel.hidden=true;launcher.setAttribute('aria-expanded','false');};\n  launcher.addEventListener('click',() => {\n    panel.hidden=!panel.hidden;\n    launcher.setAttribute('aria-expanded',String(!panel.hidden));\n    if (!panel.hidden) speak();\n    else if ('speechSynthesis' in window) window.speechSynthesis.cancel();\n  });\n  panel.querySelector('#amaru-close').addEventListener('click',close);
  document.body.append(panel,launcher);
})();