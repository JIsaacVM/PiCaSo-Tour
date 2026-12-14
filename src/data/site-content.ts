export type Lang = 'es' | 'en' | 'fr' | 'jp';

export type LocalizedText = Record<Lang, string>;

const txt = (es: string, en: string, fr: string, jp: string): LocalizedText => ({
	es,
	en,
	fr,
	jp,
});

/**
 * Textos institutionales y de la nueva sección "Compromisos".
 * Estas entradas se fusionan después de las traducciones del Google Sheet para
 * que las correcciones del cliente siempre tengan prioridad sobre la hoja.
 */
export const siteTranslations: Record<string, LocalizedText> = {
	'nav-compromisos': txt(
		'Compromisos',
		'Commitments',
		'Engagements',
		'コミットメント',
	),

	'hero-title-1': txt(
		'Descubre la verdadera identidad de la',
		'Discover the true identity of the',
		'Découvrez la véritable identité de la',
		'真のアイデンティティを発見する',
	),
	'hero-title-2': txt(
		'Perla del Bajío',
		'Pearl of the Bajío',
		'Perle du Bajío',
		'バヒオの真珠',
	),
	'hero-desc': txt(
		'Experiencias turísticas vivenciales únicas que valorizan el patrimonio cultural, natural y productivo emblemático de León y sus alrededores.',
		'Unique experiential tourism experiences that value the emblematic cultural, natural and productive heritage of León and its surroundings.',
		'Des expériences touristiques vivantes et uniques qui valorisent le patrimoine culturel, naturel et productif emblématique de León et de ses environs.',
		'レオンとその周辺の象徴的な文化・自然・生産遺産を価値あるものにする、唯一無二の体験型観光。',
	),

	'history-p1': txt(
		'**Fundado en 2014**, PiCaSo Tours nació para operar el famoso recorrido turístico de identidad local “Ruta PiCaSo” en los lugares más representativos del sector Piel-Calzado-Sombrero. Hemos recibido a **más de 10,000 visitantes nacionales e internacionales**.',
		'**Founded in 2014**, PiCaSo Tours was created to operate the famous “Ruta PiCaSo” local identity tour through the most representative places of the Leather–Footwear–Hat sector. We have welcomed **more than 10,000 national and international visitors**.',
		'**Fondé en 2014**, PiCaSo Tours est né pour exploiter le célèbre circuit d’identité locale « Ruta PiCaSo » dans les lieux les plus représentatifs du secteur Cuir-Chaussure-Chapeau. Nous avons accueilli **plus de 10 000 visiteurs nationaux et internationaux**.',
		'**2014年に設立**されたPiCaSo Toursは、革・靴・帽子分野の最も代表的な場所で有名な地域アイデンティティツアー「Ruta PiCaSo」を運営するために生まれました。これまでに**1万人以上の国内外の訪問者**をお迎えしています。',
	),
	'history-p2': txt(
		'**Galardonados** con el Premio Estatal (2014) a la Idea Innovadora y con el Premio Nacional (2016) a la Diversificación del Producto Turístico Mexicano en la categoría Turismo cultural y **certificados por Biosphere Responsible Tourism y Marca Gto**.',
		'**Awarded** the State Prize (2014) for Innovative Idea and the National Prize (2016) for Diversification of the Mexican Tourism Product in the Cultural Tourism category, and **certified by Biosphere Responsible Tourism and Marca Gto**.',
		'**Récompensé** par le Prix d’État (2014) de l’Idée innovante et le Prix national (2016) de la Diversification du produit touristique mexicain dans la catégorie Tourisme culturel, et **certifié par Biosphere Responsible Tourism et Marca Gto**.',
		'**2014年の州知事賞**（革新的アイデア部門）と**2016年の全国賞**（メキシコ観光商品多様化部門・文化観光カテゴリー）を受賞し、**Biosphere Responsible TourismおよびMarca Gtoの認証**を取得しています。',
	),
	'mission-desc': txt(
		'Ofrecer experiencias turísticas vivenciales que valoricen el patrimonio cultural, natural y productivo de León y sus alrededores, con un enfoque sustentable y regenerativo, en colaboración con actores de identidad local.',
		'To offer experiential tourism experiences that value the cultural, natural and productive heritage of León and its surroundings, with a sustainable and regenerative approach, in collaboration with local identity stakeholders.',
		'Offrir des expériences touristiques vivantes qui valorisent le patrimoine culturel, naturel et productif de León et de ses environs, dans une approche durable et régénérative, en collaboration avec les acteurs de l’identité locale.',
		'レオンとその周辺の文化・自然・生産遺産を、持続可能で再生的なアプローチで地域アイデンティティの関係者と協力しながら価値あるものにする体験型観光を提供します。',
	),
	'vision-desc': txt(
		'Para 2030, ser un tour operador receptivo de referencia internacional en turismo experiencial, sustentable y regenerativo en el Bajío, con la identidad de la piel, el calzado y el sombrero como sello distintivo.',
		'By 2030, to be a leading receptive tour operator in international experiential, sustainable and regenerative tourism in the Bajío, with the identity of leather, footwear and hats as our hallmark.',
		'D’ici 2030, devenir un tour-opérateur réceptif de référence internationale pour le tourisme expérientiel, durable et régénératif dans le Bajío, avec l’identité du cuir, de la chaussure et du chapeau comme signature.',
		'2030年までに、革・靴・帽子のアイデンティティを象徴とするバヒオ地域の体験型・持続可能・再生型観光において、国際的に参照される受入旅行業者となることを目指します。',
	),
	'values-list': txt(
		'Pasión, Innovación, Cultura, Arte, Sustentabilidad, Orgullo, Regeneración y Colaboración local.',
		'Passion, Innovation, Culture, Art, Sustainability, Pride, Regeneration and Local Collaboration.',
		'Passion, Innovation, Culture, Art, Durabilité, Fierté, Régénération et Collaboration locale.',
		'情熱、革新、文化、芸術、持続可能性、誇り、再生、地域協力。',
	),

	'commit-badge': txt(
		'Turismo regenerativo',
		'Regenerative tourism',
		'Tourisme régénératif',
		'再生型観光',
	),
	'commit-title': txt(
		'Viajar para dejar una huella positiva',
		'Travel to leave a positive footprint',
		'Voyager pour laisser une empreinte positive',
		'正の足跡を残す旅',
	),
	'commit-intro': txt(
		'En PiCaSo Tours nos comprometemos a diseñar experiencias turísticas sostenibles y regenerativas. Queremos que cada recorrido cuide lo que hace único a cada destino y contribuya al bienestar de su gente y su naturaleza.',
		'At PiCaSo Tours we are committed to designing sustainable and regenerative tourism experiences. We want every journey to care for what makes each destination unique and to contribute to the well-being of its people and nature.',
		'Chez PiCaSo Tours, nous nous engageons à concevoir des expériences touristiques durables et régénératives. Nous voulons que chaque parcours préserve ce qui rend chaque destination unique et contribue au bien-être de sa population et de sa nature.',
		'PiCaSo Toursでは、持続可能で再生的な観光体験を設計することをお約束します。すべての旅が、各目的地を唯一無二にするものを守り、人々と自然の幸福に貢献することを目指します。',
	),
	'commit-1-title': txt(
		'Resaltar la identidad local',
		'Highlight local identity',
		'Mettre en valeur l’identité locale',
		'地域のアイデンティティを際立たせる',
	),
	'commit-1-desc': txt(
		'Diseñamos experiencias que buscan dar valor a la historia, la cultura, los oficios y el saber hacer que distinguen a cada destino.',
		'We design experiences that seek to value the history, culture, crafts and know-how that distinguish each destination.',
		'Nous concevons des expériences qui cherchent à valoriser l’histoire, la culture, les métiers et le savoir-faire qui distinguent chaque destination.',
		'各目的地を特徴づける歴史、文化、職人技、知恵を価値あるものにする体験を設計します。',
	),
	'commit-2-title': txt(
		'Preservar el entorno natural',
		'Preserve the natural environment',
		'Préserver l’environnement naturel',
		'自然環境を守る',
	),
	'commit-2-desc': txt(
		'Nos comprometemos a promover el respeto por la naturaleza y a trabajar para reducir los impactos negativos de nuestras actividades.',
		'We are committed to promoting respect for nature and working to reduce the negative impacts of our activities.',
		'Nous nous engageons à promouvoir le respect de la nature et à réduire les impacts négatifs de nos activités.',
		'自然を尊重し、私たちの活動による悪影響を減らすよう努めます。',
	),
	'commit-3-title': txt(
		'Fomentar las compras locales',
		'Foster local purchases',
		'Favoriser les achats locaux',
		'地元での購入を促す',
	),
	'commit-3-desc': txt(
		'Buscamos impulsar el consumo de productos y servicios locales, para favorecer a productores, artesanos y negocios de los destinos.',
		'We seek to boost the consumption of local products and services, supporting producers, artisans and businesses in the destinations.',
		'Nous cherchons à dynamiser la consommation de produits et services locaux, pour soutenir les producteurs, artisans et commerces des destinations.',
		'生産者、職人、地元事業者を支援するため、地元の製品とサービスの利用を促進します。',
	),
	'commit-4-title': txt(
		'Empoderar a las comunidades',
		'Empower communities',
		'Autonomiser les communautés',
		'地域コミュニティをエンパワーする',
	),
	'commit-4-desc': txt(
		'Queremos fortalecer la participación de las comunidades locales y abrir oportunidades para que compartan sus conocimientos y se beneficien del turismo.',
		'We want to strengthen the participation of local communities and open opportunities for them to share their knowledge and benefit from tourism.',
		'Nous voulons renforcer la participation des communautés locales et ouvrir des opportunités pour qu’elles partagent leurs connaissances et bénéficient du tourisme.',
		'地域コミュニティの参加を強化し、知識を共有し観光から恩恵を受ける機会を開きます。',
	),
	'commit-5-title': txt(
		'Mejorar los ecosistemas',
		'Improve ecosystems',
		'Améliorer les écosystèmes',
		'生態系を改善する',
	),
	'commit-5-desc': txt(
		'Aspiramos a ir más allá de la conservación, contribuyendo a la recuperación y mejora de los ecosistemas.',
		'We aim to go beyond conservation, contributing to the recovery and improvement of ecosystems.',
		'Nous aspirons à aller au-delà de la conservation, en contribuant à la récupération et à l’amélioration des écosystèmes.',
		'保全を超えて、生態系の回復と改善に貢献することを目指します。',
	),
	'commit-close': txt(
		'Construyamos juntos un turismo sostenible y regenerativo. Tú también puedes participar: respeta y mejora los lugares que visitas, valora el trabajo de quienes te reciben y elige productos locales.',
		'Let’s build sustainable and regenerative tourism together. You can take part too: respect and improve the places you visit, value the work of those who welcome you, and choose local products.',
		'Construisons ensemble un tourisme durable et régénératif. Vous aussi pouvez participer : respectez et améliorez les lieux que vous visitez, valorisez le travail de ceux qui vous accueillent et choisissez des produits locaux.',
		'持続可能で再生的な観光を一緒に作りましょう。あなたも参加できます。訪れる場所を尊重し改善し、迎えてくれる人々の仕事を価値あるものにし、地元製品を選びましょう。',
	),
	'commit-cta': txt(
		'Conoce nuestras experiencias',
		'Explore our experiences',
		'Découvrez nos expériences',
		'体験を見る',
	),

	// Sección Compromisos: claves nuevas que se controlan desde la pestaña
	// `Textos`. Se mantienen las `commit-*` anteriores como compatibilidad.
	'compromiso-badge': txt(
		'Turismo regenerativo',
		'Regenerative tourism',
		'Tourisme régénératif',
		'再生型観光',
	),
	'compromiso-title': txt(
		'Viajar para dejar una huella positiva',
		'Travel to leave a positive footprint',
		'Voyager pour laisser une empreinte positive',
		'正の足跡を残す旅',
	),
	'compromiso-subtitle': txt(
		'En PiCaSo Tours nos comprometemos a diseñar experiencias turísticas sostenibles y regenerativas. Queremos que cada recorrido cuide lo que hace único a cada destino y contribuya al bienestar de su gente y su naturaleza.',
		'At PiCaSo Tours we are committed to designing sustainable and regenerative tourism experiences. We want every journey to care for what makes each destination unique and to contribute to the well-being of its people and nature.',
		'Chez PiCaSo Tours, nous nous engageons à concevoir des expériences touristiques durables et régénératives. Nous voulons que chaque parcours préserve ce qui rend chaque destination unique et contribue au bien-être de sa population et de sa nature.',
		'PiCaSo Toursでは、持続可能で再生的な観光体験を設計することをお約束します。すべての旅が、各目的地を唯一無二にするものを守り、人々と自然の幸福に貢献することを目指します。',
	),
	'compromiso-1-title': txt(
		'Resaltar la identidad local',
		'Highlight local identity',
		'Mettre en valeur l’identité locale',
		'地域のアイデンティティを際立たせる',
	),
	'compromiso-1-desc': txt(
		'Diseñamos experiencias que buscan dar valor a la historia, la cultura, los oficios y el saber hacer que distinguen a cada destino.',
		'We design experiences that seek to value the history, culture, crafts and know-how that distinguish each destination.',
		'Nous concevons des expériences qui cherchent à valoriser l’histoire, la culture, les métiers et le savoir-faire qui distinguent chaque destination.',
		'各目的地を特徴づける歴史、文化、職人技、知恵を価値あるものにする体験を設計します。',
	),
	'compromiso-2-title': txt(
		'Preservar el entorno natural',
		'Preserve the natural environment',
		'Préserver l’environnement naturel',
		'自然環境を守る',
	),
	'compromiso-2-desc': txt(
		'Nos comprometemos a promover el respeto por la naturaleza y a trabajar para reducir los impactos negativos de nuestras actividades.',
		'We are committed to promoting respect for nature and working to reduce the negative impacts of our activities.',
		'Nous nous engageons à promouvoir le respect de la nature et à réduire les impacts négatifs de nos activités.',
		'自然を尊重し、私たちの活動による悪影響を減らすよう努めます。',
	),
	'compromiso-3-title': txt(
		'Fomentar las compras locales',
		'Foster local purchases',
		'Favoriser les achats locaux',
		'地元での購入を促す',
	),
	'compromiso-3-desc': txt(
		'Buscamos impulsar el consumo de productos y servicios locales, para favorecer a productores, artesanos y negocios de los destinos.',
		'We seek to boost the consumption of local products and services, supporting producers, artisans and businesses in the destinations.',
		'Nous cherchons à dynamiser la consommation de produits et services locaux, pour soutenir les producteurs, artisans et commerces des destinations.',
		'生産者、職人、地元事業者を支援するため、地元の製品とサービスの利用を促進します。',
	),
	'compromiso-4-title': txt(
		'Empoderar a las comunidades',
		'Empower communities',
		'Autonomiser les communautés',
		'地域コミュニティをエンパワーする',
	),
	'compromiso-4-desc': txt(
		'Queremos fortalecer la participación de las comunidades locales y abrir oportunidades para que compartan sus conocimientos y se beneficien del turismo.',
		'We want to strengthen the participation of local communities and open opportunities for them to share their knowledge and benefit from tourism.',
		'Nous voulons renforcer la participation des communautés locales et ouvrir des opportunités pour qu’elles partagent leurs connaissances et bénéficient du tourisme.',
		'地域コミュニティの参加を強化し、知識を共有し観光から恩恵を受ける機会を開きます。',
	),
	'compromiso-5-title': txt(
		'Mejorar los ecosistemas',
		'Improve ecosystems',
		'Améliorer les écosystèmes',
		'生態系を改善する',
	),
	'compromiso-5-desc': txt(
		'Aspiramos a ir más allá de la conservación, contribuyendo a la recuperación y mejora de los ecosistemas.',
		'We aim to go beyond conservation, contributing to the recovery and improvement of ecosystems.',
		'Nous aspirons à aller au-delà de la conservation, en contribuant à la récupération et à l’amélioration des écosystèmes.',
		'保全を超えて、生態系の回復と改善に貢献することを目指します。',
	),
	'compromiso-cta-text': txt(
		'Construyamos juntos un turismo sostenible y regenerativo. Tú también puedes participar: respeta y mejora los lugares que visitas, valora el trabajo de quienes te reciben y elige productos locales.',
		'Let’s build sustainable and regenerative tourism together. You can take part too: respect and improve the places you visit, value the work of those who welcome you, and choose local products.',
		'Construisons ensemble un tourisme durable et régénératif. Vous aussi pouvez participer : respectez et améliorez les lieux que vous visitez, valorisez le travail de ceux qui vous accueillent et choisissez des produits locaux.',
		'持続可能で再生的な観光を一緒に作りましょう。あなたも参加できます。訪れる場所を尊重し改善し、迎えてくれる人々の仕事を価値あるものにし、地元製品を選びましょう。',
	),
	'compromiso-cta-btn': txt(
		'Conoce nuestras experiencias',
		'Explore our experiences',
		'Découvrez nos expériences',
		'体験を見る',
	),
	'compromiso-cta-blog': txt(
		'Conoce nuestro blog',
		'Explore our blog',
		'Découvrez notre blog',
		'ブログを見る',
	),

	// Sección Certificaciones (pestaña `Textos` del Sheet).
	'cert-title': txt('Certificaciones', 'Certifications', 'Certifications', '認証'),
	'cert-subtitle': txt(
		'Avales y reconocimientos que respaldan nuestro trabajo.',
		'Accreditations and awards that support our work.',
		'Accréditations et distinctions qui soutiennent notre travail.',
		'私たちの活動を支える認証と受賞歴。',
	),

	// Valores (ocho píldoras de la sección "Nosotros").
	'valor-1': txt('Pasión', 'Passion', 'Passion', '情熱'),
	'valor-2': txt('Innovación', 'Innovation', 'Innovation', '革新'),
	'valor-3': txt('Cultura', 'Culture', 'Culture', '文化'),
	'valor-4': txt('Arte', 'Art', 'Art', '芸術'),
	'valor-5': txt('Sustentabilidad', 'Sustainability', 'Durabilité', '持続可能性'),
	'valor-6': txt('Orgullo', 'Pride', 'Fierté', '誇り'),
	'valor-7': txt('Regeneración', 'Regeneration', 'Régénération', '再生'),
	'valor-8': txt('Colaboración local', 'Local collaboration', 'Collaboration locale', '地域協力'),

	// CTA de la sección Testimonios/Videos.
	'videos-cta-btn': txt(
		'Ver más en YouTube',
		'Watch more on YouTube',
		'Voir plus sur YouTube',
		'YouTubeでもっと見る',
	),

	// Encabezado de la sección Blog.
	'blog-section-title': txt(
		'Cultura Zapatera',
		'Shoemaking Culture',
		'Culture Cordonnière',
		'靴づくりの文化',
	),
	'blog-section-subtitle': txt(
		'Artículos y curiosidades sobre la industria legendaria de León.',
		'Articles and trivia about the legendary industry of León.',
		'Articles et curiosités sur l’industrie légendaire de León.',
		'レオンの伝説的な産業に関する記事やトリビア。',
	),

	// Dirección del pie (clave nueva; `footer-location` se conserva como alias).
	'footer-address': txt(
		'Ubicación: Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 León, Gto., México',
		'Location: Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 León, Guanajuato, Mexico',
		'Adresse : Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 León, Gto., Mexique',
		'所在地：Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 レオン、グアナファト、メキシコ',
	),

	// Sellos de confianza (visibles en la home).
	'trust-1': txt(
		'Biosphere Responsible Tourism',
		'Biosphere Responsible Tourism',
		'Biosphere Responsible Tourism',
		'Biosphere Responsible Tourism',
	),
	'trust-2': txt('Marca GTO', 'Marca GTO', 'Marca GTO', 'Marca GTO'),
	'trust-3': txt(
		'Premio Nacional de Turismo',
		'National Tourism Award',
		'Prix National du Tourisme',
		'国家観光賞',
	),
	'trust-4': txt(
		'Premio Estatal a la Idea Innovadora',
		'State Award for Innovative Idea',
		'Prix d’État de l’Idée Innovante',
		'州革新的アイデア賞',
	),

	// Textos de interfaz de la ficha de detalle.
	'detail-location': txt(
		'PiCaSo Tours · León, Guanajuato',
		'PiCaSo Tours · León, Guanajuato',
		'PiCaSo Tours · León, Guanajuato',
		'PiCaSo Tours · レオン、グアナファト',
	),
	'tour-placeholder': txt('Tour PiCaSo', 'PiCaSo Tour', 'Tour PiCaSo', 'PiCaSoツアー'),

	'exp-describe': txt('Descubre esta experiencia', 'Discover this experience', 'Découvrez cette expérience', 'この体験を知る'),
	'exp-details': txt('Ver experiencia', 'View experience', 'Voir l’expérience', '体験を見る'),
	'exp-category': txt('Categoría', 'Category', 'Catégorie', 'カテゴリー'),
	'exp-duration': txt('Duración', 'Duration', 'Durée', '所要時間'),
	'exp-duration-tbd': txt('Por definir', 'To be defined', 'À définir', '未定'),
	'exp-price-quote': txt('Cotizar', 'Request a quote', 'Demander un devis', '見積もり依頼'),
	'exp-highlights': txt('Puntos destacados', 'Highlights', 'Points forts', '見どころ'),
	'exp-itinerary': txt('Itinerario', 'Itinerary', 'Itinéraire', '行程'),
	'exp-fichas': txt('Fichas técnicas', 'Technical sheets', 'Fiches techniques', '技術資料'),
	'exp-download': txt('Descargar la ficha técnica', 'Download the technical sheet', 'Télécharger la fiche technique', '技術資料をダウンロード'),
	'tour-download-pdf': txt('Descargar itinerario (PDF)', 'Download itinerary (PDF)', 'Télécharger l’itinéraire (PDF)', '旅程をダウンロード（PDF）'),
	'tour-gallery-title': txt('Galería de la experiencia', 'Experience gallery', 'Galerie de l’expérience', '体験ギャラリー'),
	'tour-gallery-photos': txt('Fotos del tour', 'Tour photos', 'Photos du tour', 'ツアーの写真'),
	'tour-gallery-zoom': txt('Ampliar foto', 'View larger photo', 'Agrandir la photo', '写真を拡大'),
	'tour-gallery-close': txt('Cerrar galería', 'Close gallery', 'Fermer la galerie', 'ギャラリーを閉じる'),
	'exp-book': txt('Reservar por WhatsApp', 'Book on WhatsApp', 'Réserver sur WhatsApp', 'WhatsAppで予約'),
	'exp-back': txt('Volver a experiencias', 'Back to experiences', 'Retour aux expériences', '体験一覧に戻る'),

	// Respaldo local: el HTML siempre nace con contenido real, nunca con "Cargando...".
	'nav-inicio': txt('Inicio', 'Home', 'Accueil', 'ホーム'),
	'nav-nosotros': txt('Quiénes Somos', 'About Us', 'À propos', '私たちについて'),
	'nav-experiencias': txt('Experiencias', 'Experiences', 'Expériences', '体験'),
	'nav-galeria': txt('Galería', 'Gallery', 'Galerie', 'ギャラリー'),
	'nav-testimonios': txt('Testimonios', 'Testimonials', 'Témoignages', '体験談'),
	'nav-blog': txt('Blog', 'Blog', 'Blog', 'ブログ'),
	'btn-book-nav': txt('Reservar', 'Book', 'Réserver', '予約'),
	'btn-book': txt('Reservar', 'Book', 'Réserver', '予約'),
	'footer-rights': txt('Todos los derechos reservados.', 'All rights reserved.', 'Tous droits réservés.', '無断転載を禁じます。'),
	'hero-badge': txt('Turismo con identidad', 'Tourism with identity', 'Tourisme identitaire', 'アイデンティティのある観光'),
	'btn-explore': txt('Explorar experiencias', 'Explore experiences', 'Explorer les expériences', '体験を見る'),
	'history-title': txt('Nuestra Historia', 'Our Story', 'Notre Histoire', '私たちの歴史'),
	'mission-title': txt('Misión', 'Mission', 'Mission', 'ミッション'),
	'vision-title': txt('Visión', 'Vision', 'Vision', 'ビジョン'),
	'values-title': txt('Nuestros Valores', 'Our Values', 'Nos Valeurs', '私たちの価値観'),
	'values-subtitle': txt('El carácter que guía cada recorrido', 'The character that guides every journey', 'Le caractère qui guide chaque parcours', 'すべての旅を導く精神'),
	'exp-title': txt('Experiencias Exclusivas', 'Exclusive Experiences', 'Expériences Exclusives', '特別な体験'),
	'exp-subtitle': txt('Conoce nuestros recorridos temáticos de descubrimiento económico, aventura y turismo regenerativo.', 'Discover our themed routes of economic discovery, adventure and regenerative tourism.', 'Découvrez nos parcours thématiques de découverte économique, d’aventure et de tourisme régénératif.', '経済発見、冒険、再生型観光をテーマにしたツアーをご紹介します。'),
	'exp-details': txt('Ver experiencia', 'View experience', 'Voir l’expérience', '体験を見る'),
	'tour-from': txt('Desde', 'From', 'À partir de', '〜から'),
	'gallery-title': txt('Galería', 'Gallery', 'Galerie', 'ギャラリー'),
	'gallery-subtitle': txt('Momentos y lugares que nos hacen únicos.', 'Moments and places that make us unique.', 'Des moments et des lieux qui nous rendent uniques.', '私たちを唯一無二にする瞬間と場所。'),
	'test-title': txt('Testimonios y Videos', 'Testimonials and Videos', 'Témoignages et Vidéos', '体験談と動画'),
	'test-subtitle': txt('Vive a través de los videos oficiales lo que nuestros visitantes experimentan en la Ruta PiCaSo.', 'Watch our official videos to see what visitors experience on Ruta PiCaSo.', 'Découvrez dans nos vidéos officielles ce que les visiteurs vivent sur la Ruta PiCaSo.', '公式動画で、Ruta PiCaSoでの訪問者の体験をご覧ください。'),
	'btn-youtube': txt('Mira más en YouTube', 'Watch more on YouTube', 'Voir plus sur YouTube', 'YouTubeでもっと見る'),
	'blog-title': txt('Cultura Zapatera', 'Shoemaking Culture', 'Culture Cordonnière', '靴づくりの文化'),
	'blog-subtitle': txt('Artículos y curiosidades sobre la industria legendaria de León.', 'Articles and trivia about the legendary industry of León.', 'Articles et curiosités sur l’industrie légendaire de León.', 'レオンの伝説的な産業に関する記事やトリビア。'),
	'blog-read-more': txt('Ver más', 'Read more', 'Lire la suite', '続きを読む'),
	'blog-close': txt('Cerrar', 'Close', 'Fermer', '閉じる'),

	'trust-stat': txt('+10 años de experiencia y +10,000 visitantes atendidos', '+10 years of experience and +10,000 visitors welcomed', '+10 ans d’expérience et +10 000 visiteurs accueillis', '10年以上の経験と1万人以上の訪問者'),
	'youtube-invite': txt('Suscríbete y vive nuestras rutas en video', 'Subscribe and experience our routes on video', 'Abonnez-vous et vivez nos parcours en vidéo', '登録して、動画でツアーを体験'),

	'reviews-title': txt('Testimonios verificados', 'Verified testimonials', 'Témoignages vérifiés', '確認済みの体験談'),
	'reviews-subtitle': txt('Viajeros que ya vivieron nuestras experiencias', 'Travelers who have already lived our experiences', 'Voyageurs qui ont déjà vécu nos expériences', 'すでに体験された旅行者の声'),
	'reviews-stars': txt('5 de 5 estrellas', '5 out of 5 stars', '5 sur 5 étoiles', '5つ星のうち5'),
	'review-1-name': txt('Mariana G.', 'Mariana G.', 'Mariana G.', 'マリアナ・G'),
	'review-1-place': txt('Ciudad de México, México', 'Mexico City, Mexico', 'Mexico, Mexique', 'メキシコシティ、メキシコ'),
	'review-1-tour': txt('Ruta PiCaSo', 'Ruta PiCaSo', 'Ruta PiCaSo', 'ルータ・ピカソ'),
	'review-1-text': txt('Una experiencia increíble: conocimos talleres que no aparecen en las guías y salimos con outra mirada sobre el cuero y el calzado leonés.', 'An incredible experience: we visited workshops that are not in the guidebooks and left with a new perspective on León leather and footwear.', 'Une expérience incroyable : nous avons découvert des ateliers absents des guides et vu le cuir et la chaussure de León autrement.', 'ガイドブックにない工房を訪れ、レオンの革と靴に対する見方が変わる素晴らしい体験でした。'),
	'review-2-name': txt('James H.', 'James H.', 'James H.', 'ジェームズ・H'),
	'review-2-place': txt('Toronto, Canadá', 'Toronto, Canada', 'Toronto, Canada', 'トロント、カナダ'),
	'review-2-tour': txt('León Bike Tour', 'León Bike Tour', 'León Bike Tour', 'レオン・バイクツアー'),
	'review-2-text': txt('Recorrer la ciudad en bicicleta con guías locales fue el mejor plan. La cebadina final y el taller de marroquinería hicieron el día perfecto.', 'Cycling through the city with local guides was the best plan. The final cebadina and the leather workshop made the day perfect.', 'Parcourir la ville à vélo avec des guides locaux était la meilleure idée. La cebadina finale et l’atelier de maroquinerie ont parfait la journée.', '地元ガイドと自転車で街を巡る最高の一日でした。最後のセバディナと革製品工房が完璧な思い出になりました。'),
	'review-3-name': txt('Camille D.', 'Camille D.', 'Camille D.', 'カミーユ・D'),
	'review-3-place': txt('Lyon, Francia', 'Lyon, France', 'Lyon, France', 'リヨン、フランス'),
	'review-3-tour': txt('Día de Aventura en los Panales', 'Adventure Day at Los Panales', 'Journée d’aventure aux Panales', 'ロス・パナレス冒険の日'),
	'review-3-text': txt('La Sierra de Lobos es impresionante y la atención del equipo fue excelente en todo momento. Una aventura segura, bonita y muy bien organizada.', 'The Sierra de Lobos is stunning and the team’s attention was excellent throughout. A safe, beautiful and very well organised adventure.', 'La Sierra de Lobos est magnifique et l’équipe a été aux petits soins. Une aventure sûre, belle et très bien organisée.', 'シエラ・デ・ロボスは圧巻で、スタッフの対応も終始素晴らしかったです。安全で美しく、よく整理された冒険でした。'),

	'video-title-1': txt('Testimonio de visitantes canadienses de Vancouver', 'Testimonials from Canadian Visitors from Vancouver', 'Témoignage de visiteurs canadiens de Vancouver', 'バンクーバーからのカナダ人訪問者の感想'),
	'video-tag-1': txt('Turismo Internacional', 'International Tourism', 'Tourisme International', '国際観光'),
	'video-title-2': txt('Testimonio de nuestros alegres visitantes de California', 'Testimonials of Joyful Visitors from California', 'Témoignage de nos joyeux visiteurs de Californie', 'カリフォルニアからの訪問者の体験談'),
	'video-tag-2': txt('Ruta PiCaSo', 'PiCaSo Route', 'Route PiCaSo', 'ピカソルート'),
	'video-title-3': txt('Pareja mexicana de Sacramento en la Ruta PiCaSo', 'Mexican Couple from Sacramento on the PiCaSo Route', 'Couple mexicain de Sacramento sur la Route PiCaSo', 'サクラメントからのメキシコ人カップルの体験'),
	'video-tag-3': txt('Testimonios', 'Testimonials', 'Témoignages', '体験談'),
	'video-title-4': txt('Pareja de Tijuana disfrutando la Ruta PiCaSo', 'Happy Couple from Tijuana on the PiCaSo Route', 'Couple de Tijuana sur la Route PiCaSo', 'ティフアナからのカップルのピカソルート体験'),
	'video-tag-4': txt('Turismo Nacional', 'National Tourism', 'Tourisme National', '国内観光'),
	'video-title-5': txt('Visitantes canadienses viviendo el tour en León, Gto.', 'Canadian Visitors Experiencing the Tour in León, Gto', 'Visiteurs canadiens découvrant le tour à León', 'レオンでのツアーを体験したカナダ人観光客'),
	'video-tag-5': txt('Cultura y Tradición', 'Culture & Tradition', 'Culture et Tradition', '文化と伝統'),
	'video-title-6': txt('Visitante de San Diego en el Suppliers Tour', 'Visitor from San Diego on the Suppliers Tour', 'Visiteur de San Diego au Suppliers Tour', 'サンディエゴからのサプライヤーズツアー参加者'),
	'video-tag-6': txt('Suppliers Tour', 'Suppliers Tour', 'Suppliers Tour', 'サプライヤーズツアー'),
	'video-title-7': txt('Estudiantes del Tec de Monterrey en la Ruta PiCaSo', 'Tec de Monterrey Students on the PiCaSo Route', 'Étudiants du Tec de Monterrey sur la Route PiCaSo', 'モンテレイ工科大学の学生による感想'),
	'video-tag-7': txt('Turismo Académico', 'Academic Tourism', 'Tourisme Académique', '学術観光'),
	'video-title-8': txt('Reportaje TV4: Reconextour en Parque Metropolitano', 'TV4 Report: Reconextour at Metropolitan Park', 'Reportage TV4 : Reconextour au Parc Métropolitain', 'TV4特集：メトロポリタン公園でのリコネクツアー'),
	'video-tag-8': txt('Turismo Regenerativo', 'Regenerative Tourism', 'Tourisme Régénératif', '再生型観光'),

	'blog-tag-1': txt('Historia', 'History', 'Histoire', '歴史'),
	'blog-h-1': txt('El origen de la curtiduría en León', 'The origin of tanning in León', 'L’origine du tannage à León', 'レオンにおけるなめし産業の起源'),
	'blog-p-1': txt('Descubre cómo los primeros asentamientos en el Bajío moldearon la capital mundial de la piel y el calzado...', 'Discover how the early settlements in the Bajío shaped the world capital of leather and footwear...', 'Découvrez comment les premiers établissements du Bajío ont façonné la capitale mondiale du cuir et de la chaussure...', 'バヒオの初期の入植地が、どのように世界の革と靴の首都を形作ったのかを発見する…'),
	'blog-full-1': txt('Descubre cómo los primeros asentamientos en el Bajío moldearon la capital mundial de la piel y el calzado. Desde la época colonial, la disponibilidad de ganado y agua en la región propició el desarrollo de técnicas artesanales de curtiduría que se han transmitido de generación en generación, convirtiendo a León en un referente global.', 'Discover how the early settlements in the Bajío shaped the world capital of leather and footwear. Since colonial times, the availability of livestock and water in the region fostered the development of artisanal tanning techniques passed down from generation to generation, turning León into a global benchmark.', 'Découvrez comment les premiers établissements du Bajío ont façonné la capitale mondiale du cuir et de la chaussure. Depuis l’époque coloniale, la disponibilité du bétail et de l’eau dans la région a favorisé le développement de techniques de tannage artisanal transmises de génération en génération, faisant de León une référence mondiale.', 'バヒオの初期の入植地が、どのように世界の革と靴の首都を形作ったのかを発見してください。植民地時代から、この地域の家畜と水の利用可能性が世代から世代へと受け継がれてきた伝統的ななめし技術の発達を促し、レオンを世界的基準へと押し上げました。'),

	'blog-tag-2': txt('Procesos', 'Processes', 'Processus', 'プロセス'),
	'blog-h-2': txt('De la piel al aparado: el arte del zapato', 'From leather to stitching: The art of the shoe', 'De la cuir à la piqûre : L’art de la chaussure', '革から縫製へ：靴づくりの芸術'),
	'blog-p-2': txt('Paso a paso, conoce el meticuloso proceso de fabricar calzado artesanal de calidad de exportación...', 'Step by step, discover the meticulous process of making export-quality artisanal footwear...', 'Étape par étape, découvrez le processus méticuleux de fabrication de chaussures artisanales de qualité d’exportation...', '段階を追って、輸出品質の手工芸靴を作るための緻密なプロセスを学びましょう…'),
	'blog-full-2': txt('Paso a paso, conoce el meticuloso proceso de fabricar calzado artesanal de calidad de exportación. Cada par de zapatos pasa por manos expertas que realizan el corte, desbaste, aparado, montado y acabado con una precisión inigualable, asegurando comodidad, durabilidad y estilo.', 'Step by step, discover the meticulous process of making export-quality artisanal footwear. Each pair of shoes passes through expert hands that perform cutting, skiving, stitching, lasting, and finishing with unmatched precision, ensuring comfort, durability, and style.', 'Étape par étape, découvrez le processus méticuleux de fabrication de chaussures artisanales de qualité d’exportation. Chaque paire de chaussures passe par des mains expertes qui réalisent la coupe, le parage, la piqûre, le montage et la finition avec une précision inégalée, garantissant confort, durabilité et style.', '一歩一歩、輸出品質のハンドメイドシューズを作るための緻密なプロセスを学びましょう。すべての靴は熟練した職人の手を経て、裁断、漉き、縫製、つり込み、仕上げが無類の精度で行われ、快適さ、耐久性、スタイルが保証されます。'),

	'blog-tag-3': txt('Tradición', 'Tradition', 'Tradition', '伝統'),
	'blog-h-3': txt('San Francisco del Rincón: la capital del sombrero', 'San Francisco del Rincón: The hat capital', 'San Francisco del Rincón : la capitale du chapeau', 'サン・フランシスコ・デル・リンコン：帽子の首都'),
	'blog-p-3': txt('Un viaje a San Francisco del Rincón para entender por qué sus sombreros visten a personalidades de todo el mundo...', 'A trip to San Francisco del Rincón to understand why its hats dress personalities from all over the world...', 'Un voyage à San Francisco del Rincón pour comprendre pourquoi ses chapeaux habillent des personnalités du monde entier...', 'サン・フランシスコ・デル・リンコンへの旅で、ここの帽子が世界中の著名人に愛用されている理由を理解する…'),
	'blog-full-3': txt('Un viaje a San Francisco del Rincón para entender por qué sus sombreros visten a personalidades de todo el mundo. Con una tradición centenaria en la elaboración de sombreros de pelo, palma y textiles, este municipio vecino complementa la gran industria de la moda guanajuatense.', 'A trip to San Francisco del Rincón to understand why its hats dress personalities from all over the world. With a century-old tradition in the manufacture of hair, palm, and textile hats, this neighboring municipality complements Guanajuato’s great fashion industry.', 'Un voyage à San Francisco del Rincón pour comprendre pourquoi ses chapeaux habillent des personnalités du monde entier. Avec une tradition centenaire dans la fabrication de chapeaux en poil, en paille et en textile, cette municipalité voisine complète la grande industrie de la mode de Guanajuato.', 'サン・フランシスコ・デル・リンコンへの旅を通して、ここの帽子が世界中の著名人に愛用されている理由を理解しましょう。毛、パーム、テキスタイル素材の帽子作りにおける1世紀の伝統を持つこの隣接自治体は、グアナファトの偉大なファッション産業を補完しています。'),

	'blog-tag-4': txt('Sabores', 'Flavors', 'Saveurs', '味'),
	'blog-h-4': txt('La cebadina: el sabor que identifica a León', 'Cebadina: The flavor that identifies León', 'La cebadina : la saveur qui identifie León', 'セバディナ：レオンを象徴する味'),
	'blog-p-4': txt('Entre guacamayas, nieves de garrafa y el tradicional puesto de la plaza, la cebadina es mucho más que una bebida...', 'Among guacamayas, garrafa ice creams and the traditional market stall, cebadina is much more than a drink...', 'Parmi les guacamayas, les glaces garrafa et le stand traditionnel de la place, la cebadina est bien plus qu’une boisson...', 'グアカマヤ、ガラファ氷、広場の伝統的な屋台の中で、セバディナは単なる飲み物ではありません…'),
	'blog-full-4': txt('Entre guacamayas, nieves de garrafa y el tradicional puesto de la plaza, la cebadina es mucho más que una bebida. Se prepara con agua de cebada, canela y azúcar, y se sirve con una cucharita de paleta de madera. Es el final obligado de un recorrido por el centro histórico y una de las formas más sencillas y auténticas de conocer el carácter leonés.', 'Among guacamayas, garrafa ice creams and the traditional market stall, cebadina is much more than a drink. It is made with barley water, cinnamon and sugar, and served with a little wooden paddle spoon. It is the essential finale to a walk through the historic center and one of the simplest, most authentic ways to discover the León character.', 'Parmi les guacamayas, les glaces garrafa et le stand traditionnel de la place, la cebadina est bien plus qu’une boisson. Elle se prépare avec de l’eau d’orge, de la cannelle et du sucre, et se sert avec une petite cuillère en bois. C’est la conclusion incontournable d’un parcours dans le centre historique et l’une des façons les plus simples et authentiques de découvrir le caractère de León.', 'グアカマヤ、ガラファ氷、広場の伝統的な屋台の中で、セバディナは単なる飲み物ではありません。大麦水、シナモン、砂糖で作り、小さな木のスプーンで提供されます。歴史地区を歩く後の欠かせない締めくくりであり、レオンの気質を知る最もシンプルで本格的な方法のひとつです。'),

	'blog-tag-5': txt('Tradiciones', 'Traditions', 'Traditions', '伝統'),
	'blog-h-5': txt('SAPICA y la Feria Estatal de León', 'SAPICA and the León State Fair', 'SAPICA et la Foire d’État de León', 'サピカとレオン州立フェア'),
	'blog-p-5': txt('El impacto económico y cultural de la exposición de calzado más importante de América Latina...', 'The economic and cultural impact of the most important footwear exhibition in Latin America...', 'L’impact économique et culturel de la plus importante exposition de chaussures d’Amérique latine...', 'ラテンアメリカで最も重要な靴の展示会がもたらす経済的・文化的影響…'),
	'blog-full-5': txt('El impacto económico y cultural de la exposición de calzado más importante de América Latina. Año con año, SAPICA y la Feria Estatal de León reúnen a miles de compradores, diseñadores y turistas para celebrar con orgullo la identidad zapatera.', 'The economic and cultural impact of the most important footwear exhibition in Latin America. Year after year, SAPICA and the León State Fair bring together thousands of buyers, designers, and tourists to proudly celebrate the shoemaking identity.', 'L’impact économique et culturel de la plus importante exposition de chaussures d’Amérique latine. Année après année, SAPICA et la foire d’État de León réunissent des milliers d’acheteurs, de concepteurs et de touristes pour célébrer fièrement l’identité cordonnière.', 'ラテンアメリカで最も重要な靴展示会がもたらす経済的および文化的影響。毎年、サピカ（SAPICA）とレオン州立フェアには何千ものバイヤー、デザイナー、観光客が集まり、誇りを持って靴職人のアイデンティティを祝います。'),

	'blog-tag-6': txt('Innovación', 'Innovation', 'Innovation', 'イノベーション'),
	'blog-h-6': txt('Marroquinería moderna: nuevos horizontes', 'Modern leather goods: New horizons', 'Maroquinerie moderne : Nouveaux horizons', '近代革製品：新たな地平線'),
	'blog-p-6': txt('Bolsos, chamarras y accesorios que redefinen el uso de la piel con técnicas vanguardistas y diseño sustentable...', 'Bags, jackets, and accessories that redefine the use of leather with avant-garde techniques and sustainable design...', 'Sacs, vestes et accessoires qui redéfinissent l’utilisation du cuir avec des techniques d’avant-garde et un design durable...', '最先端の技術と持続可能なデザインで革の用途を再定義するバッグ、ジャケット、アクセサリー…'),
	'blog-full-6': txt('Bolsos, chamarras y accesorios que redefinen el uso de la piel con técnicas vanguardistas y diseño sustentable. Los artesanos y diseñadores locales están integrando procesos ecológicos y tecnologías avanzadas sin perder la esencia artesanal que los caracteriza.', 'Bags, jackets, and accessories that redefine the use of leather with avant-garde techniques and sustainable design. Local artisans and designers are integrating ecological processes and advanced technologies without losing the artisanal essence that characterizes them.', 'Sacs, vestes et accessoires qui redéfinissent l’utilisation du cuir avec des techniques d’avant-garde et un design durable. Les artisans et créateurs locaux intègrent des processus écologiques et des technologies de pointe sans perdre l’essence artisanale qui les caractérise.', '最先端技術とサステナブルなデザインで革の用途を再定義するバッグ、ジャケット、アクセサリー。地元の職人やデザイナーたちは、特徴である手仕事の本質を失うことなく、生態学的プロセスや先進技術を統合しています。'),

	'footer-hours': txt('Horario: lunes a viernes 9:00–18:00 h · sábados 9:00–14:00 h', 'Hours: Monday to Friday 9:00–18:00 · Saturday 9:00–14:00', 'Horaires : lundi–vendredi 9 h–18 h · samedi 9 h–14 h', '営業時間：月〜金 9:00–18:00／土 9:00–14:00'),
	'footer-location': txt('Ubicación: Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 León, Gto., México', 'Location: Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 León, Guanajuato, Mexico', 'Adresse : Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 León, Gto., Mexique', '所在地：Pedregal de las Cruces 438, Col. Anturios, C.P. 37289 レオン、グアナファト、メキシコ'),
	'footer-phone': txt('Teléfono y WhatsApp: 477 166 8537', 'Phone and WhatsApp: 477 166 8537', 'Téléphone et WhatsApp : 477 166 8537', '電話・WhatsApp：477 166 8537'),
	'footer-legal-label': txt('Enlaces legales', 'Legal links', 'Liens légaux', '法的リンク'),
	'footer-privacy': txt('Aviso de Privacidad', 'Privacy Notice', 'Avis de confidentialité', 'プライバシー通知'),
	'footer-terms': txt('Términos de Reserva', 'Booking Terms', 'Conditions de réservation', '予約規約'),
	// Crédito de desarrollo (opcional): se administra desde `Textos`.
	'footer-dev-text': txt(
		'Desarrollado por zac-dev',
		'Developed by zac-dev',
		'Développé par zac-dev',
		'zac-dev による開発',
	),
	'footer-dev-url': txt(
		'https://github.com/JIsaacVM',
		'https://github.com/JIsaacVM',
		'https://github.com/JIsaacVM',
		'https://github.com/JIsaacVM',
	),

	'legal-privacy-title': txt('Aviso de Privacidad', 'Privacy Notice', 'Avis de confidentialité', 'プライバシー通知'),
	'legal-privacy-lead': txt('PiCaSo Tours respeta tu privacidad y protege la información que nos compartes al reservar una experiencia o contactarnos.', 'PiCaSo Tours respects your privacy and protects the information you share when booking an experience or contacting us.', 'PiCaSo Tours respecte votre vie privée et protège les informations que vous partagez lors d’une réservation ou d’un contact.', 'PiCaSo Toursはプライバシーを尊重し、体験の予約やお問い合わせ時に共有される情報を保護します。'),
	'legal-privacy-text': txt('Los datos que recibimos se usan únicamente para gestionar reservas, responder consultas y mejorar tu experiencia. No los vendemos ni los compartimos con terceros ajenos a la operación turística. Puedes solicitar acceso, corrección o eliminación de tu información escribiéndonos por WhatsApp al 477 166 8537.', 'The data we receive is used only to manage bookings, answer inquiries and improve your experience. We do not sell it or share it with third parties outside the tourism operation. You may request access, correction or deletion of your information by WhatsApp at 477 166 8537.', 'Les données reçues servent uniquement à gérer les réservations, répondre aux demandes et améliorer votre expérience. Nous ne les vendons pas et ne les partageons pas avec des tiers étrangers à l’opération touristique. Vous pouvez demander l’accès, la correction ou la suppression de vos informations par WhatsApp au 477 166 8537.', '受け取った情報は、予約管理、お問い合わせへの対応、体験の改善のみに使用します。販売したり、観光業務に関係しない第三者と共有したりすることはありません。WhatsApp（477 166 8537）までご連絡いただければ、情報のアクセス、修正、削除をご請求いただけます。'),
	'legal-terms-title': txt('Términos de Reserva', 'Booking Terms', 'Conditions de réservation', '予約規約'),
	'legal-terms-lead': txt('Al reservar con PiCaSo Tours aceptas las condiciones básicas de operación de nuestras experiencias.', 'When booking with PiCaSo Tours you accept the basic operating conditions of our experiences.', 'En réservant avec PiCaSo Tours, vous acceptez les conditions de base d’exploitation de nos expériences.', 'PiCaSo Toursを予約された場合、体験の基本的な運営条件に同意したものとみなされます。'),
	'legal-terms-text': txt('Las reservas se confirman por WhatsApp y dependen de disponibilidad. Las cancelaciones con más de 48 horas de anticipación no generan cargo; las cancelaciones tardías pueden sujetarse a los costos ya comprometidos con proveedores. Los itinerarios pueden ajustarse por condiciones climáticas o de seguridad, priorizando siempre el bienestar de los visitantes y las comunidades locales.', 'Bookings are confirmed by WhatsApp and are subject to availability. Cancellations made more than 48 hours in advance incur no charge; late cancellations may be subject to costs already committed to suppliers. Itineraries may be adjusted due to weather or safety conditions, always prioritizing the well-being of visitors and local communities.', 'Les réservations sont confirmées par WhatsApp et dépendent des disponibilités. Les annulations plus de 48 heures à l’avance ne génèrent aucun frais ; les annulations tardives peuvent être soumises à des coûts déjà engagés auprès des fournisseurs. Les itinéraires peuvent être ajustés pour raisons climatiques ou de sécurité, en priorisant toujours le bien-être des visiteurs et des communautés locales.', '予約はWhatsAppで確認され、空き状況に依存します。48時間前までのキャンセルは無料ですが、直近のキャンセル場合は既に支払った仕入れ費用が発生する場合があります。天候や安全上の理由で行程を変更する場合がありますが、訪問者と地域コミュニティの安全を常に最優先します。'),

	// Enlaces y contenido legal administrables desde la pestaña `Textos`.
	// Si `legal-*-url` llega con un enlace de Drive, se usa su vista previa;
	// si está vacío, el pie enlaza a la página local y esta usa
	// `legal-*-content` o, en su defecto, el texto/PDF de respaldo.
	'legal-privacy-url': txt('', '', '', ''),
	'legal-privacy-content': txt('', '', '', ''),
	'legal-terms-url': txt('', '', '', ''),
	'legal-terms-content': txt('', '', '', ''),
	'legal-open-pdf': txt('Abrir PDF', 'Open PDF', 'Ouvrir le PDF', 'PDFを開く'),
	'legal-download-pdf': txt(
		'Descargar versión PDF',
		'Download PDF version',
		'Télécharger la version PDF',
		'PDF版をダウンロード',
	),
};

