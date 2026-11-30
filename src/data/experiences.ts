import type { LocalizedText } from './site-content';

const t = (es: string, en: string, fr: string, jp: string): LocalizedText => ({
	es,
	en,
	fr,
	jp,
});

export interface FichaTecnica {
	label: LocalizedText;
	href: string;
	fileName: string;
}

export interface Experience {
	id: number;
	slug: string;
	titulo: LocalizedText;
	categoria: LocalizedText;
	descripcion: LocalizedText;
	highlights: LocalizedText[];
	itinerario: LocalizedText[];
	fichas: FichaTecnica[];
}

const ficha = (
	label: LocalizedText,
	fileName: string,
	labelEn?: string,
	labelFr?: string,
	labelJp?: string,
): FichaTecnica => ({
	label: labelEn ? t(label.es, labelEn, labelFr ?? labelEn, labelJp ?? labelEn) : label,
	href: `/fichas/${fileName}`,
	fileName,
});

const downloadLabel = t(
	'Descargar ficha técnica',
	'Download technical sheet',
	'Télécharger la fiche technique',
	'技術資料をダウンロード',
);

export const experiences: Experience[] = [
	{
		id: 1,
		slug: 'ruta-picasso',
		titulo: t('Ruta PiCaSo', 'Ruta PiCaSo', 'Ruta PiCaSo', 'ルータ・ピカソ'),
		categoria: t(
			'Turismo cultural',
			'Cultural tourism',
			'Tourisme culturel',
			'文化観光',
		),
		descripcion: t(
			'Conoce el corazón de la industria leonesa. Visita desde una curtiduría tradicional hasta los talleres de marroquinería más exclusivas así como fábricas renombradas de calzado y/o de sombreros, sin olvidar descubrir la historia de este legendario sector de la Perla del Bajío.',
			'Get to know the heart of León’s industry. Visit everything from a traditional tannery to the most exclusive leather goods workshops, as well as renowned footwear and/or hat factories, without forgetting to discover the history of this legendary sector of the Pearl of the Bajío.',
			'Découvrez le cœur de l’industrie léonaise. Visitez une tannerie traditionnelle, les ateliers de maroquinerie les plus exclusifs ainsi que des manufactures renommées de chaussures et/ou de chapeaux, sans oublier l’histoire de ce secteur légendaire de la Perle du Bajío.',
			'レオン産業の中心を知る。伝統的ななめし工場から最上級の革製品工房、有名な靴・帽子工場までを訪れ、バヒオの真珠を象徴するこの伝説的産業の歴史も発見します。',
		),
		highlights: [
			t('Curtiduría tradicional', 'Traditional tannery', 'Tannerie traditionnelle', '伝統的ななめし工場'),
			t('Talleres de marroquinería exclusivos', 'Exclusive leather goods workshops', 'Ateliers de maroquinerie exclusifs', '高級革製品工房'),
			t('Fábricas de calzado y sombreros', 'Footwear and hat factories', 'Manufactures de chaussures et chapeaux', '靴・帽子工場'),
			t('Historia del sector Piel-Calzado-Sombrero', 'History of the Leather–Footwear–Hat sector', 'Histoire du secteur Cuir-Chaussure-Chapeau', '革・靴・帽子産業の歴史'),
		],
		itinerario: [
			t('Recepción e introducción al sector', 'Welcome and introduction to the sector', 'Accueil et introduction au secteur', '受付と産業紹介'),
			t('Visita a la curtiduría tradicional', 'Visit to the traditional tannery', 'Visite de la tannerie traditionnelle', '伝統的ななめし工場の見学'),
			t('Recorrido por talleres y fábricas', 'Tour through workshops and factories', 'Parcours dans les ateliers et manufactures', '工房と工場の見学'),
			t('Cierre con la historia de la Ruta PiCaSo', 'Closing with the story of Ruta PiCaSo', 'Conclusion avec l’histoire de la Ruta PiCaSo', 'ルータ・ピカソの歴史で締めくくり'),
		],
		fichas: [
			ficha(
				t('Opción 1: Ruta de la Piel y del Calzado', 'Option 1: Leather and Footwear Route', 'Option 1 : Parcours du Cuir et de la Chaussure', 'オプション1：革と靴のルート'),
				'ruta-piel-calzado.pdf',
			),
			ficha(
				t('Opción 2: Ruta de la Piel, del Calzado y del Sombrero', 'Option 2: Leather, Footwear and Hat Route', 'Option 2 : Parcours du Cuir, de la Chaussure et du Chapeau', 'オプション2：革・靴・帽子のルート'),
				'ruta-piel-calzado-sombrero.pdf',
			),
			ficha(
				t('Opción 3: Suppliers Tour - Para emprendedores', 'Option 3: Suppliers Tour - For entrepreneurs', 'Option 3 : Suppliers Tour - Pour entrepreneurs', 'オプション3：サプライヤーツアー（起業家向け）'),
				'suppliers-tour-emprendedores.pdf',
			),
		],
	},
	{
		id: 2,
		slug: 'leon-city-tour',
		titulo: t('León City Tour', 'León City Tour', 'León City Tour', 'レオン・シティツアー'),
		categoria: t(
			'Turismo cultural',
			'Cultural tourism',
			'Tourisme culturel',
			'文化観光',
		),
		descripcion: t(
			'Un recorrido cultural que te lleva por los principales íconos de la ciudad: Forum Cultural Gto, Calzada de los Héroes, Arco de la Calzada, Templo Expiatorio, Murales de la plaza Catedral, Plaza Fundadores, Palacio municipal, Barrio de San Juan de Dios. A lo largo del camino se descubren murales, arquitectura emblemática y la historia del cuero y el calzado. El tour culmina con la degustación de la tradicional cebadina.',
			'A cultural route through the city’s main landmarks: Forum Cultural Gto, Calzada de los Héroes, Arco de la Calzada, Templo Expiatorio, the murals of Plaza Catedral, Plaza Fundadores, the Municipal Palace and the San Juan de Dios neighborhood. Along the way you will discover murals, emblematic architecture and the history of leather and footwear. The tour ends with a tasting of the traditional cebadina.',
			'Un parcours culturel à travers les principaux symboles de la ville : Forum Cultural Gto, Calzada de los Héroes, Arco de la Calzada, Templo Expiatorio, les fresques de la Plaza Catedral, Plaza Fundadores, le Palais municipal et le quartier San Juan de Dios. En chemin, vous découvrirez des fresques, une architecture emblématique et l’histoire du cuir et de la chaussure. Le circuit se termine par une dégustation de la traditionnelle cebadina.',
			'Forum Cultural Gto、Calzada de los Héroes、Arco de la Calzada、Templo Expiatorio、大聖堂広場の壁画、Plaza Fundadores、市庁舎、サンフアン・デ・ディオス地区など、街の主要な象徴を巡る文化ツアー。道中では壁画、象徴的な建築、革と靴の歴史を発見します。最後に伝統的なセバディナを味わいます。',
		),
		highlights: [
			t('Forum Cultural Gto y Calzada de los Héroes', 'Forum Cultural Gto and Calzada de los Héroes', 'Forum Cultural Gto et Calzada de los Héroes', 'Forum Cultural Gtoと英雄の並木道'),
			t('Templo Expiatorio y murales de la ciudad', 'Expiatory Temple and city murals', 'Temple Expiatoire et fresques de la ville', '贖罪聖堂と街の壁画'),
			t('Historia del cuero y el calzado', 'History of leather and footwear', 'Histoire du cuir et de la chaussure', '革と靴の歴史'),
			t('Degustación de cebadina', 'Cebadina tasting', 'Dégustation de cebadina', 'セバディナの試飲'),
		],
		itinerario: [
			t('Iconos históricos del centro', 'Historic landmarks of the center', 'Symboles historiques du centre', '中心部の史跡'),
			t('Murales y arquitectura emblemática', 'Murals and emblematic architecture', 'Fresques et architecture emblématique', '壁画と象徴的建築'),
			t('Relato del cuero y el calzado leonés', 'Story of León leather and footwear', 'Récit du cuir et de la chaussure léonaise', 'レオンの革と靴の物語'),
			t('Cebadina final', 'Final cebadina tasting', 'Dégustation finale de cebadina', 'セバディナで締めくくり'),
		],
		fichas: [
			ficha(t('Ficha técnica', 'Technical sheet', 'Fiche technique', '技術資料'), 'leon-city-tour.pdf'),
		],
	},
	{
		id: 3,
		slug: 'leon-bike-tour',
		titulo: t('León Bike Tour', 'León Bike Tour', 'León Bike Tour', 'レオン・バイクツアー'),
		categoria: t(
			'Turismo cultural y deportivo',
			'Cultural and sports tourism',
			'Tourisme culturel et sportif',
			'文化・スポーツ観光',
		),
		descripcion: t(
			'Recorre al ritmo de tu pedal 16 sitios emblemáticos para descubrir el espíritu de León: Parque Explora, el Complejo ferial, Forum Cultural Guanajuato, Puente del Amor, Calzada de los Héroes, Arco de la Calzada, Templo Expiatorio, Teatro Manuel Doblado, Casa Luis Long, Murales de bronce de la Plaza Benedicto XVI, Catedral Nuestra Señora de la Luz, Fuente de los Leoneses, Palacio Municipal, un taller de marroquinería y la plaza tradicional del barrio San Juan de Dios. Al final probarás la “cebadina”, la bebida tradicional leonesa y las famosas nieves de garrafa.',
			'Pedal through 16 emblematic sites to discover the spirit of León: Parque Explora, the Convention Center, Forum Cultural Guanajuato, Puente del Amor, Calzada de los Héroes, Arco de la Calzada, Templo Expiatorio, Teatro Manuel Doblado, Casa Luis Long, the bronze murals of Plaza Benedicto XVI, Catedral Nuestra Señora de la Luz, Fuente de los Leoneses, the Municipal Palace, a leather goods workshop and the traditional square of the San Juan de Dios neighborhood. At the end you will taste the “cebadina”, the traditional León drink, and the famous garrafa ice creams.',
			'Parcourez à votre rythme 16 sites emblématiques pour découvrir l’âme de León : Parque Explora, le Centre de congrès, Forum Cultural Guanajuato, Puente del Amor, Calzada de los Héroes, Arco de la Calzada, Templo Expiatorio, Teatro Manuel Doblado, Casa Luis Long, les fresques de bronze de la Plaza Benedicto XVI, la Cathédrale Nuestra Señora de la Luz, la Fuente de los Leoneses, le Palais municipal, un atelier de maroquinerie et la place traditionnelle du quartier San Juan de Dios. À la fin, vous goûterez la « cebadina », boisson traditionnelle de León, et les célèbres glaces garrafa.',
			'ペダルを踏みながら、レオンの精神を象徴する16か所を巡ります：Parque Explora、展示場、Forum Cultural Guanajuato、Puente del Amor、英雄の並木道、Arco de la Calzada、贖罪聖堂、Teatro Manuel Doblado、Casa Luis Long、ベネディクト16世広場のブロンズ壁画、Nuestra Señora de la Luz大聖堂、Fuente de los Leoneses、市庁舎、革製品工房、サンフアン・デ・ディオス地区の広場。最後に伝統的な「セバディナ」とガラファ氷を味わいます。',
		),
		highlights: [
			t('16 sitios emblemáticos', '16 emblematic sites', '16 sites emblématiques', '16の象徴的スポット'),
			t('Parque Explora y Forum Cultural', 'Parque Explora and Forum Cultural', 'Parque Explora et Forum Cultural', 'Parque ExploraとForum Cultural'),
			t('Taller de marroquinería', 'Leather goods workshop', 'Atelier de maroquinerie', '革製品工房'),
			t('Cebadina y nieves de garrafa', 'Cebadina and garrafa ice creams', 'Cebadina et glaces garrafa', 'セバディナとガラファ氷'),
		],
		itinerario: [
			t('Salida en bicicleta por el centro', 'Cycling departure through the center', 'Départ à vélo au cœur de la ville', '中心部から自転車で出発'),
			t('Parques, puentes y arquitectura', 'Parks, bridges and architecture', 'Parcs, ponts et architecture', '公園、橋、建築'),
			t('Parada en un taller de marroquinería', 'Stop at a leather goods workshop', 'Arrêt dans un atelier de maroquinerie', '革製品工房に立ち寄り'),
			t('Barrio San Juan de Dios y sabores finales', 'San Juan de Dios neighborhood and final flavors', 'Quartier San Juan de Dios et saveurs finales', 'サンフアン・デ・ディオス地区と最終の味'),
		],
		fichas: [
			ficha(t('Ficha técnica', 'Technical sheet', 'Fiche technique', '技術資料'), 'leon-bike-tour.pdf'),
		],
	},
	{
		id: 4,
		slug: 'dia-aventura-panales',
		titulo: t(
			'Día de Aventura en los Panales',
			'Adventure Day at Los Panales',
			'Journée d’aventure aux Panales',
			'ロス・パナレス冒険の日',
		),
		categoria: t(
			'Turismo de aventura',
			'Adventure tourism',
			'Tourisme d’aventure',
			'アドベンチャー観光',
		),
		descripcion: t(
			'¿Sabías que puedes vivir un emocionante día de aventura en plena naturaleza a tan solo 50 minutos de León? Día de aventura en Los Panales es un tour de senderismo y de ligero cañonismo en una de las más espectaculares zonas del Área Natural Protegida de la Sierra de Lobos. En ella conocerás bosques de encino, paisajes asombrosos de un cañón milenario, los cuales albergan una importante diversidad biológica. Durante el recorrido podrás recorrer espectaculares atractivos naturales como el cañón del Rio Lajas y los majestuosos Panales.',
			'Did you know you can enjoy an exciting day of adventure in the great outdoors just 50 minutes from León? Adventure Day at Los Panales is a hiking and light canyoneering tour in one of the most spectacular areas of the Sierra de Lobos Protected Natural Area. You will discover oak forests and astonishing landscapes of a millennium-old canyon that host remarkable biological diversity. Along the route you will explore natural highlights such as the Rio Lajas canyon and the majestic Panales.',
			'Saviez-vous que vous pouvez vivre une journée d’aventure passionnante en pleine nature à seulement 50 minutes de León ? La Journée d’aventure aux Panales est une randonnée avec un peu de canyoning dans l’une des zones les plus spectaculaires de l’Aire naturelle protégée de la Sierra de Lobos. Vous y découvrirez des forêts de chênes et les paysages étonnants d’un canyon millénaire, riches d’une importante biodiversité. Le parcours vous mènera notamment dans le canyon du Rio Lajas et aux majestueux Panales.',
			'レオンからわずか50分で、大自然でのスリリングな冒険の日を過ごせることをご存じですか？ロス・パナレス冒険の日は、シエラ・デ・ロボス自然保護区の最も見事なエリアの1つで、ハイキングと軽いキャニオニングを楽しむツアーです。千年の峡谷が育む多様な生態系と、オーク林の驚くべき景観を知ることができます。コースではリオ・ラハス峡谷と荘厳なパナレスを訪れます。',
		),
		highlights: [
			t('Senderismo y ligero cañonismo', 'Hiking and light canyoneering', 'Randonnée et initiation au canyoning', 'ハイキングと軽いキャニオニング'),
			t('Bosques de encino y diversidad biológica', 'Oak forests and biodiversity', 'Forêts de chênes et biodiversité', 'オーク林と生物多様性'),
			t('Cañón del Rio Lajas', 'Rio Lajas canyon', 'Canyon du Rio Lajas', 'リオ・ラハス峡谷'),
			t('Los majestuosos Panales', 'The majestic Panales', 'Les majestueux Panales', '荘厳なパナレス'),
		],
		itinerario: [
			t('Salida desde León hacia la Sierra de Lobos', 'Departure from León to Sierra de Lobos', 'Départ de León vers la Sierra de Lobos', 'レオンからシエラ・デ・ロボスへ出発'),
			t('Senderismo entre encinos y miradores', 'Hiking among oaks and viewpoints', 'Randonnée parmi les chênes et les points de vue', 'オーク林と展望台のハイキング'),
			t('Descenso ligero al cañón', 'Light descent into the canyon', 'Descente légère dans le canyon', '峡谷への軽い下降'),
			t('Recorrido por el Rio Lajas y los Panales', 'Rio Lajas canyon and Panales route', 'Parcours du Rio Lajas et des Panales', 'リオ・ラハスとパナレスを巡る'),
		],
		fichas: [
			ficha(
				t('Ficha técnica', 'Technical sheet', 'Fiche technique', '技術資料'),
				'dia-aventura-panales.pdf',
			),
		],
	},
	{
		id: 5,
		slug: 'reconextour',
		// El título se conserva exactamente como llegó en el documento del cliente.
		titulo: t('Яeconextour', 'Reconextour', 'Reconextour', 'レコネックツアー'),
		categoria: t(
			'Turismo regenerativo',
			'Regenerative tourism',
			'Tourisme régénératif',
			'再生型観光',
		),
		descripcion: t(
			'Es un innovador tour recreativo al aire libre en el Parque ecológico Metropolitano de León para vivir una profunda experiencia regenerativa, a través de una serie de experiencias vivenciales multisensoriales que te permitirá vivir una conexión profunda con la naturaleza, momentos únicos de relajación, de contemplación y de restauración concreta de sus ecosistemas, en canoa, en bicicleta y a pie. Degustarás un sabroso tentempié con aguas de sabor hechas de plantas endémicas del lugar.',
			'This innovative outdoor recreational tour at León’s Metropolitan Ecological Park offers a deep regenerative experience through a series of multisensory, hands-on moments. You will connect deeply with nature, enjoy unique moments of relaxation and contemplation, and take part in the concrete restoration of its ecosystems by canoe, bicycle and on foot. You will also taste a delicious snack with flavored waters made from endemic plants of the area.',
			'Ce circuit récréatif innovant en plein air dans le Parc écologique métropolitain de León offre une profonde expérience régénérative à travers une série de moments multisensoriels et vivants. Vous vous connecterez à la nature, profiterez d’instants uniques de détente et de contemplation et participerez à la restauration concrète des écosystèmes en canoë, à vélo et à pied. Vous dégusterez également un savoureux en-cas accompagné d’eaux aromatisées aux plantes endémiques du lieu.',
			'レオン都市生態公園で行う革新的な屋外レクリエーションツアーです。多感覚的な体験を通して、自然との深い接続、リラックスと瞑想のひととき、そして生態系の具体的な回復を、カヌー、自転車、徒歩で体験できます。地元固有の植物で作った風味水とおいしい軽食も味わえます。',
		),
		highlights: [
			t('Experiencia multisensorial', 'Multisensory experience', 'Expérience multisensorielle', '多感覚体験'),
			t('Canoa, bicicleta y a pie', 'By canoe, bicycle and on foot', 'En canoë, à vélo et à pied', 'カヌー、自転車、徒歩'),
			t('Restauración concreta de ecosistemas', 'Concrete ecosystem restoration', 'Restauration concrète des écosystèmes', '生態系の具体的な回復'),
			t('Tentempié con aguas de plantas endémicas', 'Snack with waters made from endemic plants', 'En-cas avec eaux aux plantes endémiques', '固有植物の風味水と軽食'),
		],
		itinerario: [
			t('Bienvenida y conexión con el parque', 'Welcome and connection with the park', 'Accueil et connexion avec le parc', '公園との出会い'),
			t('Recorrido en canoa', 'Canoe route', 'Parcours en canoë', 'カヌールート'),
			t('Recorrido en bicicleta y a pie', 'Cycling and walking route', 'Parcours à vélo et à pied', '自転車と徒歩のルート'),
			t('Contemplación, restauración y tentempié', 'Contemplation, restoration and snack', 'Contemplation, restauration et en-cas', '瞑想、回復活動、軽食'),
		],
		fichas: [
			ficha(t('Ficha técnica', 'Technical sheet', 'Fiche technique', '技術資料'), 'reconextour.pdf'),
		],
	},
];

export const WHATSAPP_NUMBER = '524771668537';

export function whatsappLink(topic: string, lang = 'es'): string {
	const message =
		lang === 'en'
			? `Hello, I’m interested in ${topic}`
			: lang === 'fr'
				? `Bonjour, je m’intéresse à ${topic}`
				: lang === 'jp'
					? `こんにちは、${topic}に興味があります`
					: `Hola, me interesa ${topic}`;
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getExperienceById(id: number | string): Experience | undefined {
	return experiences.find((experience) => experience.id === Number(id));
}

export function getExperienceBySlug(slug: string): Experience | undefined {
	return experiences.find((experience) => experience.slug === slug);
}

/** Ids de galería local que acompañan a cada ficha de experiencia. */
export function galleryIdsFor(id: number): number[] {
	return [id, ((id + 3) % 12) + 1, ((id + 7) % 12) + 1];
}

export { downloadLabel };
