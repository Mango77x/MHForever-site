/* MHForever site: language switch, launcher walkthrough, frame-rate demo, release version.
   The page reads fine without this script. English text lives in the HTML; Spanish and Japanese are below. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ language */

  var ES = {
    'nav.project': 'Proyecto', 'nav.games': 'Juegos', 'nav.how': 'Cómo funciona', 'nav.fps': 'Fotogramas', 'nav.status': 'Actividad',
    'nav.roadmap': 'Hoja de ruta', 'nav.faq': 'Preguntas', 'nav.star': 'Estrella en GitHub',
    'hero.h1': 'Los Monster Hunter clásicos, ejecutándose de forma nativa en PC, Mac y Android.',
    'hero.sub': 'Las consolas se quedan atrás. Las grandes cacerías, no. MHForever las trae al hardware actual, listas para la próxima generación de cazadores.',
    'hero.cta1': 'Descargar para Windows', 'hero.cta2': 'Ver en GitHub', 'hero.kofi': 'Apoyar MHForever',
    'hero.chip1': 'Siete juegos jugables', 'hero.chip2': 'Windows · Linux · macOS · Android', 'hero.chip5': 'Multijugador en línea', 'hero.chip3': 'Última versión en GitHub',
    'hero.note': 'Necesitas tu propia copia del juego. No se incluye ni se descarga ningún archivo del juego.',
    'mock.home': 'Inicio', 'mock.h': 'Trae tu juego.',
    'mock.p': 'Añade tu propia copia y juégala de forma nativa en PC.', 'mock.add': 'Añadir mi copia',
    'mock.unzipped': 'Descomprimido', 'mock.s1': 'Descomprime donde quieras y abre MHForever.exe.',
    'mock.chosen': 'Elegida', 'mock.s3h': 'Comprobando tu copia', 'mock.c1': 'Imagen de disco comprobada',
    'mock.c2': 'Juego preparado en este PC', 'mock.c3': 'No se sube nada', 'mock.s4p': 'Edición europea, ULES01213',
    'mock.play': 'Jugar',
    'what.h': 'Un programa nativo, no un emulador',
    'what.p': 'El código del juego se traduce de antemano a código nativo y los servicios del sistema de la consola se reimplementan. El resultado es un programa normal de Windows, Linux, macOS o Android que ejecuta el juego directamente, con un launcher moderno alrededor.',
    'what.r1h': 'Nativo, no emulado',
    'what.r1p': 'No hay ningún emulador en medio. Por eso son prácticas las resoluciones altas y cualquier mando. El multijugador en línea funciona en todos los juegos de PSP: Freedom Unite, Freedom, Freedom 2 y Portable 3rd.',
    'what.r2h': 'Tu copia, tus archivos',
    'what.r2p': 'MHForever nunca incluye ni descarga recursos del juego. Todo se lee de la imagen de disco que tú aportas, y tus partidas guardadas se quedan en tu dispositivo.',
    'how.h': 'De tu imagen de disco a jugar', 'how.p': 'Cuatro pasos, todos dentro del launcher. Sin herramientas de desarrollo.',
    'how.s1h': 'Descarga y descomprime', 'how.s1p': 'Baja de la página de Releases el archivo de tu sistema (zip para Windows y Mac, tar.gz para Linux) y descomprímelo donde quieras. En Mac, muévelo a Aplicaciones y permítelo la primera vez en Ajustes del Sistema > Privacidad y seguridad > Abrir igualmente. En Android, abre el .apk y permite que tu navegador instale apps.',
    'how.s2h': 'Añade tu copia', 'how.s2p': 'Abre MHForever y elige tu propio .iso de Freedom Unite (o de Portable 2nd G), de Monster Hunter Freedom (MHF1, Monster Hunter Portable en Japón), de Monster Hunter Freedom 2 o de Monster Hunter Portable 3rd (japonés, tal cual o con el parche de fans en inglés). Usa una imagen normal y sin comprimir de tu UMD. Para Dos (PlayStation 2), elige el .iso de tu disco: japonés, tal cual o con el parche de fans en inglés. Para 3 Ultimate, 4 Ultimate o 4G, elige una imagen .cci descifrada de tu cartucho; para 3 Ultimate de Wii U, un .wua descifrado de tu copia.',
    'how.s3h': 'Deja que lo compruebe y lo prepare', 'how.s3p': 'El launcher verifica tu copia y prepara en tu dispositivo lo que el juego necesita. También puede guardar una copia de la imagen en su propia carpeta.',
    'how.s4h': 'Pulsa Jugar', 'how.s4p': 'Los mandos funcionan sin configurar y hay teclas por defecto para teclado. También puedes asignar cada acción de tu cazador, arma por arma. En Android hay además controles táctiles.',
    'fps.h': 'Más fluido que el original',
    'fps.p': 'La comparación muestra Freedom Unite. Su juego original va a 30 fotogramas por segundo; MHForever puede dibujar fotogramas intermedios, hasta 180 fps, para que el movimiento se vea más suave en una pantalla rápida. Monster Hunter Freedom, Freedom 2, Portable 3rd y Dos también lo tienen. Compara las opciones.',
    'fps.note': 'Se elige en los Ajustes del juego del launcher (Game settings) o en el menú del juego (Esc). Las escenas pesadas pueden no mantener las tasas más altas. En una pantalla de 60 Hz, todo lo que pase de 60 se ve igual que 60.',
    'fps.label': 'Fotogramas por segundo', 'fps.pause': 'Pausar', 'fps.unit': 'fotogramas por segundo',
    'games.h': 'Juegos actuales', 'games.p': 'Los Monster Hunter clásicos y en qué punto está cada uno. El color significa que funciona hoy.', 'games.first': 'Lanzado en', 'games.reg': 'Regiones:', 'games.s.full': 'Totalmente implementado', 'games.s.partial': 'Parcialmente implementado', 'games.s.planned': 'Planeado', 'games.s.none': 'No implementado', 'games.note': 'Monster Hunter y las portadas de sus juegos pertenecen a Capcom. Se muestran solo para identificar cada juego. MHForever no está afiliado a Capcom.',
    'st.h': 'Actividad del proyecto',
    'st.issue': 'Reportar un problema',
    'live.k': 'Última versión', 'live.dl': 'Descargar', 'live.changes': 'Novedades de la última versión', 'live.full': 'Notas completas', 'live.loading': 'Cargando notas de la versión…', 'live.empty': 'No hay notas de la versión disponibles.', 'live.stars': 'Estrellas', 'live.commit': 'Última actualización', 'live.issues': 'Issues abiertas', 'live.ci': 'Compilación', 'ci.pass': 'Correcta', 'ci.fail': 'Fallando', 'ci.run': 'En curso', 'live.src': 'Datos leídos en directo desde GitHub.',
    'rm.h': 'Hoja de ruta', 'rm.p': 'Lo que está hecho y lo que viene después. El tablero completo está en Trello y se mantiene al día.',
    'rm.link': 'Ver la hoja de ruta pública',
    'rm.a': 'Runtime de PSP y recompilador',
    'hero.cta1l': 'Descargar para Linux', 'hero.cta1a': 'Descargar para Android', 'hero.cta1m': 'Descargar para Mac', 'live.altm': 'Descarga para Mac', 'live.alta': 'Descarga para Android', 'live.altl': 'Descarga para Linux', 'live.altw': 'Descarga para Windows', 'rm.j': 'Versiones para Windows, Linux, macOS y Android', 'rm.h2': 'Más juegos de la saga, en PSP y más allá',
    'rm.done': 'Hecho', 'rm.now': 'En curso', 'rm.plan': 'Planeado',
    'faq.h': 'Preguntas', 'faq.p': 'Respuestas cortas a lo que más se pregunta.',
    'faq.q1': '¿Necesito tener el juego?', 'faq.a1': 'Sí, una copia tuya. MHForever no incluye ni descarga archivos de los juegos.',
    'faq.q3': '¿Es un emulador?', 'faq.a3': 'No. El código del juego se traduce a un programa normal de Windows, Linux, macOS o Android que lo ejecuta directamente.',
    'faq.q2': '¿Qué versiones funcionan?', 'faq.a2': 'También funcionan Freedom DX, FUComplete y los parches de fans en inglés. Los juegos de 3DS necesitan una imagen descifrada del cartucho (.cci), y Dos, un procesador con AVX2 (Intel desde 2013, AMD desde 2015).',
    'faq.q6': '¿Funciona en Linux, Steam Deck y Android?', 'faq.a6': 'Sí. La descarga de Linux también se abre en Steam Deck, sin instalar nada. En Android necesitas la versión 8 o posterior en un dispositivo ARM de 64 bits, y un buen móvil para los juegos de 3DS; se juega con controles táctiles o con mando. No tenemos una Deck y probamos Android sobre todo en un emulador, así que cuéntanos cómo te va.',
    'faq.q5': '¿Puedo jugar en línea con amigos?', 'faq.a5': 'Sí, en los cuatro juegos de PSP, y también con jugadores de PPSSPP. Abre Settings → Online, elige el servidor más cercano y quedad en la Sala de Reunión. Puedes añadir amigos por código, invitarlos, abrir una sala privada o activar el chat de la sala, en los servidores que lo permitan. Dos y los juegos de 3DS son sin conexión.',
    'faq.q16': '¿Qué añade a los juegos originales?', 'faq.a16': 'Más resolución, hasta 180 fps, pantalla panorámica, cámara analógica, apuntar con el stick derecho o el ratón y controles a tu gusto, en todos los juegos. Los de PSP tienen además extras como recolectar manteniendo el botón, un indicador de afilado y transiciones rápidas, y en ellos puedes reducir el HUD, igual que en los de 3DS. El launcher tiene una wiki de cada juego, leída de tu propia copia (faltan algunas regiones). Todo es opcional, y con Escape (Atrás en Android) abres los ajustes mientras juegas.',
    'faq.q13': '¿Puedo usar mods y packs de texturas HD?', 'faq.a13': 'Sí, en todos los juegos. Se añaden en los ajustes del juego: un mod puede ser un .zip, un .rar o una carpeta. Funcionan los packs de texturas hechos para PPSSPP, como KHD, y en Dos los de PCSX2. No se incluye ninguno.',
    'faq.q8': '¿Qué pasa con mis partidas?', 'faq.a8': 'Actualizar nunca las toca. También puedes traer partidas de una PSP o de PPSSPP, de la misma versión regional del juego, en Game settings → Saves. En Android, desinstalar la app las borra: antes, cópialas fuera con Back up saves.',
    'faq.q15': '¿Es compatible con RetroAchievements?', 'faq.a15': 'Sí, en modo casual, en Freedom Unite, Freedom, Portable 3rd y Dos, con las copias que RetroAchievements reconoce. Inicia sesión en los ajustes del launcher. RetroAchievements es un proyecto independiente de la comunidad.',
    'faq.q17': '¿Se usa IA para hacer MHForever?', 'faq.a17': 'Sí, como herramienta: ayuda a escribir y probar el código, y a hacer esta web y sus traducciones. El responsable del proyecto supervisa todo el trabajo y revisa cada cambio antes de aceptarlo. Si aun así se escapa algún fallo, se corrige. El código es abierto y cualquiera puede comprobarlo.',
    'faq.q4': '¿Es legal?', 'faq.a4': 'MHForever no contiene código ni recursos de Capcom, Sony ni Nintendo, y usas tu propia copia. No está afiliado a ninguna de ellas. Esto no es asesoramiento legal y las leyes cambian según el país.',
    'faq.q7': '¿Cómo reporto un fallo?', 'faq.a7': 'Abre una issue en GitHub con tu versión y lo que pasó, o pregunta en Discord.',
    'faq.g1': 'El proyecto', 'faq.g2': 'Tu copia', 'faq.g3': 'Jugar en línea', 'faq.g4': 'Jugar', 'faq.g5': 'Si algo falla',
    'faq.q18': '¿Qué otros juegos vendrán?', 'faq.a18': 'Tri está planeado. Sobre Generations Ultimate y Frontier no hay nada decidido. La hoja de ruta está en esta página.',
    'faq.q19': '¿Hay versión para Mac?', 'faq.a19': 'Sí, para Mac con Apple silicon (M1 o posterior) y macOS 13 o posterior, con todos los juegos menos el de Wii U, cuyos gráficos macOS no admite. No está registrada en Apple: la primera vez que la abras, permítela en Ajustes del Sistema > Privacidad y seguridad > Abrir igualmente.',
    'faq.q20': '¿De dónde saco los juegos?', 'faq.a20': 'De tu propio disco o cartucho, copiado con tu propia consola. No podemos compartir juegos, enlazarlos ni ayudarte a encontrarlos.',
    'faq.q21': '¿Qué archivos acepta?', 'faq.a21': 'Para los juegos de PSP y Dos, un .iso normal. Para los de 3DS, un .cci o .3ds descifrado; el .cia solo sirve para la actualización 1.1 de 4 Ultimate, que se añade en Game settings. Para 3 Ultimate de Wii U, un .wua descifrado. Para Portable 3rd HD Ver., su imagen de PSP (.iso, NPJB40001), no la de PS3.',
    'faq.q22': 'No reconoce mi copia. ¿Por qué?', 'faq.a22': 'Suele ser una región o versión que no es compatible, o una copia modificada antes. Prueba con una copia tuya limpia y aplica los parches después. Puede que en un emulador sí funcione, porque los emuladores no lo comprueban.',
    'faq.q23': '¿Puedo jugar a Portable 3rd en inglés?', 'faq.a23': 'Sí. Aplica el parche en inglés hecho por fans a tu copia japonesa y añade la copia parcheada al launcher. El parche no está incluido.',
    'faq.q24': '¿Cómo me junto con mis amigos?', 'faq.a24': 'En Settings → Online, elegid todos el mismo servidor y luego la misma sala pública o una privada, y quedad en la Sala de Reunión. No hace falta VPN. Todos necesitáis el mismo juego, y Freedom Unite (EU, NA) no coincide con el Portable 2nd G japonés. Los jugadores de PPSSPP pueden entrar en las salas públicas, pero no ven nuestro chat.',
    'faq.q25': '¿Tendrán modo en línea Dos, 3 Ultimate y 4 Ultimate?', 'faq.a25': 'Todavía no, y no hay fecha. Por ahora son para un jugador.',
    'faq.q26': '¿Dónde encuentro mods y packs de texturas?', 'faq.a26': 'En las webs donde los publican sus autores, como Nexus Mods. Nosotros no alojamos ninguno. El mod debe ser para la región y la versión de tu juego: en 4 Ultimate, uno hecho para la 1.1 necesita la actualización 1.1. Un pack de texturas solo lo ves tú, así que tus amigos no lo necesitan.',
    'faq.q27': '¿Puedo usar DLC y misiones de evento?', 'faq.a27': 'Todavía no hay forma de descargarlos en MHForever. FUComplete y Freedom DX traen sus propias misiones de evento.',
    'faq.q28': '¿Puedo traer mi partida de 3DS o de Citra?', 'faq.a28': 'Sí, si es de la misma región que tu juego, aunque estos juegos aún no tienen botón para importar. Exporta la partida con Checkpoint o búscala en la carpeta de tu emulador: los archivos se llaman system, user1, user2, etc. Abre el juego una vez en MHForever y ciérralo. Después abre la carpeta que aparece en Game settings → Saves, entra en savedata y en la carpeta del número largo, y pon ahí los archivos. Guarda una copia de los originales.',
    'faq.q29': 'El stick derecho no mueve la cámara en 4 Ultimate', 'faq.a29': 'En la aldea, pulsa START → Options → página 3 → Circle Pad Pro → Yes, y guarda.',
    'faq.q30': '¿Qué pasa con la segunda pantalla de la 3DS?', 'faq.a30': 'Lo eliges en Game settings: en una esquina, al lado de la principal u oculta. Los dispositivos con dos pantallas, como la AYN Thor, muestran por ahora las dos en una sola.',
    'faq.q31': '¿El juego va más rápido con más fps?', 'faq.a31': 'No, cada juego mantiene su velocidad: MHForever crea las imágenes intermedias. En 3 Ultimate también puedes activar Native 60 fps, pero entonces algunas cosas del juego van más rápido de lo normal.',
    'faq.q32': 'Mi antivirus avisa de MHForever, o falta el código recompilado', 'faq.a32': 'Algunos antivirus marcan los programas nuevos sin firma de pago y pueden borrar algún archivo. Descarga solo desde nuestras versiones en GitHub. Si falta un archivo, mira el historial de tu antivirus o descomprime la descarga en una carpeta nueva. Tus partidas se guardan en otro sitio.',
    'faq.more': 'Ediciones y códigos exactos en GitHub', 'trailer.play': 'Ver el tráiler',
    'end.discord': 'Únete al Discord',
    'end.h': '¿Listo para cazar?', 'end.p': 'Descarga el launcher, añade tu propia copia y pulsa Jugar.',
    'foot.legal': 'MHForever es un proyecto de fans no oficial. No está afiliado, respaldado ni patrocinado por Capcom, Sony ni Nintendo. Monster Hunter es una marca de su propietario y se usa aquí solo para describir con qué juegos funciona el proyecto.',
    'rm.o': 'Freedom Unite, Freedom, Freedom 2 y Portable 3rd jugables', 'rm.r': '3 Ultimate (3DS y Wii U), 4 Ultimate y 4G (3DS) jugables', 'rm.d': 'Dos (PlayStation 2) jugable, en japonés o con el parche en inglés', 'rm.m': 'Mods y packs de texturas HD en todos los juegos',
  };

  var JA = {
    'nav.project': 'プロジェクト', 'nav.games': '対応ゲーム', 'nav.how': '使い方', 'nav.fps': 'フレームレート', 'nav.status': '活動',
    'nav.roadmap': 'ロードマップ', 'nav.faq': 'よくある質問', 'nav.star': 'GitHubでスター',
    'hero.h1': '往年のモンスターハンターを、PC、Mac、Androidでネイティブに。',
    'hero.sub': 'ハードは時代とともに去っても、名作の狩りは色あせない。MHForeverが現代の環境によみがえらせ、次の世代のハンターへつなぎます。',
    'hero.cta1': 'Windows版をダウンロード', 'hero.cta2': 'GitHubで見る', 'hero.kofi': 'MHForeverを支援',
    'hero.chip1': '7作品がプレイ可能', 'hero.chip2': 'Windows ・ Linux ・ macOS ・ Android', 'hero.chip5': 'オンラインマルチプレイ', 'hero.chip3': 'GitHubの最新リリース',
    'hero.note': 'ご自身で入手したゲームのコピーが必要です。ゲームのファイルは同梱されず、ダウンロードもされません。',
    'mock.home': 'ホーム', 'mock.h': 'ゲームを持ち込もう。',
    'mock.p': 'お手持ちのコピーを追加して、PCでネイティブに遊べます。', 'mock.add': 'コピーを追加',
    'mock.unzipped': '展開済み', 'mock.s1': '好きな場所に展開して、MHForever.exe を開きます。',
    'mock.chosen': '選択済み', 'mock.s3h': 'コピーを確認中', 'mock.c1': 'ディスクイメージを確認しました',
    'mock.c2': 'このPCでゲームを準備しました', 'mock.c3': '何もアップロードされません', 'mock.s4p': '欧州版 ULES01213',
    'mock.play': 'プレイ',
    'what.h': 'エミュレーターではなく、ネイティブなプログラム',
    'what.p': 'ゲームのコードは事前にネイティブコードへ変換され、本体のシステム機能は再実装されています。その結果、ゲームを直接動かす通常のWindows・Linux・macOS・Androidプログラムになり、周りには最新のランチャーが付きます。',
    'what.r1h': 'エミュレーターではなくネイティブ',
    'what.r1p': 'エミュレーターを介しません。だから高解像度や好きなコントローラーを利用できます。オンラインマルチプレイは、PSPの全作品（Freedom Unite、Freedom、Freedom 2、ポータブル 3rd）で遊べます。',
    'what.r2h': 'あなたのコピー、あなたのファイル',
    'what.r2p': 'MHForeverはゲームのデータを同梱もダウンロードもしません。すべてあなたが用意したディスクイメージから読み込まれ、セーブデータもお使いの端末に残ります。',
    'how.h': 'ディスクイメージからプレイまで', 'how.p': '手順は4つ。すべてランチャーの中で完結し、開発ツールは不要です。',
    'how.s1h': 'ダウンロードして展開', 'how.s1p': 'Releasesページからお使いの環境のファイル（WindowsとMacはzip、Linuxはtar.gz）を入手し、好きな場所に展開します。Macでは「アプリケーション」に移動し、初回だけ「システム設定 > プライバシーとセキュリティ > このまま開く」で許可します。Androidでは .apk を開き、ブラウザーによるアプリのインストールを許可します。',
    'how.s2h': 'コピーを追加', 'how.s2p': 'MHForever を開き、お手持ちのFreedom Unite（またはポータブル 2nd G）、Monster Hunter Freedom（MHF1、日本ではモンスターハンターポータブル）、Monster Hunter Freedom 2、もしくはモンスターハンターポータブル 3rd（そのまま、または英語化パッチ適用版）の .iso を選びます。UMDから圧縮せずに吸い出した通常のイメージを使用してください。ドス（PlayStation 2）の場合は、ディスクの .iso（日本語版そのまま、または英語化パッチ適用版）を選びます。3 Ultimate、4 Ultimate、MH4Gの場合は、お手持ちのカートリッジから吸い出した復号済みの .cci を選びます。Wii U版の3 Ultimateは復号済みの .wua です。',
    'how.s3h': '確認と準備を任せる', 'how.s3p': 'ランチャーがコピーを検証し、ゲームに必要なものをお使いの端末で準備します。イメージのコピーを専用フォルダに保存することもできます。',
    'how.s4h': 'プレイを押す', 'how.s4p': 'ゲームパッドは設定なしで使え、キーボードの初期設定も用意されています。ハンターの各アクションを武器ごとに割り当てることもできます。Androidではタッチ操作も使えます。',
    'fps.h': 'オリジナルよりなめらかに',
    'fps.p': '下の比較はFreedom Uniteのものです。オリジナルは毎秒30フレームで動きますが、MHForeverは間のフレームを追加で描いて最大180fpsにできます。Monster Hunter Freedom、Freedom 2、モンスターハンターポータブル 3rd、ドスも対応しています。',
    'fps.note': 'ランチャーのゲーム設定（Game settings）、またはゲーム内メニュー（Esc）で選べます。負荷の高い場面では最高レートを維持できないことがあります。60Hzの画面では、60を超えても60と同じ見え方になります。',
    'fps.label': '毎秒のフレーム数', 'fps.pause': '一時停止', 'fps.unit': 'フレーム／秒',
    'games.h': '対応ゲーム', 'games.p': 'クラシックなモンスターハンターシリーズと、それぞれの対応状況です。色がついているものは現在プレイできます。', 'games.first': '初出', 'games.reg': '発売地域:', 'games.s.full': '完全対応', 'games.s.partial': '一部対応', 'games.s.planned': '対応予定', 'games.s.none': '未対応', 'games.note': 'モンスターハンターおよび各ゲームのカバーアートはカプコンに帰属します。ゲームを識別する目的でのみ表示しています。MHForeverはカプコンとは無関係です。',
    'st.h': 'プロジェクトの活動',
    'st.issue': '問題を報告する',
    'live.k': '最新リリース', 'live.dl': 'ダウンロード', 'live.changes': '最新リリースの変更点', 'live.full': 'すべてのリリースノート', 'live.loading': 'リリースノートを読み込み中…', 'live.empty': 'リリースノートはありません。', 'live.stars': 'スター', 'live.commit': '最終更新', 'live.issues': '未解決のIssue', 'live.ci': 'ビルド', 'ci.pass': '成功', 'ci.fail': '失敗', 'ci.run': '実行中', 'live.src': 'GitHubからリアルタイムで取得しています。',
    'rm.h': 'ロードマップ', 'rm.p': '完了したことと、これからのこと。全体のボードはTrelloにあり、随時更新しています。',
    'rm.link': '公開ロードマップを見る',
    'rm.a': 'PSPランタイムとリコンパイラー',
    'hero.cta1l': 'Linux版をダウンロード', 'hero.cta1a': 'Android版をダウンロード', 'hero.cta1m': 'Mac版をダウンロード', 'live.altm': 'Mac版', 'live.alta': 'Android版', 'live.altl': 'Linux版', 'live.altw': 'Windows版', 'rm.j': 'Windows版、Linux版、macOS版、Android版のリリース', 'rm.h2': 'シリーズのほかのゲーム（PSPとその先へ）',
    'rm.done': '完了', 'rm.now': '取り組み中', 'rm.plan': '予定',
    'faq.h': 'よくある質問', 'faq.p': 'よく聞かれることへの短い答えです。',
    'faq.q1': 'ゲームを持っている必要がありますか？', 'faq.a1': 'はい、ご自身のコピーが必要です。ゲームのファイルは同梱もダウンロードもされません。',
    'faq.q3': 'エミュレーターですか？', 'faq.a3': 'いいえ。ゲームのコードを通常のWindows・Linux・macOS・Androidプログラムに変換し、直接動かします。',
    'faq.q2': 'どのバージョンで動きますか？', 'faq.a2': 'Freedom DX、FUComplete、英語化パッチにも対応しています。3DSの作品には復号済みのカートリッジイメージ（.cci）が、ドスにはAVX2対応のプロセッサー（Intelは2013年以降、AMDは2015年以降）が必要です。',
    'faq.q6': 'Linux、Steam Deck、Androidで動きますか？', 'faq.a6': 'はい。Linux版はSteam Deckでも何もインストールせずに開きます。AndroidはAndroid 8以降の64ビットARM端末が必要で、3DSの作品には高性能な端末が必要です。タッチ操作でもコントローラーでも遊べます。開発者はDeckを持っておらず、Androidも主にエミュレーターでテストしているため、お使いの端末での報告をお待ちしています。',
    'faq.q5': 'フレンドとオンラインで遊べますか？', 'faq.a5': 'はい、PSPの4作品で遊べます。PPSSPPのプレイヤーとも一緒に遊べます。Settings → Online でいちばん近いサーバーを選び、集会所で合流してください。コードでのフレンド追加、招待、プライベートルームに加え、対応サーバーでは集会所チャットも使えます。ドスと3DSの作品はオフライン専用です。',
    'faq.q16': 'オリジナルのゲームに何が追加されますか？', 'faq.a16': '全作品で、高解像度、最大180fps、ワイドスクリーン、アナログカメラ、右スティックやマウスでの照準、操作の割り当て変更が使えます。PSPの作品には、長押しでの採取、斬れ味ゲージ、画面切り替えの高速化などもあり、3DSの作品と同じくHUDを小さくできます。ランチャーには各作品のウィキがあり、お手持ちのコピーから読み込みます（一部の地域版は未対応）。すべて任意で、プレイ中にEsc（Androidでは戻る）で設定を開けます。',
    'faq.q13': 'MODやHDテクスチャパックは使えますか？', 'faq.a13': 'はい、全作品で使えます。ゲームの設定で追加してください。MODは .zip、.rar、フォルダーのどれでもかまいません。テクスチャパックは、KHDなどPPSSPP向けのもの、ドスではPCSX2向けのものに対応しています。どれも同梱されていません。',
    'faq.q8': 'セーブデータはどうなりますか？', 'faq.a8': 'アップデートしても影響を受けません。同じ地域版のものなら、PSPやPPSSPPのセーブデータも Game settings → Saves で取り込めます。Androidではアプリをアンインストールすると消えるため、先に Back up saves で外部にコピーしてください。',
    'faq.q15': 'RetroAchievementsに対応していますか？', 'faq.a15': 'はい、カジュアルモードで対応しています。対象はFreedom Unite、Freedom、ポータブル 3rd、ドスのうち、RetroAchievementsに登録されている版です。ランチャーの設定からサインインしてください。RetroAchievementsは独立したコミュニティのプロジェクトです。',
    'faq.q17': 'MHForeverの開発にAIを使っていますか？', 'faq.a17': 'はい、ツールとして使っています。コードの作成とテスト、このサイトの制作と翻訳に役立てています。開発責任者がすべての作業を監督し、変更はひとつずつ確認してから採用しています。それでも不具合が見つかった場合は修正します。コードはオープンソースなので、誰でも内容を確認できます。',
    'faq.q4': '合法ですか？', 'faq.a4': 'MHForeverにはCapcom、Sony、Nintendoのコードやデータは含まれず、ご自身のコピーを使います。各社とは無関係です。これは法的助言ではなく、法律は国によって異なります。',
    'faq.q7': '不具合はどう報告すればいいですか？', 'faq.a7': 'バージョンと状況を添えてGitHubでissueを開くか、Discordで質問してください。',
    'faq.g1': 'プロジェクトについて', 'faq.g2': 'ゲームのコピー', 'faq.g3': 'オンラインプレイ', 'faq.g4': 'プレイについて', 'faq.g5': '困ったときは',
    'faq.q18': '今後どの作品に対応しますか？', 'faq.a18': 'トライを予定しています。Generations Ultimateとフロンティアについては何も決まっていません。ロードマップはこのページにあります。',
    'faq.q19': 'Mac版はありますか？', 'faq.a19': 'はい。Appleシリコン（M1以降）とmacOS 13以降に対応し、Wii U版以外の全作品を遊べます（Wii U版のグラフィックはmacOSが対応していません）。Appleに登録していないため、初回は「システム設定 > プライバシーとセキュリティ > このまま開く」で許可してください。',
    'faq.q20': 'ゲームはどこで入手できますか？', 'faq.a20': 'お持ちのディスクやカートリッジから、ご自身の本体でコピーしたものを使ってください。ゲームの配布やリンクの案内、入手先を探すお手伝いはできません。',
    'faq.q21': 'どのファイル形式に対応していますか？', 'faq.a21': 'PSPの作品とドスは通常の .iso、3DSの作品は復号済みの .cci または .3ds です。.cia は4 Ultimateの更新データ1.1専用で、Game settings から追加します。Wii U版の3 Ultimateは復号済みの .wua です。ポータブル 3rd HD Ver. はPS3版ではなく、PSP形式のイメージ（.iso、NPJB40001）を使ってください。',
    'faq.q22': 'コピーが認識されません。なぜですか？', 'faq.a22': '多くの場合、未対応の地域版やバージョンか、すでに改変されたコピーです。ご自身の未改変のコピーで試し、パッチはそのあとに当ててください。エミュレーターはこの確認をしないため、そちらでは動くことがあります。',
    'faq.q23': 'ポータブル 3rdを英語で遊べますか？', 'faq.a23': 'はい。お持ちの日本語版にファン制作の英語化パッチを当て、そのコピーをランチャーに追加してください。パッチは同梱されていません。',
    'faq.q24': 'フレンドと合流するには？', 'faq.a24': 'Settings → Online で全員が同じサーバーを選び、同じ公開の集会所かプライベートルームに入って、集会所で合流してください。VPNは不要です。全員が同じ作品である必要があり、Freedom Unite（EU・NA）と日本版のポータブル 2nd Gは合流できません。PPSSPPのプレイヤーも公開の集会所に参加できますが、こちらのチャットは見えません。',
    'faq.q25': 'ドス、3 Ultimate、4 Ultimateはオンラインに対応しますか？', 'faq.a25': 'まだ対応しておらず、時期も未定です。現在は1人用です。',
    'faq.q26': 'MODやテクスチャパックはどこにありますか？', 'faq.a26': 'Nexus Modsなど、作者が公開しているサイトで探してください。こちらでは配布していません。MODはゲームの地域版とバージョンに合っている必要があり、4 Ultimateの1.1向けMODには更新データ1.1が必要です。テクスチャパックはご自身の画面だけに反映されるため、フレンドは持っていなくてもかまいません。',
    'faq.q27': 'DLCやイベントクエストは使えますか？', 'faq.a27': 'MHForeverにはまだダウンロードする機能がありません。FUCompleteとFreedom DXには独自のイベントクエストが含まれています。',
    'faq.q28': '3DSやCitraのセーブデータを使えますか？', 'faq.a28': 'はい、ゲームと同じ地域版のものなら使えます。ただし、これらの作品にはまだ取り込みボタンがありません。Checkpointで書き出すか、エミュレーターのフォルダーで system、user1、user2 などのファイルを探してください。MHForeverでゲームを一度起動して閉じ、Game settings → Saves に表示されるフォルダーを開いて、savedata の中の長い数字のフォルダーにファイルを入れます。元のファイルは必ず控えを残してください。',
    'faq.q29': '4 Ultimateで右スティックを倒してもカメラが動きません', 'faq.a29': '村で START → Options → 3ページ目 → Circle Pad Pro → Yes を選び、セーブしてください。',
    'faq.q30': '3DSの下画面はどうなりますか？', 'faq.a30': 'Game settings で、隅に表示、メイン画面の横に表示、非表示から選べます。AYN Thorなどの2画面端末でも、現在は1つの画面にまとめて表示されます。',
    'faq.q31': 'フレームレートを上げるとゲームは速くなりますか？', 'faq.a31': 'いいえ、どのゲームも速度は変わりません。間のコマはMHForeverが作ります。3 UltimateではNative 60 fpsも選べますが、ゲーム内の一部の動きが本来より速くなります。',
    'faq.q32': 'ウイルス対策ソフトに検出される、または再コンパイル済みコードがないと表示される', 'faq.a32': '有料の署名がない新しいプログラムを検出し、ファイルを削除するウイルス対策ソフトがあります。ダウンロードはGitHubのリリースからのみ行ってください。ファイルがないときは、ウイルス対策ソフトの履歴を確認するか、ダウンロードしたものを新しいフォルダーに展開してください。セーブデータは別の場所に保存されています。',
    'faq.more': '対応する版とコードの一覧（GitHub）', 'trailer.play': 'トレーラーを見る',
    'end.discord': 'Discordに参加',
    'end.h': '狩りの準備はできましたか？', 'end.p': 'ランチャーをダウンロードし、お手持ちのコピーを追加して、プレイを押すだけです。',
    'foot.legal': 'MHForeverは非公式のファンプロジェクトです。Capcom、Sony、Nintendoとは提携・承認・後援の関係にありません。Monster Hunterは各権利者の商標であり、このプロジェクトが対応するゲームを説明する目的でのみ使用しています。',
    'rm.o': 'Freedom Unite、Freedom、Freedom 2、ポータブル 3rdに対応', 'rm.r': '3 Ultimate（3DS、Wii U）、4 Ultimate、MH4G（3DS）に対応', 'rm.d': 'ドス（PlayStation 2、日本語版と英語化パッチ適用版）に対応', 'rm.m': '全作品でMODとHDテクスチャパックに対応',
  };

  var DICT = { es: ES, ja: JA };
  var system = /Android/i.test(navigator.userAgent) ? 'and' : /Linux|X11/i.test(navigator.userAgent) ? 'lin' : /Macintosh/i.test(navigator.userAgent) ? 'mac' : 'win';
  /* The downloads sit side by side; the visitor's own system comes first, highlighted. */
  Array.prototype.forEach.call(document.querySelectorAll('.dl-win, .dl-lin, .dl-mac, .dl-and'), function (a) {
    var primary = a.classList.contains('dl-' + system);
    a.classList.toggle('primary', primary);
    a.classList.toggle('ghost', !primary);
    if (primary) a.parentNode.insertBefore(a, a.parentNode.firstChild);
  });
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var EN = {};
  nodes.forEach(function (n) { EN[n.getAttribute('data-i18n')] = n.textContent; });
  var lang = 'en';
  var version = '';

  function versionText() {
    if (!version) return null;
    return ({ es: 'Versión ', ja: 'バージョン ' }[lang] || 'Version ') + version;
  }
  function apply(l) {
    lang = l;
    root.lang = l;
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      var v = (DICT[l] && DICT[l][k]) || EN[k];
      if (k === 'hero.chip3' && versionText()) v = versionText();
      n.textContent = v;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l));
    });
    syncPause();
    renderLive();
    try { localStorage.setItem('mhf-lang', l); } catch (e) { /* storage may be blocked */ }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });
  var saved = null;
  try { saved = localStorage.getItem('mhf-lang'); } catch (e) { saved = null; }
  var browser = (navigator.language || 'en').toLowerCase();
  var initial = saved && (saved === 'en' || DICT[saved]) ? saved : (browser.indexOf('es') === 0 ? 'es' : browser.indexOf('ja') === 0 ? 'ja' : 'en');

  /* ------------------------------------------------------------ game covers: use the art when the file exists */

  Array.prototype.forEach.call(document.querySelectorAll('.game .art'), function (img) {
    var probe = new Image();
    probe.onload = function () { img.parentNode.classList.add('has-art'); };
    probe.src = img.getAttribute('src');
  });

  /* ------------------------------------------------------------ cover tilt: the hovered cover leans towards the pointer */

  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    Array.prototype.forEach.call(document.querySelectorAll('.game'), function (g) {
      g.addEventListener('pointermove', function (e) {
        var r = g.getBoundingClientRect();
        g.style.setProperty('--ry', (((e.clientX - r.left) / r.width) - 0.5) * 14 + 'deg');
        g.style.setProperty('--rx', (0.5 - ((e.clientY - r.top) / r.height)) * 14 + 'deg');
      });
      g.addEventListener('pointerleave', function () { g.style.removeProperty('--rx'); g.style.removeProperty('--ry'); });
    });
  }

  /* ------------------------------------------------------------ trailer: YouTube loads only when it is played; without this script it is a link */

  var trailer = document.querySelector('#trailer a');
  if (trailer) {
    trailer.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + trailer.getAttribute('data-yt') + '?autoplay=1&rel=0&playsinline=1&hl=' + lang;
      f.title = 'MHForever trailer';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      trailer.parentNode.replaceChild(f, trailer);
      f.focus();
    });
  }

  /* ------------------------------------------------------------ latest release */

  var live = { rel: null, repo: null, ci: null };
  var CI_LABEL = { en: { pass: 'Passing', fail: 'Failing', run: 'Running' } };
  var API = 'https://api.github.com/repos/Mango77x/MHForever';
  var TTL = 10 * 60 * 1000; /* the unauthenticated API allows 60 requests an hour per IP */

  function $(id) { return document.getElementById(id); }
  function fmtDate(iso) {
    try { return new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(iso)); }
    catch (e) { return String(iso).slice(0, 10); }
  }
  function fmtSize(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : ''; }
  function renderReleaseNotes(rel) {
    var title = $('releaseTitle'), body = $('releaseNotes');
    if (!title || !body) return;
    body.textContent = '';
    if (!rel) {
      title.textContent = '—';
      var empty = document.createElement('p');
      empty.textContent = (DICT[lang] && DICT[lang]['live.empty']) || 'Release notes unavailable.';
      body.appendChild(empty);
      return;
    }
    title.textContent = rel.name || rel.tag_name || 'Latest release';
    var source = String(rel.body || '');
    var lines = source.split(/\r?\n/);
    var sections = [], current = null, open = false; /* open: the last item may go on in the next line */
    lines.forEach(function (line) {
      var heading = line.match(/^\s{0,3}#{1,3}\s+(.+?)\s*#*\s*$/);
      if (heading) {
        if (/^(new|added|features?|fixed|fixes|improved|improvements|changed|changes|highlights)$/i.test(heading[1].replace(/[*_]/g, '').trim())) {
          current = { title: heading[1].replace(/[*_]/g, '').trim(), items: [] };
          sections.push(current);
        } else current = null;
        open = false;
      } else if (current) {
        var item = line.match(/^ ?[-*+]\s+(.+)$/); /* only the list's own items, not the ones nested in them */
        if (item) {
          open = current.items.length < 4;
          if (open) current.items.push(item[1].trim());
        } else if (!line.trim() || /^\s*[-*+]\s/.test(line)) open = false;
        else if (open) current.items[current.items.length - 1] += ' ' + line.trim();
      }
    });
    sections = sections.filter(function (section) { return section.items.length; }).slice(0, 2);
    if (!sections.length) {
      var fallback = document.createElement('p');
      fallback.textContent = (DICT[lang] && DICT[lang]['live.empty']) || 'Release notes unavailable.';
      body.appendChild(fallback);
      return;
    }
    sections.forEach(function (section) {
      var group = document.createElement('section');
      var headingEl = document.createElement('h4');
      headingEl.textContent = section.title;
      group.appendChild(headingEl);
      var list = document.createElement('ul');
      section.items.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '');
        list.appendChild(li);
      });
      group.appendChild(list);
      body.appendChild(group);
    });
  }

  function renderLive() {
    var rel = live.rel, repo = live.repo;
    renderReleaseNotes(rel);
    if (rel) {
      $('liveVer').textContent = String(rel.tag_name).replace(/^v/, '');
      $('liveDate').textContent = rel.published_at ? fmtDate(rel.published_at) : '';
      var assets = rel.assets || [];
      var find = function (re) { return assets.filter(function (a) { return re.test(a.name); })[0]; };
      var files = { win: find(/windows[^/]*\.zip$/i), mac: find(/macos[^/]*\.zip$/i), lin: find(/\.tar\.gz$/i), and: find(/\.apk$/i) };
      var asset = files[system] || files.win;
      if (asset) {
        Array.prototype.forEach.call(document.querySelectorAll('.dl-latest'), function (a) { a.href = asset.browser_download_url; });
        $('liveSize').textContent = fmtSize(asset.size);
      }
      Object.keys(files).forEach(function (k) {
        if (files[k]) Array.prototype.forEach.call(document.querySelectorAll('.dl-' + k), function (a) { a.href = files[k].browser_download_url; });
      });
      Array.prototype.forEach.call(document.querySelectorAll('.live-alt'), function (a) {
        var file = files[a.getAttribute('data-alt')];
        a.style.display = file && file !== asset ? '' : 'none';
        if (file) a.href = file.browser_download_url;
      });
      if (rel.html_url) $('liveNotes').href = rel.html_url;
    }
    if (repo) {
      $('liveStars').textContent = String(repo.stargazers_count);
      $('liveCommit').textContent = fmtDate(repo.pushed_at);
      $('liveIssues').textContent = String(repo.open_issues_count);
    }
    var run = live.ci && live.ci.workflow_runs && live.ci.workflow_runs[0];
    if (run) {
      var st = run.status !== 'completed' ? 'run' : run.conclusion === 'success' ? 'pass' : 'fail';
      var el = $('liveCi');
      el.textContent = (DICT[lang] && DICT[lang]['ci.' + st]) || CI_LABEL.en[st];
      el.className = 'ci ' + st;
      el.href = run.html_url;
    }
  }
  function loaded() {
    if (live.rel && live.rel.tag_name) {
      version = String(live.rel.tag_name).replace(/^v/, '');
      var chip = $('ver');
      if (chip) chip.textContent = versionText();
    }
    renderLive();
  }
  function getJSON(url) {
    return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (r) { return r.ok ? r.json() : null; });
  }
  try {
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem('mhf-live') || 'null'); } catch (e) { cached = null; }
    if (cached && Date.now() - cached.t < TTL) {
      live = cached.d;
      loaded();
    } else {
      Promise.all([getJSON(API + '/releases/latest'), getJSON(API), getJSON(API + '/actions/runs?branch=main&per_page=1')]).then(function (r) {
        live = { rel: r[0], repo: r[1], ci: r[2] };
        if (r[0] || r[1] || r[2]) { try { sessionStorage.setItem('mhf-live', JSON.stringify({ t: Date.now(), d: live })); } catch (e) { /* storage blocked */ } }
        loaded();
      }).catch(function () { /* offline or rate limited: the card keeps its links */ });
    }
  } catch (e) { /* fetch unavailable */ }

  /* ------------------------------------------------------------ reveal on scroll */

  var revealSel = '.head, .release-panel, .games, .rows .row, .table > div, .timeline li, .faq details, .demo, .vm > div, .final-in, .how > *';
  var targets = Array.prototype.slice.call(document.querySelectorAll(revealSel));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(function (t) { t.classList.add('reveal'); io.observe(t); });
  }

  /* ------------------------------------------------------------ launcher walkthrough */

  var mock = document.getElementById('mock2');
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var current = 1;
  var auto = !reduce;
  var timer = null;
  function setStep(n) {
    current = n;
    mock.setAttribute('data-state', String(n));
    stepBtns.forEach(function (b) {
      var on = Number(b.getAttribute('data-step')) === n;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }
  function tick() { setStep(current % 4 + 1); }
  function startAuto() { if (auto && !timer) timer = setInterval(tick, 5200); }
  function stopAuto() { clearInterval(timer); timer = null; }
  stepBtns.forEach(function (b) {
    b.addEventListener('click', function () { auto = false; stopAuto(); setStep(Number(b.getAttribute('data-step'))); });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) startAuto(); else stopAuto(); });
    }, { threshold: 0.35 }).observe(document.getElementById('howbox'));
  }

  /* ------------------------------------------------------------ frame-rate demo */

  var cv = document.getElementById('fpsCanvas');
  var ctx = cv.getContext('2d');
  var seg = document.getElementById('fpsSeg');
  var read = document.getElementById('fpsRead');
  var pp = document.getElementById('pp');
  var fps = 30;
  var playing = !reduce;
  var visible = true;
  var t0 = performance.now();
  var offset = 0;
  var sprite = new Image();
  sprite.src = 'img/icon-128.png';
  var W = 720, H = 300;
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * DPR; cv.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  var PERIOD = 2.6; // seconds for one trip across the track
  var SIZE = 68;

  function posAt(t) {
    var p = (t % (PERIOD * 2)) / PERIOD; // 0..2
    var x = p < 1 ? p : 2 - p;           // ping-pong
    var e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; // ease in/out
    return 32 + e * (W - 64 - SIZE);
  }
  function lane(y, label, rate, t, color) {
    ctx.strokeStyle = 'rgba(255,236,210,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(24, y + SIZE + 17); ctx.lineTo(W - 24, y + SIZE + 17); ctx.stroke();
    var tq = Math.floor(t * rate) / rate;
    var x = posAt(tq);
    // trail of the frames drawn in the last 100 ms
    var steps = Math.max(1, Math.round(rate * 0.1));
    for (var i = steps; i >= 1; i--) {
      var xf = posAt(tq - i / rate);
      ctx.globalAlpha = 0.07 + 0.1 * (1 - i / (steps + 1));
      ctx.fillStyle = color;
      ctx.fillRect(xf + SIZE / 2 - 2, y + SIZE + 7, 4, 9);
    }
    ctx.globalAlpha = 1;
    if (sprite.complete && sprite.naturalWidth) ctx.drawImage(sprite, x, y, SIZE, SIZE);
    else { ctx.fillStyle = color; ctx.fillRect(x, y, SIZE, SIZE); }
    ctx.fillStyle = '#a59d90';
    ctx.font = '600 20px Manrope, system-ui, sans-serif';
    ctx.fillText(label, 24, y - 12);
  }
  function draw(now) {
    var t = (playing ? now - t0 : offset) / 1000;
    ctx.clearRect(0, 0, W, H);
    lane(52, 'Original, 30 fps', 30, t, '#a59d90');
    lane(184, 'MHForever, ' + fps + ' fps', fps, t, '#f2a541');
  }
  function loop(now) {
    if (playing && visible) draw(now);
    requestAnimationFrame(loop);
  }
  function syncPause() {
    pp.setAttribute('aria-pressed', String(!playing));
    var L = { en: ['Pause', 'Play'], es: ['Pausar', 'Reproducir'], ja: ['一時停止', '再生'] }[lang] || ['Pause', 'Play'];
    pp.textContent = playing ? L[0] : L[1];
  }
  pp.addEventListener('click', function () {
    if (playing) { offset = performance.now() - t0; playing = false; }
    else { t0 = performance.now() - offset; playing = true; }
    syncPause();
    if (!playing) draw(performance.now());
  });
  Array.prototype.forEach.call(seg.querySelectorAll('button'), function (b) {
    b.addEventListener('click', function () {
      fps = Number(b.getAttribute('data-fps'));
      read.textContent = String(fps);
      Array.prototype.forEach.call(seg.querySelectorAll('button'), function (o) { o.setAttribute('aria-checked', String(o === b)); });
      if (!playing) draw(performance.now());
    });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.1 }).observe(cv);
  }
  sprite.onload = function () { if (!playing) draw(performance.now()); };
  apply(initial);
  if (!playing) draw(performance.now());
  requestAnimationFrame(loop);
})();