const numberedKeys = (prefix: string, count = 6): string[] =>
	Array.from({ length: count }, (_, index) => `${prefix}${index + 1}`);

/** Claves presentes en el navbar y el pie en todas las páginas. */
export const commonI18nKeys: string[] = [
	'nav-inicio',
	'nav-nosotros',
	'nav-compromisos',
	'nav-experiencias',
	'nav-galeria',
	'nav-testimonios',
	'nav-blog',
	'btn-book-nav',
	'footer-rights',
	'footer-hours',
	'footer-address',
	'footer-phone',
	'footer-legal-label',
	'footer-privacy',
	'footer-terms',
	'footer-dev-text',
	'footer-dev-url',
	'legal-privacy-url',
	'legal-terms-url',
	'values-list',
];

export const commitmentsI18nKeys: string[] = [
	...commonI18nKeys,
	'compromiso-badge',
	'compromiso-title',
	'compromiso-subtitle',
	'compromiso-cta-text',
	'compromiso-cta-btn',
	'compromiso-cta-blog',
	...Array.from({ length: 5 }, (_, index) => [
		`compromiso-${index + 1}-title`,
		`compromiso-${index + 1}-desc`,
	]).flat(),
	...Array.from({ length: 8 }, (_, index) => `valor-${index + 1}`),
	...Array.from({ length: 4 }, (_, index) => `trust-${index + 1}`),
];

