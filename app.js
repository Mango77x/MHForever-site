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
    'hero.h1': 'Los Monster Hunter clásicos, ejecutándose de forma nativa en PC y Android.',
    'hero.sub': 'Las consolas se quedan atrás. Las grandes cacerías, no. MHForever las trae al hardware actual, listas para la próxima generación de cazadores.',
    'hero.cta1': 'Descargar para Windows', 'hero.cta2': 'Ver en GitHub', 'hero.kofi': 'Apoyar MHForever',
    'hero.chip1': 'Seis juegos jugables', 'hero.chip2': 'Windows · Linux · Android', 'hero.chip5': 'Multijugador en línea', 'hero.chip3': 'Última versión en GitHub',
    'hero.note': 'Necesitas tu propia copia del juego. No se incluye ni se descarga ningún archivo del juego.',
    'mock.home': 'Inicio', 'mock.welcome': 'Bienvenido', 'mock.h': 'Trae tu juego.',
    'mock.p': 'Añade tu propia copia y juégala de forma nativa en PC.', 'mock.add': 'Añadir mi copia',
    'mock.unzipped': 'Descomprimido', 'mock.s1': 'Descomprime donde quieras y abre MHForever.exe.',
    'mock.chosen': 'Elegida', 'mock.s3h': 'Comprobando tu copia', 'mock.c1': 'Imagen de disco comprobada',
    'mock.c2': 'Juego preparado en este PC', 'mock.c3': 'No se sube nada', 'mock.s4p': 'Edición europea, ULES01213',
    'mock.play': 'Jugar',
    'what.h': 'Un programa nativo, no un emulador',
    'what.p': 'El código del juego se traduce de antemano a código nativo y los servicios del sistema de la consola se reimplementan. El resultado es un programa normal de Windows, Linux o Android que ejecuta el juego directamente, con un launcher moderno alrededor.',
    'what.r1h': 'Nativo, no emulado',
    'what.r1p': 'No hay ningún emulador en medio. Por eso son prácticas las resoluciones altas y cualquier mando. El multijugador en línea funciona en todos los juegos de PSP: Freedom Unite, Freedom, Freedom 2 y Portable 3rd.',
    'what.r2h': 'Tu copia, tus archivos',
    'what.r2p': 'MHForever nunca incluye ni descarga recursos del juego. Todo se lee de la imagen de disco que tú aportas, y tus partidas guardadas se quedan en tu dispositivo.',
    'how.h': 'De tu imagen de disco a jugar', 'how.p': 'Cuatro pasos, todos dentro del launcher. Sin herramientas de desarrollo.',
    'how.s1h': 'Descarga y descomprime', 'how.s1p': 'Baja de la página de Releases el archivo de tu sistema (zip para Windows, tar.gz para Linux) y descomprímelo donde quieras. En Android, abre el .apk y permite que tu navegador instale apps.',
    'how.s2h': 'Añade tu copia', 'how.s2p': 'Abre MHForever y elige tu propio .iso de Freedom Unite (o de Portable 2nd G), de Monster Hunter Freedom (MHF1, Monster Hunter Portable en Japón), de Monster Hunter Freedom 2 o de Monster Hunter Portable 3rd (japonés, tal cual o con el parche de fans en inglés). Usa una imagen normal y sin comprimir de tu UMD. Para Dos (PlayStation 2), elige el .iso de tu disco: japonés, tal cual o con el parche de fans en inglés. Para 3 Ultimate, 4 Ultimate o 4G, elige una imagen .cci descifrada de tu cartucho.',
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
    'hero.cta1l': 'Descargar para Linux', 'hero.cta1a': 'Descargar para Android', 'live.alta': 'Descarga para Android', 'live.altl': 'Descarga para Linux', 'live.altw': 'Descarga para Windows', 'rm.j': 'Versiones para Windows, Linux y Android', 'rm.h2': 'Más juegos de la saga, en PSP y más allá',
    'rm.done': 'Hecho', 'rm.now': 'En curso', 'rm.plan': 'Planeado',
    'faq.h': 'Preguntas', 'faq.p': 'Respuestas cortas a lo que más se pregunta.',
    'faq.q1': '¿Necesito tener el juego?', 'faq.a1': 'Sí. MHForever requiere tu propia copia legítima de Freedom Unite (o Portable 2nd G), de Monster Hunter Freedom (o Portable), de Monster Hunter Freedom 2, de Monster Hunter Portable 3rd, de Monster Hunter 2 (Dos) de 3 Ultimate o de 4 Ultimate (o 4G). No se incluye ni se descarga ningún recurso del juego.',
    'faq.q2': '¿Qué versión funciona?', 'faq.a2': 'Freedom Unite para PSP en sus ediciones europea (ULES01213), norteamericana (ULUS10391) y japonesa (Monster Hunter Portable 2nd G, ULJM05500). La edición japonesa también funciona con el parche FUComplete. También funciona Monster Hunter Freedom (MHF1) en sus ediciones europea (ULES00318), norteamericana (ULUS10084) y japonesa (Monster Hunter Portable, ULJM05066), incluido el parche Freedom DX v1.8.6, y Monster Hunter Freedom 2 en sus ediciones europea (ULES00851) y norteamericana (ULUS10266), y Monster Hunter Portable 3rd en su edición japonesa (ULJM05800) y en su HD Ver. (NPJB40001, como imagen de disco de PSP), tal cual o con el parche de fans en inglés. También funcionan 4 Ultimate (3DS) en sus ediciones europea (CTR-P-BFGP) y norteamericana (CTR-P-BFGE), versión 1.0 o con la actualización oficial 1.1, y Monster Hunter 4G, su edición japonesa (CTR-P-BFGJ, el cartucho Rev 1), desde una imagen descifrada del cartucho; y Monster Hunter 2 (Dos, PlayStation 2) en su edición japonesa (SLPM-66280, versión 1.04), tal cual desde la 0.24.1 o con el parche de fans en inglés; y 3 Ultimate (3DS) en sus ediciones europea (CTR-P-AMHP) y norteamericana (CTR-P-AMHE), desde una imagen descifrada del cartucho. En un PC, Dos necesita un procesador con AVX2 (Intel desde 2013, AMD desde 2015). Puedes añadir varias copias y elegir cuál jugar en la Biblioteca.',
    'faq.q3': '¿Es un emulador?', 'faq.a3': 'No. El programa del juego se recompila a código nativo y los servicios del sistema de la consola se reimplementan. Obtienes un programa normal de Windows, Linux o Android.',
    'faq.q4': '¿Es legal?', 'faq.a4': 'MHForever no contiene código ni recursos de Capcom, Sony ni Nintendo y te pide usar tu propia copia. No está afiliado a Capcom, Sony ni Nintendo. Esto no es asesoramiento legal y las leyes cambian según el país.',
    'faq.q5': '¿Puedo jugar en línea con amigos?', 'faq.a5': 'Sí, en todos los juegos de PSP: Freedom Unite, Freedom, Freedom 2 y Portable 3rd. En el launcher, abre Settings → Online y elige un servidor: puedes encontrarte con otros jugadores en la Sala de Reunión y salir de misión, también con usuarios de PPSSPP. Puedes añadir amigos por código, ver quién está conectado, enviar invitaciones, unirte con un clic y usar salas privadas con código. Los demás jugadores nunca ven tu dirección. Dos, 3 Ultimate, 4 Ultimate y 4G son sin conexión.',
    'faq.q6': '¿Funciona en Linux o en Steam Deck?', 'faq.a6': 'Linux sí: desde la 0.4.1 hay una descarga para Linux junto a la de Windows (necesita GTK 3, que casi cualquier escritorio tiene, y se compila en Ubuntu 24.04, así que distribuciones muy antiguas pueden no ejecutarla). El archivo incluye WebKitGTK, así que el launcher también se abre en Steam Deck (SteamOS) sin instalar nada. Se prueba en el propio sistema de SteamOS en el CI y varios jugadores reportan que funciona, pero los mantenedores no tienen una Deck para probarlo. Los reportes son bienvenidos.',
    'faq.q14': '¿Funciona en Android?', 'faq.a14': 'Sí: Freedom Unite, Freedom, Freedom 2, Portable 3rd, Dos, 3 Ultimate, 4 Ultimate y 4G, en móviles, tablets y consolas portátiles ARM de 64 bits con Android 8 o posterior, con controles táctiles o con mando. Descarga el .apk en tu dispositivo, ábrelo, permite que tu navegador instale apps y añade tu propia .iso. 3 Ultimate, 4 Ultimate y 4G piden un buen móvil. Se ha probado en un emulador y en pocos dispositivos reales, así que cuéntanos cómo va en el tuyo en Discord o en GitHub.',
    'faq.q7': '¿Cómo reporto un fallo?', 'faq.a7': 'Abre una issue en GitHub con tu versión y lo que pasó, o pregunta en el Discord. Los reportes son bienvenidos.',
    'faq.q8': '¿Perderé mis partidas al actualizar?', 'faq.a8': 'No. Las partidas se guardan en Documents\\MHForever\\saves (en Linux, ~/.local/share/MHForever/saves) y tus ajustes en %APPDATA%\\MHForever, fuera de la carpeta del programa, así que actualizar nunca los toca. Desde la 0.7 el launcher se actualiza solo con un clic. En Android, actualizar conserva tus partidas, pero desinstalar la app las borra: Back up saves, en los Ajustes del juego (Game settings), las copia fuera.',
    'faq.q9': '¿Puedo usar partidas de una PSP real o de PPSSPP?', 'faq.a9': 'Sí, de tu propia versión del juego (una partida europea funciona con la edición europea y una norteamericana con la norteamericana). En los Ajustes del juego del launcher (Game settings), en Saves, elige la carpeta que las contiene. Tu partida actual se guarda en una copia de seguridad. Las partidas de MHForever también se cargan en PPSSPP. En una PSP real no está garantizado.',
    'faq.q11': '¿Puedo cambiar los gráficos o el sonido mientras juego?', 'faq.a11': 'Sí. Pulsa Escape en el juego (Atrás en Android) y se abre un menú encima (los juegos de PSP siguen en marcha; Dos, 3 Ultimate, 4 Ultimate y 4G se pausan) donde cambias el volumen, la resolución (hasta 10×), los fotogramas (de 30 a 180) y la pantalla completa sin reiniciar.',
    'end.discord': 'Únete al Discord',
    'end.h': '¿Listo para cazar?', 'end.p': 'Descarga el launcher, añade tu propia copia y pulsa Jugar.',
    'foot.legal': 'MHForever es un proyecto de fans no oficial. No está afiliado, respaldado ni patrocinado por Capcom, Sony ni Nintendo. Monster Hunter es una marca de su propietario y se usa aquí solo para describir con qué juegos funciona el proyecto.',
    'rm.o': 'Freedom Unite, Freedom, Freedom 2 y Portable 3rd jugables', 'rm.r': '3 Ultimate, 4 Ultimate y 4G (3DS) jugables', 'rm.d': 'Dos (PlayStation 2) jugable, en japonés o con el parche en inglés', 'rm.m': 'Mods y packs de texturas HD en todos los juegos',
    'faq.q13': '¿Puedo usar packs de texturas HD?',
    'faq.a13': 'Sí, desde la 0.8.2. Funcionan los packs hechos para PPSSPP (una carpeta con un textures.ini e imágenes PNG o KTX2), como KHD. Descarga uno, descomprímelo y elige su carpeta en los Ajustes del juego del launcher (Game settings → Texture pack): el launcher te muestra lo que tiene para tu edición y después lo copia o lo usa donde está. No se incluye ningún pack.',
    'faq.q16': '¿Qué añade a los juegos originales?', 'faq.a16': 'Todo es opcional. Todos los juegos tienen resoluciones más altas, pantalla panorámica, cámara analógica y controles que puedes asignar arma por arma. Desde la 0.23.0, todos los juegos de PSP tienen además recolectar manteniendo el botón, un indicador de afilado, la caja de suministros rápida, transiciones rápidas y la opción de saltar la intro, y con la cámara de ratón activada, el ratón apunta las ballestas y, desde Freedom 2, también los arcos. Freedom Unite tiene más, como indicadores de recolección y conjuntos de equipo. Todos los juegos admiten mods y packs de texturas HD: para un mod, añade un .zip, un .rar o una carpeta en los ajustes del juego. En Windows y Linux, Discord puede mostrar a qué juego estás jugando; se desactiva en el launcher, en Settings → Profile.',
    'faq.q15': '¿Es compatible con RetroAchievements?', 'faq.a15': 'Sí, en modo casual, en Freedom Unite, Freedom, Portable 3rd y Dos, con las copias que RetroAchievements reconoce. Inicia sesión en los ajustes del launcher (Settings) y los logros se desbloquean mientras juegas. RetroAchievements es un proyecto independiente de la comunidad.'
  };

  var JA = {
    'nav.project': 'プロジェクト', 'nav.games': '対応ゲーム', 'nav.how': '使い方', 'nav.fps': 'フレームレート', 'nav.status': '活動',
    'nav.roadmap': 'ロードマップ', 'nav.faq': 'よくある質問', 'nav.star': 'GitHubでスター',
    'hero.h1': '往年のモンスターハンターを、PCとAndroidでネイティブに。',
    'hero.sub': 'ハードは時代とともに去っても、名作の狩りは色あせない。MHForeverが現代の環境によみがえらせ、次の世代のハンターへつなぎます。',
    'hero.cta1': 'Windows版をダウンロード', 'hero.cta2': 'GitHubで見る', 'hero.kofi': 'MHForeverを支援',
    'hero.chip1': '6作品がプレイ可能', 'hero.chip2': 'Windows ・ Linux ・ Android', 'hero.chip5': 'オンラインマルチプレイ', 'hero.chip3': 'GitHubの最新リリース',
    'hero.note': 'ご自身で入手したゲームのコピーが必要です。ゲームのファイルは同梱されず、ダウンロードもされません。',
    'mock.home': 'ホーム', 'mock.welcome': 'ようこそ', 'mock.h': 'ゲームを持ち込もう。',
    'mock.p': 'お手持ちのコピーを追加して、PCでネイティブに遊べます。', 'mock.add': 'コピーを追加',
    'mock.unzipped': '展開済み', 'mock.s1': '好きな場所に展開して、MHForever.exe を開きます。',
    'mock.chosen': '選択済み', 'mock.s3h': 'コピーを確認中', 'mock.c1': 'ディスクイメージを確認しました',
    'mock.c2': 'このPCでゲームを準備しました', 'mock.c3': '何もアップロードされません', 'mock.s4p': '欧州版 ULES01213',
    'mock.play': 'プレイ',
    'what.h': 'エミュレーターではなく、ネイティブなプログラム',
    'what.p': 'ゲームのコードは事前にネイティブコードへ変換され、本体のシステム機能は再実装されています。その結果、ゲームを直接動かす通常のWindows・Linux・Androidプログラムになり、周りには最新のランチャーが付きます。',
    'what.r1h': 'エミュレーターではなくネイティブ',
    'what.r1p': 'エミュレーターを介しません。だから高解像度や好きなコントローラーを利用できます。オンラインマルチプレイは、PSPの全作品（Freedom Unite、Freedom、Freedom 2、ポータブル 3rd）で遊べます。',
    'what.r2h': 'あなたのコピー、あなたのファイル',
    'what.r2p': 'MHForeverはゲームのデータを同梱もダウンロードもしません。すべてあなたが用意したディスクイメージから読み込まれ、セーブデータもお使いの端末に残ります。',
    'how.h': 'ディスクイメージからプレイまで', 'how.p': '手順は4つ。すべてランチャーの中で完結し、開発ツールは不要です。',
    'how.s1h': 'ダウンロードして展開', 'how.s1p': 'Releasesページからお使いの環境のファイル（Windowsはzip、Linuxはtar.gz）を入手し、好きな場所に展開します。Androidでは .apk を開き、ブラウザーによるアプリのインストールを許可します。',
    'how.s2h': 'コピーを追加', 'how.s2p': 'MHForever を開き、お手持ちのFreedom Unite（またはポータブル 2nd G）、Monster Hunter Freedom（MHF1、日本ではモンスターハンターポータブル）、Monster Hunter Freedom 2、もしくはモンスターハンターポータブル 3rd（そのまま、または英語化パッチ適用版）の .iso を選びます。UMDから圧縮せずに吸い出した通常のイメージを使用してください。ドス（PlayStation 2）の場合は、ディスクの .iso（日本語版そのまま、または英語化パッチ適用版）を選びます。3 Ultimate、4 Ultimate、MH4Gの場合は、お手持ちのカートリッジから吸い出した復号済みの .cci を選びます。',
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
    'hero.cta1l': 'Linux版をダウンロード', 'hero.cta1a': 'Android版をダウンロード', 'live.alta': 'Android版', 'live.altl': 'Linux版', 'live.altw': 'Windows版', 'rm.j': 'Windows版、Linux版、Android版のリリース', 'rm.h2': 'シリーズのほかのゲーム（PSPとその先へ）',
    'rm.done': '完了', 'rm.now': '取り組み中', 'rm.plan': '予定',
    'faq.h': 'よくある質問', 'faq.p': 'よく聞かれることへの短い答えです。',
    'faq.q1': 'ゲームを持っている必要がありますか？', 'faq.a1': 'はい。Freedom Unite（またはポータブル 2nd G）、Monster Hunter Freedom（またはポータブル）、Monster Hunter Freedom 2、モンスターハンターポータブル 3rd、モンスターハンター2（ドス）、3 Ultimate、または4 Ultimate（またはMH4G）の正規コピーが必要です。ゲームデータは同梱もダウンロードもされません。',
    'faq.q2': 'どのバージョンで動きますか？', 'faq.a2': 'Freedom Uniteは欧州版（ULES01213）、北米版（ULUS10391）、日本版（Monster Hunter Portable 2nd G、ULJM05500）に対応しています。日本版はFUCompleteパッチを当てても動作します。さらにMonster Hunter Freedom（MHF1）の欧州版（ULES00318）、北米版（ULUS10084）、日本版（モンスターハンターポータブル、ULJM05066）とFreedom DX v1.8.6パッチ、Monster Hunter Freedom 2の欧州版（ULES00851）と北米版（ULUS10266）、モンスターハンターポータブル 3rdの日本版（ULJM05800）とHD Ver.（NPJB40001、PSPのディスクイメージ）（どちらもそのままでも英語化パッチ適用版でも可）にも対応しています。また、4 Ultimate（3DS）の欧州版（CTR-P-BFGP）と北米版（CTR-P-BFGE）のバージョン1.0または公式の1.1アップデート適用版、および日本版のモンスターハンター4G（CTR-P-BFGJ、Rev 1カートリッジ）にも、復号済みのカートリッジイメージで対応しています。さらに、モンスターハンター2（ドス、PlayStation 2）の日本版（SLPM-66280、バージョン1.04）にも、英語化パッチ適用版と、0.24.1からはそのままの日本語版で対応しています。3 Ultimate（3DS）の欧州版（CTR-P-AMHP）と北米版（CTR-P-AMHE）にも、復号済みのカートリッジイメージで対応しています。PCでは、ドスにAVX2対応のプロセッサー（Intelは2013年以降、AMDは2015年以降）が必要です。複数のコピーを追加し、ライブラリから選択できます。',
    'faq.q3': 'エミュレーターですか？', 'faq.a3': 'いいえ。ゲームのプログラムをネイティブコードに再コンパイルし、本体のシステム機能を再実装しています。通常のWindows・Linux・Androidプログラムとして動きます。',
    'faq.q4': '合法ですか？', 'faq.a4': 'MHForeverにはCapcom、Sony、Nintendoのコードやデータは含まれず、ご自身のコピーを使う前提です。Capcom、Sony、Nintendoとは無関係です。これは法的助言ではなく、法律は国によって異なります。',
    'faq.q5': 'フレンドとオンラインで遊べますか？', 'faq.a5': 'はい、PSPの全作品（Freedom Unite、Freedom、Freedom 2、ポータブル 3rd）で遊べます。ランチャーで Settings → Online を開いてサーバーを選ぶと、ゲーム内の集会所でほかのプレイヤーやPPSSPPのプレイヤーとクエストに行けます。フレンドコード、招待、ワンクリック参加、コード付きプライベートルームも利用できます。ほかのプレイヤーにあなたのアドレスが見えることはありません。ドス、3 Ultimate、4 Ultimate、MH4Gはオフライン専用です。',
    'faq.q6': 'LinuxやSteam Deckで動きますか？', 'faq.a6': 'Linux、はい。0.4.1からWindows版と並んでLinux版を配布しています（ほとんどのデスクトップにあるGTK 3が必要で、Ubuntu 24.04でビルドしているため、非常に古いディストリビューションでは動かない場合があります）。アーカイブにWebKitGTKが含まれているため、Steam Deck（SteamOS）でも何もインストールせずにランチャーが開きます。CIでSteamOS自体のシステム上でテストしており、動いたという報告もプレイヤーから届いていますが、開発者はDeckを持っていません。報告を歓迎します。',
    'faq.q14': 'Androidで動きますか？', 'faq.a14': 'はい。Freedom Unite、Freedom、Freedom 2、モンスターハンターポータブル 3rd、ドス、3 Ultimate、4 Ultimate、MH4Gを、Android 8以降の64ビットARMスマートフォン、タブレット、携帯ゲーム機で、タッチ操作またはコントローラーで遊べます。端末で .apk をダウンロードして開き、ブラウザーによるアプリのインストールを許可してから、お手持ちの .iso を追加してください。3 Ultimate、4 Ultimate、MH4Gには高性能な端末が必要です。エミュレーターでテストしていますが、実機での確認はまだ少ないため、DiscordやGitHubでの報告をお待ちしています。',
    'faq.q7': '不具合はどう報告すればいいですか？', 'faq.a7': 'バージョンと状況を添えて、GitHubでissueを開くか、Discordで質問してください。報告をお待ちしています。',
    'faq.q8': 'アップデートするとセーブデータは消えますか？', 'faq.a8': 'いいえ。セーブデータは Documents\\MHForever\\saves（Linuxでは ~/.local/share/MHForever/saves）に、設定は %APPDATA%\\MHForever に保存され、プログラムのフォルダの外にあるため、アップデートしても影響を受けません。0.7からランチャーはワンクリックで自動アップデートします。Androidでは、アップデートしてもセーブデータは残りますが、アプリをアンインストールすると消えます。ゲーム設定（Game settings）の Back up saves で外部にコピーできます。',
    'faq.q9': '実機PSPやPPSSPPのセーブデータは使えますか？', 'faq.a9': 'はい、お手持ちと同じバージョンのゲームのものなら使えます（欧州版のセーブは欧州版、北米版のセーブは北米版で）。ランチャーのゲーム設定（Game settings）の Saves で、セーブデータのあるフォルダーを選んでください。いまのセーブデータはバックアップフォルダーに残ります。MHForeverのセーブデータはPPSSPPでも読み込めます。実機PSPで読み込めるかどうかは保証できません。',
    'faq.q11': 'プレイ中に画質や音量を変えられますか？', 'faq.a11': 'はい。ゲーム中にEsc（Androidでは戻る）を押すとメニューが開き（PSPの作品は動いたまま、ドス、3 Ultimate、4 Ultimate、MH4Gは一時停止します）、音量、解像度（最大10倍）、フレームレート（30〜180）、フルスクリーンを再起動なしで変更できます。',
    'end.discord': 'Discordに参加',
    'end.h': '狩りの準備はできましたか？', 'end.p': 'ランチャーをダウンロードし、お手持ちのコピーを追加して、プレイを押すだけです。',
    'foot.legal': 'MHForeverは非公式のファンプロジェクトです。Capcom、Sony、Nintendoとは提携・承認・後援の関係にありません。Monster Hunterは各権利者の商標であり、このプロジェクトが対応するゲームを説明する目的でのみ使用しています。',
    'rm.o': 'Freedom Unite、Freedom、Freedom 2、ポータブル 3rdに対応', 'rm.r': '3 Ultimate、4 Ultimate、MH4G（3DS）に対応', 'rm.d': 'ドス（PlayStation 2、日本語版と英語化パッチ適用版）に対応', 'rm.m': '全作品でMODとHDテクスチャパックに対応',
    'faq.q13': 'HDテクスチャパックは使えますか？',
    'faq.a13': 'はい、0.8.2から使えます。PPSSPP向けに作られたパック（textures.iniとPNGまたはKTX2画像の入ったフォルダー）、たとえばKHDに対応しています。ダウンロードして展開し、ランチャーのゲーム設定（Game settings → Texture pack）でフォルダーを選んでください。お使いの版向けの内容が表示され、コピーするかその場所のまま使うかを選べます。パックは同梱されていません。',
    'faq.q16': 'オリジナルのゲームに何が追加されますか？', 'faq.a16': 'すべて任意の設定です。全作品で高解像度、ワイドスクリーン、アナログカメラ、武器ごとの操作割り当てが使えます。0.23.0からは、PSPの全作品で、長押しでの採取、斬れ味ゲージ、支給品ボックスの高速化、画面切り替えの高速化、オープニングのスキップも使えます。マウスカメラをオンにすると、マウスでボウガンを、Freedom 2以降では弓も狙えます。Freedom Uniteには採取ポイントの表示や装備セットなど、さらに多くの機能があります。全作品でMODとHDテクスチャパックも使えます。MODは、ゲームの設定（Game settings）で .zip、.rar、またはフォルダーを追加してください。WindowsとLinuxでは、プレイ中のゲームをDiscordに表示できます。ランチャーの Settings → Profile でオフにできます。',
    'faq.q15': 'RetroAchievementsに対応していますか？', 'faq.a15': 'はい、カジュアルモードで対応しています。対象はFreedom Unite、Freedom、ポータブル 3rd、ドスのうち、RetroAchievementsに登録されている版です。ランチャーの設定（Settings）でサインインすると、プレイ中に実績が解除されます。RetroAchievementsは独立したコミュニティのプロジェクトです。'
  };

  var DICT = { es: ES, ja: JA };
  var system = /Android/i.test(navigator.userAgent) ? 'and' : /Linux|X11/i.test(navigator.userAgent) ? 'lin' : 'win';
  /* The downloads sit side by side; the visitor's own system comes first, highlighted. */
  Array.prototype.forEach.call(document.querySelectorAll('.dl-win, .dl-lin, .dl-and'), function (a) {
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
      var files = { win: find(/\.zip$/i), lin: find(/\.tar\.gz$/i), and: find(/\.apk$/i) };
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
