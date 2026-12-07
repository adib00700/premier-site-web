/* Traductions de la landing KELOAR : anglais (texte de la page) + français, espagnol, arabe, chinois. */
(() => {
  const LANGS = ['en', 'fr', 'es', 'ar', 'zh'];
  const LABEL = { en: 'EN', fr: 'FR', es: 'ES', ar: 'AR', zh: '中文' };
  const COL = { fr: 0, es: 1, ar: 2, zh: 3 };
  // Texte anglais de la page -> [français, espagnol, arabe, chinois]
  const D = {
    'Christmas sale': ['Promo de Noël', 'Oferta de Navidad', 'عرض الكريسماس', '圣诞特惠'],
    'PS5 + Controller + GTA VI for': ['PS5 + manette + GTA VI pour', 'PS5 + mando + GTA VI por', 'PS5 + يد تحكم + GTA VI بسعر', 'PS5 + 手柄 + GTA VI 仅需'],
    'Ends December 25': ["Jusqu'au 25 décembre", 'Termina el 25 de diciembre', 'ينتهي في 25 ديسمبر', '12月25日截止'],
    'While supplies last': ['Dans la limite des stocks', 'Hasta agotar existencias', 'حتى نفاد الكمية', '售完即止'],
    'The bundle': ['Le pack', 'El pack', 'الباقة', '套装内容'],
    'Features': ['Atouts', 'Características', 'المميزات', '产品亮点'],
    'FAQ': ['FAQ', 'Preguntas', 'الأسئلة', '常见问题'],
    'Order now': ['Commander', 'Comprar ahora', 'اطلب الآن', '立即订购'],
    '+ Controller + GTA VI': ['+ manette + GTA VI', '+ mando + GTA VI', '+ يد تحكم + GTA VI', '+ 手柄 + GTA VI'],
    'The PS5 Slim Digital Edition, a DualSense wireless controller and Grand Theft Auto VI, together in one bundle. The gift everyone wants under the tree this Christmas, at a price that lasts until December 25, while supplies last.': [
      "La PS5 Slim Digital Edition, une manette sans fil DualSense et Grand Theft Auto VI, réunies dans un seul pack. Le cadeau que tout le monde veut sous le sapin cette année, à un prix valable jusqu'au 25 décembre, dans la limite des stocks.",
      'La PS5 Slim Digital Edition, un mando inalámbrico DualSense y Grand Theft Auto VI, juntos en un solo pack. El regalo que todos quieren bajo el árbol esta Navidad, a un precio válido hasta el 25 de diciembre, hasta agotar existencias.',
      'جهاز PS5 Slim Digital Edition ويد التحكم اللاسلكية DualSense ولعبة Grand Theft Auto VI في باقة واحدة. الهدية التي يتمناها الجميع هذا الكريسماس، بسعر ساري حتى 25 ديسمبر وحتى نفاد الكمية.',
      'PS5 Slim 数字版、DualSense 无线手柄和 Grand Theft Auto VI，一套全包。今年圣诞节人人都想要的礼物，优惠价有效期至12月25日，售完即止。'],
    'Christmas price': ['Prix de Noël', 'Precio de Navidad', 'سعر الكريسماس', '圣诞价'],
    'Console, controller and game': ['Console, manette et jeu', 'Consola, mando y juego', 'الجهاز ويد التحكم واللعبة', '主机、手柄和游戏'],
    'Sale ends December 25 at 11:59 PM ET, while supplies last': [
      "Fin de l'offre le 25 décembre à 23 h 59 (heure de New York), dans la limite des stocks",
      'La oferta termina el 25 de diciembre a las 23:59 (hora del Este), hasta agotar existencias',
      'ينتهي العرض في 25 ديسمبر الساعة 11:59 مساءً بتوقيت نيويورك، وحتى نفاد الكمية',
      '优惠于美国东部时间12月25日晚11:59结束，售完即止'],
    'days': ['jours', 'días', 'يوم', '天'],
    'hours': ['heures', 'horas', 'ساعة', '小时'],
    'min': ['min', 'min', 'دقيقة', '分'],
    'sec': ['s', 's', 'ثانية', '秒'],
    "See what's inside": ['Voir le contenu', 'Ver el contenido', 'اكتشف المحتوى', '查看套装内容'],
    'Three essentials, one box': ['Trois essentiels, une seule boîte', 'Tres imprescindibles, una sola caja', 'ثلاثة أساسيات في علبة واحدة', '三件必备，一盒搞定'],
    'Your bundle brings together the console, a controller and the game.': ['Votre pack réunit la console, une manette et le jeu.', 'Tu pack reúne la consola, un mando y el juego.', 'تجمع باقتك الجهاز ويد تحكم واللعبة.', '套装包含主机、手柄和游戏。'],
    'PS5 Slim Digital Edition': ['PS5 Slim Digital Edition', 'PS5 Slim Digital Edition', 'PS5 Slim Digital Edition', 'PS5 Slim 数字版'],
    'The slim PS5 without a disc drive. Games install by download from PlayStation Store.': [
      "La PS5 fine sans lecteur de disque. Les jeux s'installent en téléchargement depuis le PlayStation Store.",
      'La PS5 delgada sin lector de discos. Los juegos se instalan descargándolos desde PlayStation Store.',
      'نسخة PS5 النحيفة بدون مشغل أقراص. تُثبَّت الألعاب بالتنزيل من PlayStation Store.',
      '无光驱的轻薄版 PS5，游戏通过 PlayStation Store 下载安装。'],
    'DualSense wireless controller': ['Manette sans fil DualSense', 'Mando inalámbrico DualSense', 'يد التحكم اللاسلكية DualSense', 'DualSense 无线手柄'],
    'Haptic feedback and adaptive triggers that let you feel engines, impacts and storms.': [
      'Retour haptique et gâchettes adaptatives pour ressentir les moteurs, les chocs et les tempêtes.',
      'Respuesta háptica y gatillos adaptativos para sentir motores, impactos y tormentas.',
      'اهتزاز لمسي وأزرار تكيفية تجعلك تشعر بالمحركات والاصطدامات والعواصف.',
      '触觉反馈与自适应扳机，让你感受引擎、撞击和风暴。'],
    "Rockstar Games' new chapter, set in the state of Leonida and the neon streets of Vice City.": [
      "Le nouveau chapitre de Rockstar Games, dans l'État de Leonida et les rues néon de Vice City.",
      'El nuevo capítulo de Rockstar Games, en el estado de Leonida y las calles de neón de Vice City.',
      'الفصل الجديد من Rockstar Games، في ولاية ليونيدا وشوارع Vice City المضاءة بالنيون.',
      'Rockstar Games 全新篇章，故事发生在 Leonida 州和霓虹闪烁的 Vice City。'],
    'What the PS5 brings to Vice City': ['Ce que la PS5 apporte à Vice City', 'Lo que la PS5 aporta a Vice City', 'ما يضيفه PS5 إلى Vice City', 'PS5 为 Vice City 带来什么'],
    'The hardware features you will notice from your first drive through Leonida.': ['Les atouts que vous remarquerez dès votre première virée dans Leonida.', 'Las ventajas que notarás desde tu primer paseo por Leonida.', 'مزايا ستلاحظها منذ أول جولة لك في ليونيدا.', '从你在 Leonida 的第一次驾驶就能感受到的硬件优势。'],
    '4K and up to 120 fps': ["4K et jusqu'à 120 i/s", '4K y hasta 120 fps', 'دقة 4K وحتى 120 إطارًا في الثانية', '4K，最高 120 帧'],
    'Sharp 4K visuals and smooth frame rates on compatible TVs.': ['Une image 4K nette et fluide sur les téléviseurs compatibles.', 'Imagen 4K nítida y fluida en televisores compatibles.', 'صورة 4K حادة وسلسة على أجهزة التلفاز المتوافقة.', '在兼容电视上呈现清晰流畅的 4K 画面。'],
    'Ultra-fast SSD': ['SSD ultra-rapide', 'SSD ultrarrápido', 'SSD فائق السرعة', '超高速 SSD'],
    'A custom solid-state drive keeps loading times short.': ['Un SSD sur mesure pour des temps de chargement très courts.', 'Un SSD personalizado para tiempos de carga muy cortos.', 'وحدة تخزين SSD مخصصة تقلّص أوقات التحميل.', '定制固态硬盘，大幅缩短加载时间。'],
    'Haptic feedback': ['Retour haptique', 'Respuesta háptica', 'اهتزاز لمسي', '触觉反馈'],
    'The DualSense controller lets you feel every engine, impact and change of weather.': [
      'La manette DualSense vous fait ressentir chaque moteur, chaque choc et chaque changement de météo.',
      'El mando DualSense te hace sentir cada motor, cada impacto y cada cambio de clima.',
      'تتيح لك يد DualSense الإحساس بكل محرك وكل اصطدام وكل تغيّر في الطقس.',
      'DualSense 手柄让你感受每一次引擎轰鸣、撞击和天气变化。'],
    '3D audio': ['Audio 3D', 'Audio 3D', 'صوت ثلاثي الأبعاد', '3D 音效'],
    'Tempest 3D AudioTech places sounds around you with compatible headphones.': [
      'Tempest 3D AudioTech place les sons tout autour de vous avec un casque compatible.',
      'Tempest 3D AudioTech sitúa los sonidos a tu alrededor con auriculares compatibles.',
      'تقنية Tempest 3D AudioTech تحيطك بالصوت مع سماعات متوافقة.',
      '搭配兼容耳机，Tempest 3D AudioTech 让声音环绕四周。'],
    'Welcome to Leonida': ['Bienvenue à Leonida', 'Bienvenido a Leonida', 'مرحبًا بك في ليونيدا', '欢迎来到 Leonida'],
    'Grand Theft Auto VI takes you to the state of Leonida, from the neon streets of Vice City to its beaches and swamps.': [
      "Grand Theft Auto VI vous emmène dans l'État de Leonida, des rues néon de Vice City à ses plages et ses marais.",
      'Grand Theft Auto VI te lleva al estado de Leonida, desde las calles de neón de Vice City hasta sus playas y pantanos.',
      'تأخذك Grand Theft Auto VI إلى ولاية ليونيدا، من شوارع Vice City المضاءة بالنيون إلى شواطئها ومستنقعاتها.',
      'Grand Theft Auto VI 带你前往 Leonida 州，从 Vice City 的霓虹街道到海滩与沼泽。'],
    'The game is part of your bundle, ready to download on your PS5 Slim Digital Edition.': [
      'Le jeu fait partie de votre pack, prêt à être téléchargé sur votre PS5 Slim Digital Edition.',
      'El juego está incluido en tu pack, listo para descargar en tu PS5 Slim Digital Edition.',
      'اللعبة جزء من باقتك، جاهزة للتنزيل على جهاز PS5 Slim Digital Edition.',
      '游戏已包含在套装中，可直接下载到你的 PS5 Slim 数字版。'],
    'Get the bundle': ['Je veux le pack', 'Quiero el pack', 'احصل على الباقة', '立即入手'],
    'Good to know': ['Bon à savoir', 'Información útil', 'معلومات مهمة', '购买须知'],
    'Which PS5 is in the bundle?': ['Quelle PS5 est incluse dans le pack ?', '¿Qué PS5 incluye el pack?', 'ما نوع PS5 الموجود في الباقة؟', '套装中是哪款 PS5？'],
    'The PS5 Slim Digital Edition: the slim PS5 model without a disc drive. All games, Grand Theft Auto VI included, install by download.': [
      "La PS5 Slim Digital Edition : le modèle fin de la PS5, sans lecteur de disque. Tous les jeux, Grand Theft Auto VI compris, s'installent en téléchargement.",
      'La PS5 Slim Digital Edition: el modelo delgado de PS5 sin lector de discos. Todos los juegos, incluido Grand Theft Auto VI, se instalan por descarga.',
      'جهاز PS5 Slim Digital Edition: طراز PS5 النحيف بدون مشغل أقراص. تُثبَّت جميع الألعاب بالتنزيل، بما فيها Grand Theft Auto VI.',
      'PS5 Slim 数字版：无光驱的轻薄款 PS5。所有游戏（包括 Grand Theft Auto VI）均通过下载安装。'],
    'Does the Digital Edition run GTA VI?': ['La Digital Edition fait-elle tourner GTA VI ?', '¿La Digital Edition puede ejecutar GTA VI?', 'هل تشغّل النسخة الرقمية لعبة GTA VI؟', '数字版能玩 GTA VI 吗？'],
    'Yes. Grand Theft Auto VI is made for PS5 and runs on every PS5 model, including the Slim Digital Edition.': [
      'Oui. Grand Theft Auto VI est conçu pour la PS5 et fonctionne sur tous les modèles, y compris la Slim Digital Edition.',
      'Sí. Grand Theft Auto VI está hecho para PS5 y funciona en todos los modelos, incluida la Slim Digital Edition.',
      'نعم. صُممت Grand Theft Auto VI لجهاز PS5 وتعمل على جميع الطرازات، بما فيها Slim Digital Edition.',
      '可以。Grand Theft Auto VI 专为 PS5 打造，可在所有 PS5 机型上运行，包括 Slim 数字版。'],
    'What do I need to get started?': ['De quoi ai-je besoin pour commencer ?', '¿Qué necesito para empezar?', 'ماذا أحتاج للبدء؟', '开始游戏需要什么？'],
    'A TV or monitor with HDMI, an internet connection and a free PlayStation Network account to download your games.': [
      'Une TV ou un écran avec HDMI, une connexion internet et un compte PlayStation Network gratuit pour télécharger vos jeux.',
      'Un televisor o monitor con HDMI, conexión a internet y una cuenta gratuita de PlayStation Network para descargar tus juegos.',
      'تلفاز أو شاشة بمنفذ HDMI، واتصال بالإنترنت، وحساب PlayStation Network مجاني لتنزيل ألعابك.',
      '一台带 HDMI 的电视或显示器、网络连接，以及用于下载游戏的免费 PlayStation Network 账户。'],
    'Can I add a disc drive later?': ['Puis-je ajouter un lecteur de disque plus tard ?', '¿Puedo añadir un lector de discos más adelante?', 'هل يمكنني إضافة مشغل أقراص لاحقًا؟', '以后可以加装光驱吗？'],
    'Yes. Sony sells a disc drive that attaches to the PS5 Slim Digital Edition, sold separately.': [
      'Oui. Sony vend un lecteur de disque qui se fixe sur la PS5 Slim Digital Edition, vendu séparément.',
      'Sí. Sony vende un lector de discos que se acopla a la PS5 Slim Digital Edition, a la venta por separado.',
      'نعم. تبيع Sony مشغل أقراص يُركَّب على PS5 Slim Digital Edition، ويُباع بشكل منفصل.',
      '可以。Sony 推出了可安装在 PS5 Slim 数字版上的光驱，需另行购买。'],
    'Your PS5 bundle for Christmas': ['Votre pack PS5 pour Noël', 'Tu pack PS5 para Navidad', 'باقة PS5 الخاصة بك للكريسماس', '你的 PS5 圣诞套装'],
    'PS5 Slim Digital Edition console': ['Console PS5 Slim Digital Edition', 'Consola PS5 Slim Digital Edition', 'جهاز PS5 Slim Digital Edition', 'PS5 Slim 数字版主机'],
    'Grand Theft Auto VI for PS5': ['Grand Theft Auto VI pour PS5', 'Grand Theft Auto VI para PS5', 'Grand Theft Auto VI لجهاز PS5', 'Grand Theft Auto VI（PS5 版）'],
    'for the complete bundle': ['pour le pack complet', 'por el pack completo', 'للباقة الكاملة', '整套价格'],
    'Add a Cosmic Red DualSense controller': ['Ajouter une manette DualSense Cosmic Red', 'Añadir un mando DualSense Cosmic Red', 'أضف يد تحكم DualSense بلون Cosmic Red', '加购 Cosmic Red 配色 DualSense 手柄'],
    'Christmas price, while supplies last': ['Prix de Noël, dans la limite des stocks', 'Precio de Navidad, hasta agotar existencias', 'سعر الكريسماس، حتى نفاد الكمية', '圣诞价，售完即止'],
    'The $499 Christmas price ends December 25 at 11:59 PM ET, while supplies last': [
      'Le prix de Noël à 499 $ prend fin le 25 décembre à 23 h 59 (heure de New York), dans la limite des stocks',
      'El precio de Navidad de $499 termina el 25 de diciembre a las 23:59 (hora del Este), hasta agotar existencias',
      'ينتهي سعر الكريسماس 499 دولارًا في 25 ديسمبر الساعة 11:59 مساءً بتوقيت نيويورك، وحتى نفاد الكمية',
      '499 美元圣诞价于美国东部时间12月25日晚11:59结束，售完即止'],
    'Questions before you order? Write to': ['Une question avant de commander ? Écrivez à', '¿Dudas antes de comprar? Escríbenos a', 'لديك سؤال قبل الطلب؟ راسلنا على', '下单前有疑问？请发送邮件至'],
    '30-day returns': ['Retours sous 30 jours', 'Devoluciones en 30 días', 'إرجاع خلال 30 يومًا', '30 天退货'],
    'Unused items in original packaging': ["Produits non utilisés, dans leur emballage d'origine", 'Productos sin usar en su embalaje original', 'منتجات غير مستعملة في عبوتها الأصلية', '未使用且保留原包装'],
    'Manufacturer warranty': ['Garantie constructeur', 'Garantía del fabricante', 'ضمان الشركة المصنعة', '厂商保修'],
    "Sony's warranty applies to the console": ["La garantie Sony s'applique à la console", 'La garantía de Sony cubre la consola', 'يسري ضمان Sony على الجهاز', '主机享受 Sony 官方保修'],
    'Support by email': ['Assistance par email', 'Atención por email', 'دعم عبر البريد الإلكتروني', '邮件客服'],
    'Independent retailer of gaming bundles. This Christmas: PS5 + Controller + GTA VI for $499, while supplies last.': [
      'Revendeur indépendant de packs gaming. Pour Noël : PS5 + manette + GTA VI à 499 $, dans la limite des stocks.',
      'Tienda independiente de packs gaming. Esta Navidad: PS5 + mando + GTA VI por $499, hasta agotar existencias.',
      'متجر مستقل لباقات الألعاب. هذا الكريسماس: PS5 + يد تحكم + GTA VI بسعر 499 دولارًا، حتى نفاد الكمية.',
      '独立游戏套装零售商。今年圣诞：PS5 + 手柄 + GTA VI 仅需 499 美元，售完即止。'],
    'Questions?': ['Une question ?', '¿Dudas?', 'لديك سؤال؟', '有疑问？'],
    'Shop': ['Boutique', 'Tienda', 'المتجر', '商店'],
    'Help': ['Aide', 'Ayuda', 'المساعدة', '帮助'],
    'Returns & refunds': ['Retours et remboursements', 'Devoluciones y reembolsos', 'الإرجاع والاسترداد', '退货与退款'],
    'Contact us': ['Nous contacter', 'Contacto', 'اتصل بنا', '联系我们'],
    'Legal': ['Mentions légales', 'Legal', 'قانوني', '法律信息'],
    'Terms of sale': ['Conditions de vente', 'Condiciones de venta', 'شروط البيع', '销售条款'],
    'Privacy policy': ['Confidentialité', 'Privacidad', 'سياسة الخصوصية', '隐私政策'],
    'Refund policy': ['Politique de remboursement', 'Política de reembolso', 'سياسة الاسترداد', '退款政策'],
    'KELOAR. All rights reserved.': ['KELOAR. Tous droits réservés.', 'KELOAR. Todos los derechos reservados.', 'KELOAR. جميع الحقوق محفوظة.', 'KELOAR。保留所有权利。'],
    'PlayStation, PS5, DualSense and the PlayStation logo are registered trademarks or trademarks of Sony Interactive Entertainment Inc. Grand Theft Auto and Grand Theft Auto VI are trademarks of Take-Two Interactive Software, Inc. KELOAR is an independent retailer and is not affiliated with, sponsored or endorsed by Sony Interactive Entertainment or Rockstar Games. Product scenes are illustrations.': [
      'PlayStation, PS5, DualSense et le logo PlayStation sont des marques déposées ou des marques de Sony Interactive Entertainment Inc. Grand Theft Auto et Grand Theft Auto VI sont des marques de Take-Two Interactive Software, Inc. KELOAR est un revendeur indépendant, ni affilié, ni sponsorisé, ni approuvé par Sony Interactive Entertainment ou Rockstar Games. Les mises en scène des produits sont des illustrations.',
      'PlayStation, PS5, DualSense y el logotipo de PlayStation son marcas registradas o marcas comerciales de Sony Interactive Entertainment Inc. Grand Theft Auto y Grand Theft Auto VI son marcas comerciales de Take-Two Interactive Software, Inc. KELOAR es una tienda independiente y no está afiliada, patrocinada ni respaldada por Sony Interactive Entertainment ni Rockstar Games. Las escenas de producto son ilustraciones.',
      'PlayStation وPS5 وDualSense وشعار PlayStation علامات تجارية مسجلة أو علامات تجارية لشركة Sony Interactive Entertainment Inc. ‏Grand Theft Auto وGrand Theft Auto VI علامتان تجاريتان لشركة Take-Two Interactive Software, Inc. ‏KELOAR متجر مستقل غير تابع لـ Sony Interactive Entertainment أو Rockstar Games ولا يحظى برعايتهما أو اعتمادهما. صور المنتجات للتوضيح.',
      'PlayStation、PS5、DualSense 及 PlayStation 标志是 Sony Interactive Entertainment Inc. 的注册商标或商标。Grand Theft Auto 和 Grand Theft Auto VI 是 Take-Two Interactive Software, Inc. 的商标。KELOAR 是独立零售商，与 Sony Interactive Entertainment 或 Rockstar Games 无关联，亦未获其赞助或认可。产品场景图仅供示意。']
  };
  // Textes générés par le script (stock, compte à rebours, messages)
  const DYN = {
    stock: { en: 'Only {n} left in stock', fr: 'Plus que {n} en stock', es: 'Solo quedan {n} en stock', ar: 'تبقى {n} فقط في المخزون', zh: '仅剩 {n} 台' },
    stockShort: { en: 'Only {n} left, ends Dec 25', fr: 'Plus que {n}, fin le 25 déc.', es: 'Solo quedan {n}, termina el 25 dic.', ar: 'تبقى {n} فقط، ينتهي 25 ديسمبر', zh: '仅剩 {n} 台，12月25日截止' },
    soldout: { en: 'Sold out', fr: 'Épuisé', es: 'Agotado', ar: 'نفدت الكمية', zh: '已售罄' },
    cd: { en: ' · {d}d {h}h {m}m left', fr: ' · {d} j {h} h {m} min restants', es: ' · quedan {d} d {h} h {m} min', ar: ' · متبقٍ {d} يوم {h} س {m} د', zh: ' · 剩余 {d} 天 {h} 小时 {m} 分' },
    noteSoon: { en: 'Online checkout opens very soon. Write to info@keloar.com to be notified.', fr: 'Le paiement en ligne ouvre très bientôt. Écrivez à info@keloar.com pour être prévenu.', es: 'El pago en línea abrirá muy pronto. Escríbenos a info@keloar.com para recibir un aviso.', ar: 'سيتوفر الدفع عبر الإنترنت قريبًا جدًا. راسلنا على info@keloar.com ليصلك إشعار.', zh: '在线结账即将开放。请发送邮件至 info@keloar.com，我们会通知您。' },
    noteSold: { en: 'This bundle is sold out. Write to info@keloar.com to hear about the next restock.', fr: 'Ce pack est épuisé. Écrivez à info@keloar.com pour être prévenu du prochain réassort.', es: 'Este pack está agotado. Escríbenos a info@keloar.com para saber cuándo vuelve.', ar: 'نفدت هذه الباقة. راسلنا على info@keloar.com لنخبرك عند توفرها مجددًا.', zh: '该套装已售罄。请发送邮件至 info@keloar.com，补货时我们会通知您。' }
  };
  let lang = 'en';
  window.KT = (k, v = {}) => (DYN[k][lang] || DYN[k].en).replace(/\{(\w+)\}/g, (_, x) => String(v[x]));
  const SKIP = 'script,style,svg,[data-notr],[data-stock],[data-stock-tick],[data-stock-short],[data-cdbar],#note,[data-timer] b';
  let nodes = null;
  const collect = () => {
    const out = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) {
      const p = n.parentElement;
      const key = n.nodeValue.trim();
      if (!key || !p || !D[key] || p.closest(SKIP)) continue;
      out.push([n, n.nodeValue, key]);
    }
    return out;
  };
  const btn = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');
  const cur = document.getElementById('langCur');
  const apply = l => {
    lang = LANGS.includes(l) ? l : 'en';
    if (!nodes) nodes = collect();
    for (const [n, orig, key] of nodes) {
      const tr = lang === 'en' ? key : (D[key][COL[lang]] || key);
      n.nodeValue = orig.replace(key, () => tr);
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (cur) cur.textContent = LABEL[lang];
    if (menu) for (const b of menu.querySelectorAll('button')) b.setAttribute('aria-current', String(b.dataset.lang === lang));
    try { localStorage.setItem('keloar-lang', lang); } catch (e) { /* stockage indisponible */ }
    if (window.KRender) window.KRender();
  };
  const close = () => { if (menu) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } };
  if (btn && menu) {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) { const c = menu.querySelector('[aria-current="true"]') || menu.querySelector('button'); c.focus(); }
    });
    menu.addEventListener('click', e => {
      const b = e.target.closest('button[data-lang]');
      if (!b) return;
      apply(b.dataset.lang);
      close();
      btn.focus();
    });
    document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.lang')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); btn.focus(); } });
  }
  let start = 'en';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('keloar-lang');
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    start = LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : LANGS.includes(nav) ? nav : 'en';
  } catch (e) { start = 'en'; }
  apply(start);
})();