export const homeI18nKeys: string[] = [
	...commonI18nKeys,
	'hero-badge',
	'hero-title-1',
	'hero-title-2',
	'hero-desc',
	'btn-explore',
	'history-title',
	'history-p1',
	'history-p2',
	'mission-title',
	'mission-desc',
	'vision-title',
	'vision-desc',
	'values-title',
	'values-subtitle',
	'exp-title',
	'exp-subtitle',
	'exp-details',
	'tour-download-pdf',
	'tour-from',
	'btn-book',
	'cert-title',
	'cert-subtitle',
	'gallery-title',
	'gallery-subtitle',
	...numberedKeys('video-title-', 8),
	...numberedKeys('video-tag-', 8),
	...numberedKeys('video-url-', 8),
	...numberedKeys('video-id-', 8),
	'test-title',
	'test-subtitle',
	'videos-cta-btn',
	'blog-section-title',
	'blog-section-subtitle',
	'blog-read-more',
	'blog-close',
	...numberedKeys('blog-tag-'),
	...numberedKeys('blog-h-'),
	...numberedKeys('blog-p-'),
	...numberedKeys('blog-full-'),
	...numberedKeys('blog-img-'),
	...commitmentsI18nKeys,
	'tour-placeholder',
	'trust-stat',
	'youtube-invite',
	'reviews-title',
	'reviews-subtitle',
	'reviews-stars',
	...Array.from({ length: 3 }, (_, index) => [
		`review-${index + 1}-name`,
		`review-${index + 1}-place`,
		`review-${index + 1}-tour`,
		`review-${index + 1}-text`,
	]).flat(),
];

export const experienceI18nKeys: string[] = [
	...commonI18nKeys,
	'exp-back',
	'exp-describe',
	'exp-fichas',
	'exp-download',
	'tour-download-pdf',
	'tour-gallery-title',
	'tour-gallery-photos',
	'tour-gallery-zoom',
	'tour-gallery-close',
	'exp-highlights',
	'exp-itinerary',
	'exp-duration',
	'exp-duration-tbd',
	'exp-price-quote',
	'exp-category',
	'exp-book',
	'tour-from',
	'detail-location',
];

export const legalI18nKeys: string[] = [
	...commonI18nKeys,
	'legal-privacy-title',
	'legal-privacy-lead',
	'legal-privacy-text',
	'legal-privacy-content',
	'legal-terms-title',
	'legal-terms-lead',
	'legal-terms-text',
	'legal-terms-content',
	'legal-open-pdf',
	'legal-download-pdf',
];

/** La hoja de cálculo manda: sus traducciones sobrescriben los textos locales. */
export function mergeTranslations(
	sheetTranslations: Record<string, any> | undefined,
): Record<string, LocalizedText> {
	return { ...siteTranslations, ...(sheetTranslations ?? {}) };
}
