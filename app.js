/* MHForever site: language switch, launcher walkthrough, frame-rate demo, release version.
   The page reads fine without this script. English text lives in the HTML; Spanish is below. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ language */

  var ES = {
    'nav.project': 'Proyecto', 'nav.games': 'Juegos', 'nav.how': 'Cómo funciona', 'nav.fps': 'Fotogramas', 'nav.status': 'Actividad',
    'nav.roadmap': 'Hoja de ruta', 'nav.faq': 'Preguntas', 'nav.star': 'Estrella en GitHub',
    'hero.h1': 'Los Monster Hunter clásicos, ejecutándose de forma nativa en PC.',
    'hero.sub': 'MHForever es una plataforma multijuego de ports nativos no oficiales creados mediante recompilación estática. Actualmente puedes jugar a Freedom Unite (EU, NA y JP) y Monster Hunter Freedom (EU, NA y JP), y 4 Ultimate (3DS, EU y NA) está en preview. Hay más títulos planeados.',
    'hero.cta1': 'Descargar para Windows', 'hero.cta2': 'Ver en GitHub',
    'hero.chip1': 'Dos juegos jugables', 'hero.chip2': 'MHFU: EU, NA, JP · MHF1: EU, NA, JP · 4U: EU, NA', 'hero.chip5': 'Multijugador en línea', 'hero.chip3': 'Última versión en GitHub',
    'hero.chip4': 'Código abierto, GPL-3.0',
    'hero.note': 'Necesitas tu propia copia del juego. No se incluye ni se descarga ningún archivo del juego.',
    'mock.home': 'Inicio', 'mock.welcome': 'Bienvenido', 'mock.h': 'Trae tu juego.',
    'mock.p': 'Añade tu propia copia y juégala de forma nativa en PC.', 'mock.add': 'Añadir mi copia',
    'mock.unzipped': 'Descomprimido', 'mock.s1': 'Descomprime donde quieras y abre MHForever.exe.',
    'mock.chosen': 'Elegida', 'mock.s3h': 'Comprobando tu copia', 'mock.c1': 'Imagen de disco comprobada',
    'mock.c2': 'Juego preparado en este PC', 'mock.c3': 'No se sube nada', 'mock.s4p': 'Edición europea, ULES01213',
    'mock.play': 'Jugar',
    'what.h': 'Un programa nativo, no un emulador',
    'what.p': 'El código del juego se traduce de antemano a código nativo de PC y los servicios del sistema de la consola se reimplementan. El resultado es un programa normal de Windows o Linux que ejecuta el juego directamente, con un launcher moderno alrededor.',
    'what.r1h': 'Nativo, no emulado',
    'what.r1p': 'No hay ningún emulador en medio. Por eso son prácticas las resoluciones altas y cualquier mando. El multijugador en línea está plenamente implementado y operativo en ambos juegos.',
    'what.r2h': 'Tu copia, tus archivos',
    'what.r2p': 'MHForever nunca incluye ni descarga recursos del juego. Todo se lee de la imagen de disco que tú aportas, y tus partidas guardadas se quedan en tu ordenador.',
    'what.r3h': 'Hecho para crecer',
    'what.r3p': 'Cada juego es un módulo sobre un runtime común. Actualmente MHForever admite Freedom Unite en sus ediciones EU, NA y JP, además de Monster Hunter Freedom en su edición EU. Hay más títulos planeados.',
    'how.h': 'De tu imagen de disco a jugar', 'how.p': 'Cuatro pasos, todos dentro del launcher. Sin herramientas de desarrollo.',
    'how.s1h': 'Descarga y descomprime', 'how.s1p': 'Baja de la página de Releases el archivo de tu sistema (zip para Windows, tar.gz para Linux) y descomprímelo donde quieras.',
    'how.s2h': 'Añade tu copia', 'how.s2p': 'Abre MHForever.exe y elige tu propio .iso de Freedom Unite (o de Portable 2nd G), o de Monster Hunter Freedom (MHF1, Monster Hunter Portable en Japón). Usa una imagen normal y sin comprimir de tu UMD. Para 4 Ultimate, elige una imagen .cci descifrada de tu cartucho.',
    'how.s3h': 'Deja que lo compruebe y lo prepare', 'how.s3p': 'El launcher verifica tu copia y prepara en tu PC lo que el juego necesita. También puede guardar una copia de la imagen en su propia carpeta.',
    'how.s4h': 'Pulsa Jugar', 'how.s4p': 'Los mandos funcionan sin configurar y hay teclas por defecto para teclado.',
    'fps.h': 'Más fluido que el original',
    'fps.p': 'La comparación muestra Freedom Unite. Su juego original va a 30 fotogramas por segundo; MHForever puede dibujar fotogramas intermedios, hasta 180 fps, para que el movimiento se vea más suave en una pantalla rápida. Monster Hunter Freedom también la tiene, hasta 180 fps.',
    'fps.badge': 'Experimental', 'fps.note': 'Se elige en los Ajustes del juego del launcher (Game settings) o en el menú del juego (Esc). Las escenas pesadas pueden no mantener las tasas más altas. En una pantalla de 60 Hz, todo lo que pase de 60 se ve igual que 60.',
    'fps.label': 'Fotogramas por segundo', 'fps.pause': 'Pausar', 'fps.play': 'Reproducir', 'fps.unit': 'fotogramas por segundo',
    'games.h': 'Juegos actuales', 'games.p': 'Los Monster Hunter clásicos y en qué punto está cada uno. El color significa que funciona hoy.', 'games.first': 'Lanzado en', 'games.reg': 'Regiones:', 'games.sup': 'Jugable en las ediciones EU, NA y JP, también con el parche FUComplete. El multijugador en línea está plenamente implementado y operativo.', 'games.s.full': 'Totalmente implementado', 'games.s.partial': 'Parcialmente implementado', 'games.s.planned': 'Planeado', 'games.s.none': 'No implementado', 'games.s.mhf1': 'Jugable (EU, NA, JP)', 'games.s.mh4u': 'En preview (EU, NA)', 'games.mh4usup': 'En preview: jugable en las ediciones EU (CTR-P-BFGP) y NA (CTR-P-BFGE), versión 1.0, desde una imagen descifrada del cartucho (.cci). Por ahora sin juego en línea.', 'games.mhf1sup': 'Jugable en las ediciones EU (ULES00318), NA (ULUS10084) y JP (ULJM05066), también con el parche Freedom DX v1.8.6. El multijugador en línea está plenamente implementado y operativo.', 'games.note': 'Monster Hunter y las portadas de sus juegos pertenecen a Capcom. Se muestran solo para identificar cada juego. MHForever no está afiliado a Capcom.',
    'st.h': 'Actividad del proyecto',
    'st.p': 'Freedom Unite es totalmente jugable en sus tres ediciones y Monster Hunter Freedom también se puede jugar en su edición europea. El multijugador en línea está plenamente implementado y operativo. Si algo se ve o se comporta distinto que en el original, repórtalo.',
    'st.issue': 'Reportar un problema',
    'live.k': 'Última versión', 'live.dl': 'Descargar', 'live.notes': 'Notas de la versión', 'live.changes': 'Novedades de la última versión', 'live.full': 'Notas completas', 'live.loading': 'Cargando notas de la versión…', 'live.empty': 'No hay notas de la versión disponibles.', 'live.stars': 'Estrellas', 'live.commit': 'Última actualización', 'live.issues': 'Issues abiertas', 'live.ci': 'Compilación', 'ci.pass': 'Correcta', 'ci.fail': 'Fallando', 'ci.run': 'En curso', 'live.src': 'Datos leídos en directo desde GitHub.',
    'st.k1': 'Juegos', 'st.v1': 'Monster Hunter Freedom Unite (PSP): ediciones europea (ULES01213), norteamericana (ULUS10391) y japonesa (Monster Hunter Portable 2nd G, ULJM05500). Monster Hunter Freedom (MHF1): edición europea (ULES00318), también compatible con el parche Freedom DX v1.8.6. Cada copia guarda sus propios ajustes.',
    'st.k2': 'Fotogramas', 'st.v2': 'Freedom Unite funciona a 30 fps nativos o de 60 a 180 fps con interpolación. MHF1 funciona actualmente a 30 fps; su interpolación está incluida en la próxima release. Puedes cambiar el ajuste mientras juegas.',
    'st.k3': 'Juego en línea', 'st.v3': 'El multijugador en línea está plenamente implementado y operativo. Usa los mismos servidores ad hoc que PPSSPP, por lo que los jugadores de MHForever pueden cazar con otros usuarios de MHForever y de PPSSPP. Incluye códigos de amigo, presencia, invitaciones y salas privadas desde el launcher o el menú del juego.',
    'st.k4': 'Plataformas', 'st.v4': 'Windows y Linux de 64 bits. Varios jugadores reportan que funciona en Steam Deck (SteamOS); los mantenedores no tienen una Deck para probarlo.',
    'st.k5': 'Mandos', 'st.v5': 'Los mandos funcionan sin configurar. Probado con un DualSense de PS5. Otros mandos que reconozca SDL deberían funcionar.',
    'st.k6': 'Resolución', 'st.v6': 'Hasta 10 veces los 480×272 originales, con un filtro de texturas más suave opcional. Se puede cambiar mientras juegas.',
    'st.k7': 'Otros juegos', 'st.v7': 'MHForever admite actualmente Freedom Unite y Monster Hunter Freedom. Hay más títulos de Monster Hunter planeados.',
    'st.k8': 'Menú del juego', 'st.v8': 'Pulsa Escape (o el botón guía del mando) para abrirlo encima del juego, que sigue en marcha: cambia el volumen, la resolución, los fotogramas y la pantalla completa sin reiniciar. Funciona con teclado, mando o ratón.',
    'st.k9': 'Partidas', 'st.v9': 'El mismo formato que la PSP y PPSSPP: importa tus partidas de una PSP o de PPSSPP y copia las de MHForever a PPSSPP. Solo de tu propia versión del juego.',
    'vm.h1': 'Misión', 'vm.m': 'Hacer que Monster Hunter se pueda jugar en PCs modernos, de forma nativa, a partir de los discos que la gente ya tiene.',
    'vm.h2': 'Visión', 'vm.v': 'Un hogar para toda la saga: cada juego, cada región y cada plataforma de la que vino.',
    'vm.p': 'Hoy es Freedom Unite, completo en sus tres regiones y en línea. El plan es que sean todos.',
    'rm.h': 'Hoja de ruta', 'rm.p': 'Lo que está hecho, lo que se está trabajando y lo que viene después. La lista completa con detalles está en GitHub.',
    'rm.link': 'Leer la hoja de ruta completa',
    'rm.a': 'Runtime de PSP y recompilador', 'rm.b': 'Freedom Unite llega al menú principal', 'rm.c': 'Launcher y versión para Windows',
    'rm.d': 'Un jugador totalmente jugable', 'rm.e': 'Más fluidez, 60 fps y más', 'rm.f': 'Juego en línea en servidores de la comunidad',
    'rm.i': 'Menú en el juego y partidas en formato PSP', 'hero.cta1l': 'Descargar para Linux', 'live.altl': 'Descarga para Linux', 'live.altw': 'Descarga para Windows', 'rm.j': 'Versiones para Windows y Linux', 'rm.g': 'Edición norteamericana', 'rm.k': 'Amigos, salas privadas e invitaciones', 'rm.l': 'Edición japonesa (Portable 2nd G)', 'rm.h2': 'Más juegos de la saga, en PSP y más allá',
    'rm.done': 'Hecho', 'rm.now': 'En curso', 'rm.test': 'En pruebas', 'rm.plan': 'Planeado',
    'faq.h': 'Preguntas', 'faq.p': 'Respuestas cortas a lo que más se pregunta.',
    'faq.q1': '¿Necesito tener el juego?', 'faq.a1': 'Sí. MHForever requiere tu propia copia legítima de Freedom Unite (o Portable 2nd G), de Monster Hunter Freedom (o Portable) o de 4 Ultimate. No se incluye ni se descarga ningún recurso del juego.',
    'faq.q2': '¿Qué versión funciona?', 'faq.a2': 'Freedom Unite para PSP en sus ediciones europea (ULES01213), norteamericana (ULUS10391) y japonesa (Monster Hunter Portable 2nd G, ULJM05500). La edición japonesa también funciona con el parche FUComplete. También funciona Monster Hunter Freedom (MHF1) en sus ediciones europea (ULES00318), norteamericana (ULUS10084) y japonesa (Monster Hunter Portable, ULJM05066), incluido el parche Freedom DX v1.8.6. 4 Ultimate (3DS) está en preview en sus ediciones europea (CTR-P-BFGP) y norteamericana (CTR-P-BFGE), versión 1.0 sin la actualización 1.1, desde una imagen descifrada del cartucho. Puedes añadir varias copias y elegir cuál jugar en la Biblioteca.',
    'faq.q3': '¿Es un emulador?', 'faq.a3': 'No. El programa del juego se recompila a código nativo de PC y los servicios del sistema de la consola se reimplementan. Obtienes un programa normal de Windows o Linux.',
    'faq.q4': '¿Es legal?', 'faq.a4': 'MHForever no contiene código ni recursos de Capcom ni de Sony y te pide usar tu propia copia. No está afiliado a Capcom ni a Sony. Esto no es asesoramiento legal y las leyes cambian según el país.',
    'faq.q5': '¿Puedo jugar en línea con amigos?', 'faq.a5': 'El multijugador en línea está plenamente implementado y operativo en Freedom Unite y en Freedom. En el launcher, abre Settings → Online y elige un servidor: puedes encontrarte con otros jugadores en la Sala de Reunión y salir de misión, también con usuarios de PPSSPP. Puedes añadir amigos por código, ver quién está conectado, enviar invitaciones, unirte con un clic y usar salas privadas con código. Los demás jugadores nunca ven tu dirección.',
    'faq.q6': '¿Funciona en Linux o en Steam Deck?', 'faq.a6': 'Linux sí: desde la 0.4.1 hay una descarga para Linux junto a la de Windows (necesita GTK 3, que casi cualquier escritorio tiene, y se compila en Ubuntu 24.04, así que distribuciones muy antiguas pueden no ejecutarla). El archivo incluye WebKitGTK, así que el launcher también se abre en Steam Deck (SteamOS) sin instalar nada. Se prueba en el propio sistema de SteamOS en el CI y varios jugadores reportan que funciona, pero los mantenedores no tienen una Deck para probarlo. Los reportes son bienvenidos.',
    'faq.q7': '¿Cómo reporto un fallo?', 'faq.a7': 'Abre una issue en GitHub con tu versión y lo que pasó, o pregunta en el Discord. Los reportes son bienvenidos.',
    'faq.q8': '¿Perderé mis partidas al actualizar?', 'faq.a8': 'No. Las partidas se guardan en Documents\\MHForever\\saves (en Linux, ~/.local/share/MHForever/saves) y tus ajustes en %APPDATA%\\MHForever, fuera de la carpeta del programa, así que actualizar nunca los toca. Desde la 0.7 el launcher se actualiza solo con un clic.',
    'faq.q9': '¿Puedo usar partidas de una PSP real o de PPSSPP?', 'faq.a9': 'Sí, de tu propia versión del juego (una partida europea funciona con la edición europea y una norteamericana con la norteamericana). En los Ajustes del juego del launcher (Game settings), en Saves, elige la carpeta que las contiene. Tu partida actual se guarda en una copia de seguridad. Las partidas de MHForever también se cargan en PPSSPP. En una PSP real no está garantizado.',
    'faq.q10': '¿Qué tasas de fotogramas hay?', 'faq.a10': 'Freedom Unite funciona a 30 fps nativos y permite interpolación de 60 a 180 fps. MHF1 funciona actualmente a 30 fps; la interpolación está incluida en la próxima release. Las escenas pesadas pueden no mantener las tasas más altas.',
    'faq.q11': '¿Puedo cambiar los gráficos o el sonido mientras juego?', 'faq.a11': 'Sí. Pulsa Escape en el juego y se abre un menú encima (el juego sigue en marcha) donde cambias el volumen, la resolución (hasta 10×), los fotogramas (de 30 a 180) y la pantalla completa sin reiniciar.',
    'end.discord': 'Únete al Discord',
    'faq.q12': '¿Hay una comunidad?', 'faq.a12': 'Sí, un servidor de Discord para pedir ayuda, reportar fallos, hacer sugerencias y seguir las novedades. Trae tu propia copia del juego: allí no se habla de piratería.',
    'end.h': '¿Listo para cazar?', 'end.p': 'Descarga el launcher, añade tu propia copia y pulsa Jugar.',
    'foot.legal': 'MHForever es un proyecto de fans no oficial. No está afiliado, respaldado ni patrocinado por Capcom ni por Sony. Monster Hunter es una marca de su propietario y se usa aquí solo para describir con qué juegos funciona el proyecto.',
    'hero.chip6': 'Packs de texturas HD',
    'st.k10': 'Texturas HD',
    'st.v10': 'Los packs de texturas hechos para PPSSPP, como KHD, sustituyen las texturas del juego por otras más nítidas (desde la 0.8.2). Se elige uno por copia del juego en los Ajustes del juego (Game settings) y se activa o desactiva mientras juegas. Funciona con las ediciones europea, norteamericana y japonesa. No se incluye ningún pack: descargas el que te guste.',
    'st.k11': 'Actualizaciones',
    'st.v11': 'El launcher se actualiza solo (desde la 0.7): cuando sale una versión nueva, un clic en "Update now" la descarga, la comprueba y reinicia. Tus partidas y ajustes nunca se tocan.',
    'rm.m': 'Edición japonesa y launcher que se actualiza solo',
    'rm.n': 'Interpolación más fluida y packs de texturas HD',
    'rm.o': 'Freedom Unite y Freedom jugables', 'rm.r': '4 Ultimate (3DS), en preview',
    'faq.q13': '¿Puedo usar packs de texturas HD?',
    'faq.a13': 'Sí, desde la 0.8.2. Funcionan los packs hechos para PPSSPP (una carpeta con un textures.ini e imágenes PNG o KTX2), como KHD. Descarga uno, descomprímelo y elige su carpeta en los Ajustes del juego del launcher (Game settings → Texture pack): el launcher te muestra lo que tiene para tu edición y después lo copia o lo usa donde está. No se incluye ningún pack.',
    'st.k12': 'Mejoras',
    'st.v12': 'Todo opcional: pantalla panorámica, texto en HD, sombras proyectadas, packs de texturas HD, cámara con stick analógico y ratón, HUD más pequeño, y la traducción FUComplete como copia propia.',
    'rm.q': 'Pantalla panorámica, texto en HD y sombras proyectadas'
  };

  var JA = {
    'nav.project': 'プロジェクト', 'nav.games': '対応ゲーム', 'nav.how': '使い方', 'nav.fps': 'フレームレート', 'nav.status': '活動',
    'nav.roadmap': 'ロードマップ', 'nav.faq': 'よくある質問', 'nav.star': 'GitHubでスター',
    'hero.h1': '往年のモンスターハンターを、PCネイティブで。',
    'hero.sub': 'MHForeverは、静的再コンパイルによる非公式ネイティブPC移植のマルチゲームプラットフォームです。現在、Freedom Unite（欧州・北米・日本版）とMonster Hunter Freedom（欧州・北米・日本版）がプレイ可能で、4 Ultimate（3DS、欧州・北米版）はプレビュー版です。ほかの作品も予定しています。',
    'hero.cta1': 'Windows版をダウンロード', 'hero.cta2': 'GitHubで見る',
    'hero.chip1': '2作品がプレイ可能', 'hero.chip2': 'MHFU: EU・NA・JP ／ MHF1: EU・NA・JP ／ 4U: EU・NA', 'hero.chip5': 'オンラインプレイ（実験的）', 'hero.chip3': 'GitHubの最新リリース',
    'hero.chip4': 'オープンソース GPL-3.0',
    'hero.note': 'ご自身で入手したゲームのコピーが必要です。ゲームのファイルは同梱されず、ダウンロードもされません。',
    'mock.home': 'ホーム', 'mock.welcome': 'ようこそ', 'mock.h': 'ゲームを持ち込もう。',
    'mock.p': 'お手持ちのコピーを追加して、PCでネイティブに遊べます。', 'mock.add': 'コピーを追加',
    'mock.unzipped': '展開済み', 'mock.s1': '好きな場所に展開して、MHForever.exe を開きます。',
    'mock.chosen': '選択済み', 'mock.s3h': 'コピーを確認中', 'mock.c1': 'ディスクイメージを確認しました',
    'mock.c2': 'このPCでゲームを準備しました', 'mock.c3': '何もアップロードされません', 'mock.s4p': '欧州版 ULES01213',
    'mock.play': 'プレイ',
    'what.h': 'エミュレーターではなく、ネイティブなプログラム',
    'what.p': 'ゲームのコードは事前にPC向けのネイティブコードへ変換され、本体のシステム機能は再実装されています。その結果、ゲームを直接動かす通常のWindows・Linuxプログラムになり、周りには最新のランチャーが付きます。',
    'what.r1h': 'エミュレーターではなくネイティブ',
    'what.r1p': 'エミュレーターを介しません。だから高解像度や好きなコントローラーを利用できます。オンラインマルチプレイは両方のゲームで完全に実装され、現在も稼働しています。',
    'what.r2h': 'あなたのコピー、あなたのファイル',
    'what.r2p': 'MHForeverはゲームのデータを同梱もダウンロードもしません。すべてあなたが用意したディスクイメージから読み込まれ、セーブデータもあなたのPCに残ります。',
    'what.r3h': '拡張を前提に',
    'what.r3p': '各ゲームは共通ランタイム上のモジュールとして実装されています。現在はFreedom Unite（欧州・北米・日本版）とMonster Hunter Freedom（欧州版）に対応しています。ほかのタイトルも予定しています。',
    'how.h': 'ディスクイメージからプレイまで', 'how.p': '手順は4つ。すべてランチャーの中で完結し、開発ツールは不要です。',
    'how.s1h': 'ダウンロードして展開', 'how.s1p': 'Releasesページからお使いの環境のファイル（Windowsはzip、Linuxはtar.gz）を入手し、好きな場所に展開します。',
    'how.s2h': 'コピーを追加', 'how.s2p': 'MHForever.exe を開き、お手持ちのFreedom Unite（またはポータブル 2nd G）、もしくはMonster Hunter Freedom（MHF1、日本ではモンスターハンターポータブル）の .iso を選びます。UMDから圧縮せずに吸い出した通常のイメージを使用してください。4 Ultimateの場合は、お手持ちのカートリッジから吸い出した復号済みの .cci を選びます。',
    'how.s3h': '確認と準備を任せる', 'how.s3p': 'ランチャーがコピーを検証し、ゲームに必要なものをお使いのPC上で準備します。イメージのコピーを専用フォルダに保存することもできます。',
    'how.s4h': 'プレイを押す', 'how.s4p': 'ゲームパッドは設定なしで使え、キーボードの初期設定も用意されています。',
    'fps.h': 'オリジナルよりなめらかに',
    'fps.p': '下の比較はFreedom Uniteのものです。オリジナルは毎秒30フレームで動きますが、MHForeverは間のフレームを追加で描いて最大180fpsにできます。Monster Hunter Freedomも最大180fpsに対応しています。',
    'fps.badge': '試験的機能', 'fps.note': 'ランチャーのゲーム設定（Game settings）、またはゲーム内メニュー（Esc）で選べます。負荷の高い場面では最高レートを維持できないことがあります。60Hzの画面では、60を超えても60と同じ見え方になります。',
    'fps.label': '毎秒のフレーム数', 'fps.pause': '一時停止', 'fps.play': '再生', 'fps.unit': 'フレーム／秒',
    'games.h': '対応ゲーム', 'games.p': 'クラシックなモンスターハンターシリーズと、それぞれの対応状況です。色がついているものは現在プレイできます。', 'games.first': '初出', 'games.reg': '発売地域:', 'games.sup': '欧州・北米・日本版でプレイ可能（FUCompleteパッチにも対応）。オンラインマルチプレイは完全に実装され、現在も稼働しています。', 'games.s.full': '完全対応', 'games.s.partial': '一部対応', 'games.s.planned': '対応予定', 'games.s.none': '未対応', 'games.s.mhf1': 'プレイ可能（欧州・北米・日本版）', 'games.s.mh4u': 'プレビュー（欧州・北米版）', 'games.mh4usup': 'プレビュー版：欧州版（CTR-P-BFGP）と北米版（CTR-P-BFGE）のバージョン1.0を、復号済みのカートリッジイメージ（.cci）からプレイ可能。現在はオフラインのみ。', 'games.mhf1sup': '欧州版（ULES00318）、北米版（ULUS10084）、日本版（ULJM05066）でプレイ可能。Freedom DX v1.8.6パッチにも対応。オンラインマルチプレイは完全に実装され、現在も稼働しています。', 'games.note': 'モンスターハンターおよび各ゲームのカバーアートはカプコンに帰属します。ゲームを識別する目的でのみ表示しています。MHForeverはカプコンとは無関係です。',
    'st.h': 'プロジェクトの活動',
    'st.p': 'Freedom Uniteは欧州・北米・日本の3つの版でプレイでき、Monster Hunter Freedomも欧州版でプレイ可能です。オンラインマルチプレイは完全に実装され、現在も稼働しています。オリジナルと見た目や動きが異なる場合は報告してください。',
    'st.issue': '問題を報告する',
    'live.k': '最新リリース', 'live.dl': 'ダウンロード', 'live.notes': 'リリースノート', 'live.changes': '最新リリースの変更点', 'live.full': 'すべてのリリースノート', 'live.loading': 'リリースノートを読み込み中…', 'live.empty': 'リリースノートはありません。', 'live.stars': 'スター', 'live.commit': '最終更新', 'live.issues': '未解決のIssue', 'live.ci': 'ビルド', 'ci.pass': '成功', 'ci.fail': '失敗', 'ci.run': '実行中', 'live.src': 'GitHubからリアルタイムで取得しています。',
    'st.k1': '対応タイトル', 'st.v1': 'Monster Hunter Freedom Unite（PSP）：欧州版（ULES01213）、北米版（ULUS10391）、日本版（Monster Hunter Portable 2nd G、ULJM05500）。Monster Hunter Freedom（MHF1）：欧州版（ULES00318）、Freedom DX v1.8.6パッチにも対応。ゲームのコピーごとに設定を保存します。',
    'st.k2': 'フレームレート', 'st.v2': 'Freedom Uniteは標準の30fps、またはフレーム補間による60〜180fpsに対応。MHF1は現在30fpsで動作し、フレーム補間は次回リリースに含まれます。プレイ中に設定を変更できます。',
    'st.k3': 'オンラインプレイ', 'st.v3': 'PPSSPPと同じアドホックサーバーで、ほかのMHForeverプレイヤーやPPSSPPのプレイヤーと一緒に狩りに行けます（0.6から）。0.8からは、コードで追加するフレンド、誰がどこでオンラインかの表示、招待とワンクリック参加、コード付きのプライベートルームに、ランチャーとゲーム内メニューの両方から対応しています。',
    'st.k4': 'プラットフォーム', 'st.v4': 'WindowsとLinux（64ビット）。Steam Deck（SteamOS）で動いたという報告がプレイヤーから届いていますが、開発者はDeckを持っていないため公式な検証はしていません。',
    'st.k5': 'コントローラー', 'st.v5': 'ゲームパッドは設定なしで使えます。PS5 DualSenseで動作確認済み。SDLが認識するほかのパッドも動くはずです。',
    'st.k6': '解像度', 'st.v6': 'オリジナルの480×272の最大10倍。より滑らかなテクスチャフィルターも選べます。プレイ中に変更できます。',
    'st.k7': 'ほかのゲーム', 'st.v7': '現在、Freedom UniteとMonster Hunter Freedomに対応しています。ほかのMonster Hunterタイトルも予定しています。',
    'st.k8': 'ゲーム内メニュー', 'st.v8': 'Esc（またはコントローラーのガイドボタン）でゲームを止めずにメニューを開き、音量・解像度・フレームレート・フルスクリーンを再起動なしで変更できます。キーボード、コントローラー、マウスに対応しています。',
    'st.k9': 'セーブデータ', 'st.v9': 'PSPやPPSSPPと同じ形式です。PSPやPPSSPPのセーブデータを取り込めるほか、MHForeverのセーブデータをPPSSPPにコピーして使えます。対象はお手持ちと同じバージョンのゲームのみです。',
    'vm.h1': 'ミッション', 'vm.m': 'すでに手元にあるディスクから、モンスターハンターを現代のPCでネイティブに遊べるようにすること。',
    'vm.h2': 'ビジョン', 'vm.v': 'シリーズ全体の拠り所となること。すべてのゲーム、すべての地域、そして元のすべてのプラットフォームを。',
    'vm.p': '今はFreedom Uniteが3つの地域とオンラインで完成しています。目指すのは、すべてです。',
    'rm.h': 'ロードマップ', 'rm.p': '完了したこと、取り組み中のこと、これからのこと。詳細な一覧はGitHubにあります。',
    'rm.link': '完全なロードマップを読む',
    'rm.a': 'PSPランタイムとリコンパイラー', 'rm.b': 'Freedom Uniteがメインメニューまで到達', 'rm.c': 'ランチャーとWindows版リリース',
    'rm.d': 'シングルプレイを遊べる状態に', 'rm.e': 'よりなめらかなフレームレート（60fps以上）', 'rm.f': 'コミュニティサーバーでのオンラインプレイ',
    'rm.i': 'ゲーム内メニューとPSP形式のセーブデータ', 'hero.cta1l': 'Linux版をダウンロード', 'live.altl': 'Linux版', 'live.altw': 'Windows版', 'rm.j': 'Windows版とLinux版のリリース', 'rm.g': '北米版', 'rm.k': 'フレンド、プライベートルーム、招待', 'rm.l': '日本版（ポータブル 2nd G）', 'rm.h2': 'シリーズのほかのゲーム（PSPとその先へ）',
    'rm.done': '完了', 'rm.now': '取り組み中', 'rm.test': 'テスト中', 'rm.plan': '予定',
    'faq.h': 'よくある質問', 'faq.p': 'よく聞かれることへの短い答えです。',
    'faq.q1': 'ゲームを持っている必要がありますか？', 'faq.a1': 'はい。Freedom Unite（またはポータブル 2nd G）、Monster Hunter Freedom（またはポータブル）、または4 Ultimateの正規コピーが必要です。ゲームデータは同梱もダウンロードもされません。',
    'faq.q2': 'どのバージョンで動きますか？', 'faq.a2': 'Freedom Uniteは欧州版（ULES01213）、北米版（ULUS10391）、日本版（Monster Hunter Portable 2nd G、ULJM05500）に対応しています。日本版はFUCompleteパッチを当てても動作します。さらにMonster Hunter Freedom（MHF1）の欧州版（ULES00318）、北米版（ULUS10084）、日本版（モンスターハンターポータブル、ULJM05066）とFreedom DX v1.8.6パッチにも対応しています。4 Ultimate（3DS）は欧州版（CTR-P-BFGP）と北米版（CTR-P-BFGE）のバージョン1.0（1.1アップデートなし）に、復号済みのカートリッジイメージからプレビュー版として対応しています。複数のコピーを追加し、ライブラリから選択できます。',
    'faq.q3': 'エミュレーターですか？', 'faq.a3': 'いいえ。ゲームのプログラムをPC向けのネイティブコードに再コンパイルし、本体のシステム機能を再実装しています。通常のWindows・Linuxプログラムとして動きます。',
    'faq.q4': '合法ですか？', 'faq.a4': 'MHForeverにはCapcomやSonyのコードやデータは含まれず、ご自身のコピーを使う前提です。CapcomおよびSonyとは無関係です。これは法的助言ではなく、法律は国によって異なります。',
    'faq.q5': 'フレンドとオンラインで遊べますか？', 'faq.a5': 'Freedom UniteとFreedomのオンラインマルチプレイは完全に実装され、現在も稼働しています。ランチャーで Settings → Online を開いてサーバーを選ぶと、ゲーム内の集会所でほかのプレイヤーやPPSSPPのプレイヤーとクエストに行けます。フレンドコード、招待、ワンクリック参加、コード付きプライベートルームも利用できます。ほかのプレイヤーにあなたのアドレスが見えることはありません。',
    'faq.q6': 'LinuxやSteam Deckで動きますか？', 'faq.a6': 'Linux、はい。0.4.1からWindows版と並んでLinux版を配布しています（ほとんどのデスクトップにあるGTK 3が必要で、Ubuntu 24.04でビルドしているため、非常に古いディストリビューションでは動かない場合があります）。アーカイブにWebKitGTKが含まれているため、Steam Deck（SteamOS）でも何もインストールせずにランチャーが開きます。CIでSteamOS自体のシステム上でテストしており、動いたという報告もプレイヤーから届いていますが、開発者はDeckを持っていません。報告を歓迎します。',
    'faq.q7': '不具合はどう報告すればいいですか？', 'faq.a7': 'バージョンと状況を添えて、GitHubでissueを開くか、Discordで質問してください。報告をお待ちしています。',
    'faq.q8': 'アップデートするとセーブデータは消えますか？', 'faq.a8': 'いいえ。セーブデータは Documents\\MHForever\\saves（Linuxでは ~/.local/share/MHForever/saves）に、設定は %APPDATA%\\MHForever に保存され、プログラムのフォルダの外にあるため、アップデートしても影響を受けません。0.7からランチャーはワンクリックで自動アップデートします。',
    'faq.q9': '実機PSPやPPSSPPのセーブデータは使えますか？', 'faq.a9': 'はい、お手持ちと同じバージョンのゲームのものなら使えます（欧州版のセーブは欧州版、北米版のセーブは北米版で）。ランチャーのゲーム設定（Game settings）の Saves で、セーブデータのあるフォルダーを選んでください。いまのセーブデータはバックアップフォルダーに残ります。MHForeverのセーブデータはPPSSPPでも読み込めます。実機PSPで読み込めるかどうかは保証できません。',
    'faq.q10': '選べるフレームレートは？', 'faq.a10': 'Freedom Uniteは標準30fpsで、フレーム補間により60〜180fpsを選べます。MHF1は現在30fpsで動作し、フレーム補間は次回リリースに含まれます。負荷の高い場面では最高レートを維持できないことがあります。',
    'faq.q11': 'プレイ中に画質や音量を変えられますか？', 'faq.a11': 'はい。ゲーム中にEscを押すと、ゲームを止めずにメニューが開き、音量、解像度（最大10倍）、フレームレート（30〜180）、フルスクリーンを再起動なしで変更できます。',
    'end.discord': 'Discordに参加',
    'faq.q12': 'コミュニティはありますか？', 'faq.a12': 'はい、ヘルプ、不具合の報告、提案、リリース情報のためのDiscordサーバーがあります。ゲームはご自身のコピーをご用意ください。海賊版の話題は禁止です。',
    'end.h': '狩りの準備はできましたか？', 'end.p': 'ランチャーをダウンロードし、お手持ちのコピーを追加して、プレイを押すだけです。',
    'foot.legal': 'MHForeverは非公式のファンプロジェクトです。CapcomおよびSonyとは提携・承認・後援の関係にありません。Monster Hunterは各権利者の商標であり、このプロジェクトが対応するゲームを説明する目的でのみ使用しています。',
    'hero.chip6': 'HDテクスチャパック',
    'st.k10': 'HDテクスチャ',
    'st.v10': 'PPSSPP向けに作られたテクスチャパック（KHDなど）で、ゲームのテクスチャをより鮮明なものに置き換えられます（0.8.2から）。ゲームのコピーごとにゲーム設定（Game settings）で選び、プレイ中にオン・オフを切り替えられます。欧州版・北米版・日本版で使えます。パックは同梱されないので、お好みのものをダウンロードしてください。',
    'st.k11': 'アップデート',
    'st.v11': 'ランチャーは自動でアップデートします（0.7から）。新しいバージョンが出たら「Update now」を押すだけで、ダウンロード・確認・再起動まで行います。セーブデータと設定には一切触れません。',
    'rm.m': '日本版と自動アップデートするランチャー',
    'rm.n': 'より滑らかなフレーム補間とHDテクスチャパック',
    'rm.o': 'Freedom UniteとFreedomに対応', 'rm.r': '4 Ultimate（3DS）プレビュー版',
    'faq.q13': 'HDテクスチャパックは使えますか？',
    'faq.a13': 'はい、0.8.2から使えます。PPSSPP向けに作られたパック（textures.iniとPNGまたはKTX2画像の入ったフォルダー）、たとえばKHDに対応しています。ダウンロードして展開し、ランチャーのゲーム設定（Game settings → Texture pack）でフォルダーを選んでください。お使いの版向けの内容が表示され、コピーするかその場所のまま使うかを選べます。パックは同梱されていません。',
    'st.k12': '拡張機能',
    'st.v12': 'すべて任意：ワイド画面、HDテキスト、投影シャドウ、HDテクスチャパック、アナログ・マウスカメラ、小さいHUD、FUComplete翻訳版を独立したコピーとして。',
    'rm.q': 'ワイド画面、HDテキスト、投影シャドウ'
  };

  var DICT = { es: ES, ja: JA };
  var isLinux = /Linux|X11/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent);
  /* Both downloads sit side by side; on Linux the Linux one is the highlighted button. */
  if (isLinux) {
    Array.prototype.forEach.call(document.querySelectorAll('.dl-win, .dl-lin'), function (a) {
      var primary = a.classList.contains('dl-lin');
      a.classList.toggle('primary', primary);
      a.classList.toggle('ghost', !primary);
    });
  }
  var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var EN = {};
  nodes.forEach(function (n) { EN[n.getAttribute('data-i18n')] = n.textContent; });
  EN['live.altw'] = 'Windows download';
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
    var sections = [], current = null;
    lines.forEach(function (line) {
      var heading = line.match(/^\s{0,3}#{1,3}\s+(.+?)\s*#*\s*$/);
      if (heading) {
        if (/^(new|added|features?|fixed|fixes|improved|improvements|changed|changes|highlights)$/i.test(heading[1].replace(/[*_]/g, '').trim())) {
          current = { title: heading[1].replace(/[*_]/g, '').trim(), items: [] };
          sections.push(current);
        } else current = null;
      } else if (current) {
        var item = line.match(/^\s*[-*+]\s+(.+)$/);
        if (item && current.items.length < 4) current.items.push(item[1].replace(/\*\*/g, '').replace(/\*/g, '').trim());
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
        li.textContent = item;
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
      var win = assets.filter(function (a) { return /\.zip$/i.test(a.name); })[0];
      var lin = assets.filter(function (a) { return /\.tar\.gz$/i.test(a.name); })[0];
      var asset = (isLinux && lin) || win || lin;
      var alt = asset === lin ? win : lin;
      if (asset) {
        Array.prototype.forEach.call(document.querySelectorAll('.dl-latest'), function (a) { a.href = asset.browser_download_url; });
        $('liveSize').textContent = fmtSize(asset.size);
      }
      if (win) Array.prototype.forEach.call(document.querySelectorAll('.dl-win'), function (a) { a.href = win.browser_download_url; });
      if (lin) Array.prototype.forEach.call(document.querySelectorAll('.dl-lin'), function (a) { a.href = lin.browser_download_url; });
      var altEl = $('liveAlt');
      if (altEl) {
        altEl.style.display = alt ? '' : 'none';
        if (alt) {
          altEl.href = alt.browser_download_url;
          var k = alt === lin ? 'live.altl' : 'live.altw';
          altEl.setAttribute('data-i18n', k);
          altEl.textContent = (DICT[lang] && DICT[lang][k]) || (alt === lin ? 'Linux download' : 'Windows download');
        }
      }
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
