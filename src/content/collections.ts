import {images} from './images';
import type {Collection} from './types';

/**
 * The salon's four product collections. Content is sourced from the salon's
 * public Instagram posts (see docs/content/sources.md); every claim here can be
 * traced to a post. Prices are quoted individually after measurement.
 */
export const collections: Collection[] = [
	{
		slug: 'bamboo-wood',
		index: '01',
		title: {
			ru: 'Бамбуковые и деревянные жалюзи',
			be: 'Бамбукавыя і драўляныя жалюзі',
			en: 'Bamboo and wooden blinds',
		},
		tagline: {
			ru: 'Тёплый натуральный материал, который держит форму и свет',
			be: 'Цёплы натуральны матэрыял, які трымае форму і святло',
			en: 'Warm natural slats that hold their shape and tame the light',
		},
		description: {
			ru: 'Горизонтальные жалюзи из бамбука и дерева — натуральные оттенки от светлого до «корицы», ламели 25 и 50 мм, тканевые лесенки. Изготовим под нестандартный проём, привезём образцы на замер и установим под ключ.',
			be: 'Гарызантальныя жалюзі з бамбука і дрэва — натуральныя адценні ад светлага да «карыцы», ламелі 25 і 50 мм, тканінныя лесвічкі. Зробім пад нестандартны праём, прывязём узоры на замер і ўсталюем пад ключ.',
			en: 'Horizontal bamboo and wooden blinds in natural tones from pale to cinnamon, with 25 and 50 mm slats and fabric ladders. We make them to fit unusual openings, bring samples to the measurement and install everything for you.',
		},
		picture: {
			image: images.collections.blinds,
			alt: {
				ru: 'Интерьер с бамбуковыми жалюзи и растением у окна',
				be: 'Інтэр’ер з бамбукавымі жалюзі і раслінай каля акна',
				en: 'Interior with bamboo blinds and a plant by the window',
			},
		},
		products: {
			ru: [
				'Бамбуковые ламели 50 мм',
				'Деревянные ламели',
				'Тканевые лесенки разных цветов',
				'Оттенки «корица» и «медь»',
				'Монтаж на створки и в проём',
			],
			be: [
				'Бамбукавыя ламелі 50 мм',
				'Драўляныя ламелі',
				'Тканінныя лесвічкі розных колераў',
				'Адценні «карыца» і «медзь»',
				'Мантаж на створкі і ў праём',
			],
			en: [
				'50 mm bamboo slats',
				'Wooden slats',
				'Fabric ladders in different colours',
				'Cinnamon and copper tones',
				'Fitting to sashes and openings',
			],
		},
		features: [
			{
				title: {
					ru: 'Натуральный материал',
					be: 'Натуральны матэрыял',
					en: 'Natural material',
				},
				text: {
					ru: 'Бамбук и дерево выглядят как часть интерьера, а не как техника.',
					be: 'Бамбук і дрэва выглядаюць як частка інтэр’ера, а не як тэхніка.',
					en: 'Bamboo and wood read as part of the interior, not as hardware.',
				},
			},
			{
				title: {
					ru: 'Свой размер',
					be: 'Свой памер',
					en: 'Made to size',
				},
				text: {
					ru: 'Изготовим жалюзи под нестандартное окно, включая широкие проёмы.',
					be: 'Зробім жалюзі пад нестандартнае акно, уключна з шырокімі праёмамі.',
					en: 'Blinds built for unusual windows, including wide openings.',
				},
			},
			{
				title: {
					ru: 'Свет и приватность',
					be: 'Святло і прыватнасць',
					en: 'Light and privacy',
				},
				text: {
					ru: 'Ламели поворачиваются одним движением — от мягкого света до плотной тени.',
					be: 'Ламелі паварочваюцца адным рухам — ад мяккага святла да шчыльнага ценю.',
					en: 'Turn the slats with one movement — from soft light to deep shade.',
				},
			},
			{
				title: {
					ru: 'Монтаж под ключ',
					be: 'Мантаж пад ключ',
					en: 'Everything installed',
				},
				text: {
					ru: 'Бесплатный замер с образцами, изготовление, установка и настройка.',
					be: 'Бясплатны замер з узорамі, выраб, усталёўка і налада.',
					en: 'Free measurement with samples, manufacture, fitting and setup.',
				},
			},
		],
		facts: [
			{
				label: {
					ru: 'Срок изготовления',
					be: 'Тэрмін вырабу',
					en: 'Production time',
				},
				value: {
					ru: 'Бамбук — около 5 дней, дерево — до 15 дней',
					be: 'Бамбук — каля 5 дзён, дрэва — да 15 дзён',
					en: 'Bamboo about 5 days, wood up to 15 days',
				},
			},
			{
				label: {
					ru: 'Ширина',
					be: 'Шырыня',
					en: 'Width',
				},
				value: {
					ru: 'До 240 см стандартно; шире — по согласованию',
					be: 'Да 240 см стандартна; шырэй — па ўзгадненні',
					en: 'Up to 240 cm standard; wider by arrangement',
				},
			},
			{
				label: {
					ru: 'Замер',
					be: 'Замер',
					en: 'Measurement',
				},
				value: {
					ru: 'Бесплатно, с образцами',
					be: 'Бясплатна, з узорамі',
					en: 'Free, with samples',
				},
			},
		],
	},
	{
		slug: 'roller-blinds',
		index: '02',
		title: {
			ru: 'Рулонные шторы день-ночь',
			be: 'Рулонныя шторы дзень-ноч',
			en: 'Day-night roller blinds',
		},
		tagline: {
			ru: 'Мягкий свет днём — плотная тень ночью',
			be: 'Мяккае святло днём — шчыльны цень ноччу',
			en: 'Soft light by day, deep shade by night',
		},
		description: {
			ru: 'Рулонные шторы день-ночь с чередованием полос ткани: днём пропускают свет, вечером закрывают от посторонних глаз. Коллекции «Вудэн», «Баланс», «Сити» и «Фабилайн», ткани Скрин и блэкаут, кассетный и открытый монтаж, направляющие для плотного примыкания.',
			be: 'Рулонныя шторы дзень-ноч з чаргаваннем палос тканіны: днём прапускаюць святло, увечары зачыняюць ад старонніх вачэй. Калекцыі «Вудэн», «Баланс», «Сіці» і «Фабілайн», тканіны Скрын і блэкаўт, касетны і адкрыты мантаж, накіравальнікі для шчыльнага прылягання.',
			en: 'Day-night roller blinds alternate sheer and opaque bands: bright by day, private by night. Collections Vuden, Balance, City and Fabiline, Screen and blackout fabrics, cassette and open mounting, guides for a tight fit.',
		},
		picture: {
			image: images.collections.rollerBlinds,
			alt: {
				ru: 'Рулонная штора день-ночь на высоком окне',
				be: 'Рулонная штора дзень-ноч на высокім акне',
				en: 'Day-night roller blind on a tall window',
			},
		},
		products: {
			ru: [
				'День-ночь',
				'Скрин — свет и приватность',
				'Блэкаут',
				'Кассетные системы',
				'Направляющие',
				'Ремонт: замена ткани и механизма',
			],
			be: [
				'Дзень-ноч',
				'Скрын — святло і прыватнасць',
				'Блэкаўт',
				'Касетныя сістэмы',
				'Накіравальнікі',
				'Рамонт: замена тканіны і механізма',
			],
			en: [
				'Day-night',
				'Screen — light and privacy',
				'Blackout',
				'Cassette systems',
				'Guides',
				'Repair: new fabric and mechanism',
			],
		},
		features: [
			{
				title: {
					ru: 'Регулировка полосами',
					be: 'Рэгуляванне палосамі',
					en: 'Band control',
				},
				text: {
					ru: 'Сдвигая полосы, вы выбираете, сколько света оставить в комнате.',
					be: 'Зрушваючы палосы, вы выбіраеце, колькі святла пакінуць у пакоі.',
					en: 'Shift the bands to decide how much light stays in the room.',
				},
			},
			{
				title: {
					ru: 'Приватность у окна',
					be: 'Прыватнасць каля акна',
					en: 'Privacy at the window',
				},
				text: {
					ru: 'Скрин закрывает от взглядов с улицы, не отнимая дневной свет.',
					be: 'Скрын зачыняе ад позіркаў з вуліцы, не адбіраючы дзённае святло.',
					en: 'Screen fabric blocks the view from outside without taking daylight away.',
				},
			},
			{
				title: {
					ru: 'Плотный блэкаут',
					be: 'Шчыльны блэкаўт',
					en: 'Deep blackout',
				},
				text: {
					ru: 'Затемнение для спальни и детской, в том числе с направляющими.',
					be: 'Зацямненне для спальні і дзіцячай, у тым ліку з накіравальнікамі.',
					en: 'Blackout for bedrooms and kids’ rooms, including guided systems.',
				},
			},
			{
				title: {
					ru: 'Ремонт и уход',
					be: 'Рамонт і догляд',
					en: 'Repair and care',
				},
				text: {
					ru: 'Заменим ткань и механизм, если штора потеряла вид.',
					be: 'Замянім тканіну і механізм, калі штора страціла выгляд.',
					en: 'We replace the fabric and mechanism when a blind loses its look.',
				},
			},
		],
		facts: [
			{
				label: {
					ru: 'Коллекции',
					be: 'Калекцыі',
					en: 'Collections',
				},
				value: {
					ru: 'Вудэн, Баланс, Сити, Фабилайн',
					be: 'Вудэн, Баланс, Сіці, Фабілайн',
					en: 'Vuden, Balance, City, Fabiline',
				},
			},
			{
				label: {
					ru: 'Типы ткани',
					be: 'Тыпы тканіны',
					en: 'Fabric types',
				},
				value: {
					ru: 'День-ночь, Скрин, блэкаут',
					be: 'Дзень-ноч, Скрын, блэкаўт',
					en: 'Day-night, Screen, blackout',
				},
			},
			{
				label: {
					ru: 'Замер',
					be: 'Замер',
					en: 'Measurement',
				},
				value: {
					ru: 'Бесплатно, с образцами',
					be: 'Бясплатна, з узорамі',
					en: 'Free, with samples',
				},
			},
		],
	},
	{
		slug: 'plisse',
		index: '03',
		title: {
			ru: 'Плиссе и гофре для мансарды',
			be: 'Плісэ і гафрэ для мансарды',
			en: 'Pleated blinds for skylights',
		},
		tagline: {
			ru: 'Компактная защита от солнца для мансардных окон',
			be: 'Кампактная абарона ад сонца для мансардных вокнаў',
			en: 'Compact sun protection for skylights',
		},
		description: {
			ru: 'Плиссе и гофре — шторы из плиссированной ткани для мансардных окон, балконных дверей и нестандартных проёмов. Тросовые и боковые направляющие не дают ткани провисать, магнитные фиксаторы обеспечивают плотное примыкание, а фольгированный внутренний слой защищает от перегрева.',
			be: 'Плісэ і гафрэ — шторы з плісіраванай тканіны для мансардных вокнаў, балконных дзвярэй і нестандартных праёмаў. Тросавыя і бакавыя накіравальнікі не даюць тканіне правальвацца, магнітныя фіксатары забяспечваюць шчыльнае прыляганне, а фальгіраваны ўнутраны слой абараняе ад перагрэву.',
			en: 'Pleated blinds are made for skylights, balcony doors and unusual openings. Wire and side guides keep the fabric taut, magnets hold it tight to the frame, and a foil inner layer reflects the heat.',
		},
		picture: {
			image: images.collections.plisse,
			alt: {
				ru: 'Плиссе на мансардном окне крупным планом',
				be: 'Плісэ на мансардным акне буйным планам',
				en: 'Close-up of a pleated blind on a skylight',
			},
		},
		products: {
			ru: [
				'Плиссе для мансардных окон',
				'Гофре',
				'Black out',
				'Тросовые и боковые направляющие',
				'Магнитные фиксаторы',
				'Система Frame',
			],
			be: [
				'Плісэ для мансардных вокнаў',
				'Гафрэ',
				'Black out',
				'Тросавыя і бакавыя накіравальнікі',
				'Магнітныя фіксатары',
				'Сістэма Frame',
			],
			en: [
				'Pleated blinds for skylights',
				'Gofre',
				'Blackout',
				'Wire and side guides',
				'Magnetic holders',
				'Frame system',
			],
		},
		features: [
			{
				title: {
					ru: 'Для наклонных окон',
					be: 'Для нахіленых вокнаў',
					en: 'For angled windows',
				},
				text: {
					ru: 'Держит форму на мансардном окне и балконной двери.',
					be: 'Трымае форму на мансардным акне і балконных дзвярах.',
					en: 'Holds its shape on a skylight and a balcony door.',
				},
			},
			{
				title: {
					ru: 'Не провисает',
					be: 'Не правальваецца',
					en: 'No sagging',
				},
				text: {
					ru: 'Тросы и боковые направляющие держат ткань ровно.',
					be: 'Тросы і бакавыя накіравальнікі трымаюць тканіну роўна.',
					en: 'Wires and side guides keep the fabric level.',
				},
			},
			{
				title: {
					ru: 'Полное затемнение',
					be: 'Поўнае зацямненне',
					en: 'Full blackout',
				},
				text: {
					ru: 'Blackout-ткани для спальни и детской.',
					be: 'Blackout-тканіны для спальні і дзіцячай.',
					en: 'Blackout fabrics for bedrooms and kids’ rooms.',
				},
			},
			{
				title: {
					ru: 'Открывает створку',
					be: 'Адкрывае створку',
					en: 'Keeps the sash free',
				},
				text: {
					ru: 'Компактные системы не мешают открывать окно.',
					be: 'Кампактныя сістэмы не перашкаджаюць адкрываць акно.',
					en: 'Compact systems do not get in the way of opening the window.',
				},
			},
		],
		facts: [
			{
				label: {
					ru: 'Типы',
					be: 'Тыпы',
					en: 'Types',
				},
				value: {
					ru: 'Плиссе, гофре, blackout',
					be: 'Плісэ, гафрэ, blackout',
					en: 'Pleated, gofre, blackout',
				},
			},
			{
				label: {
					ru: 'Монтаж',
					be: 'Мантаж',
					en: 'Installation',
				},
				value: {
					ru: 'Обычные и мансардные окна',
					be: 'Звычайныя і мансардныя вокны',
					en: 'Standard and skylight windows',
				},
			},
			{
				label: {
					ru: 'Направляющие',
					be: 'Накіравальнікі',
					en: 'Guides',
				},
				value: {
					ru: 'Тросы, боковые профили, магниты',
					be: 'Тросы, бакавыя профілі, магніты',
					en: 'Wires, side profiles, magnets',
				},
			},
		],
	},
	{
		slug: 'curtain-rods',
		index: '04',
		title: {
			ru: 'Оконные карнизы',
			be: 'Аконныя карнізы',
			en: 'Window curtain rods',
		},
		tagline: {
			ru: 'Карнизы для штор и тюля — от металлических до электрических',
			be: 'Карнізы для штор і тюлю — ад металічных да электрычных',
			en: 'Track, ceiling and motorised curtain rods',
		},
		description: {
			ru: 'Карнизы для штор и тюля: металлические и профильные, потолочные и настенные, трековые системы и электрические — например, система «Гранд» с электроприводом для проёмов до 6 метров шириной и 3 метров высотой. Подбираем цвет, длину и фурнитуру, монтируем на потолок, стену и натяжной потолок.',
			be: 'Карнізы для штор і тюлю: металічныя і профільныя, столкавыя і насценныя, трэкавыя сістэмы і электрычныя — напрыклад, сістэма «Гранд» з электрапрывадам для праёмаў да 6 метраў шырынёй і 3 метраў вышынёй. Падбіраем колер, даўжыню і фурнітуру, манціруем на столак, сцяну і нацяжную столлю.',
			en: 'Curtain rods and tracks for curtains and tulle: metal and profile systems, ceiling and wall mounted, track systems and motorised ones such as the Grand system with an electric drive for openings up to 6 m wide and 3 m high. We choose the colour, length and fittings and install to the ceiling, wall or stretch ceiling.',
		},
		products: {
			ru: [
				'Металлические карнизы',
				'Профильные и потолочные',
				'Трековые системы',
				'Электрическая система «Гранд»',
				'Фурнитура: кольца, крючки, багеты',
				'Монтаж и настройка',
			],
			be: [
				'Металічныя карнізы',
				'Профільныя і столкавыя',
				'Трэкавыя сістэмы',
				'Электрычная сістэма «Гранд»',
				'Фурнітура: кольцы, кручкі, багеты',
				'Мантаж і налада',
			],
			en: [
				'Metal curtain rods',
				'Profile and ceiling systems',
				'Track systems',
				'Grand motorised system',
				'Fittings: rings, hooks, bays',
				'Fitting and setup',
			],
		},
		features: [
			{
				title: {
					ru: 'Трековые системы',
					be: 'Трэкавыя сістэмы',
					en: 'Track systems',
				},
				text: {
					ru: 'Каретка проходит всю длину карниза без препятствий.',
					be: 'Карэтка праходзіць усю даўжыню карніза без перашкод.',
					en: 'The runner glides along the whole length without obstacles.',
				},
			},
			{
				title: {
					ru: 'Потолочные и профильные',
					be: 'Столкавыя і профільныя',
					en: 'Ceiling and profile',
				},
				text: {
					ru: 'Скрытые карнизы под натяжной потолок и в нишу.',
					be: 'Схаваныя карнізы пад нацяжную столлю і ў нішу.',
					en: 'Concealed rods for stretch ceilings and niches.',
				},
			},
			{
				title: {
					ru: 'Электропривод',
					be: 'Электрапрывад',
					en: 'Motorised',
				},
				text: {
					ru: 'Система «Гранд» для очень широких и высоких проёмов.',
					be: 'Сістэма «Гранд» для вельмі шырокіх і высокіх праёмаў.',
					en: 'The Grand system for very wide and very high openings.',
				},
			},
			{
				title: {
					ru: 'Фурнитура в комплекте',
					be: 'Фурнітура ў камплекце',
					en: 'Fittings included',
				},
				text: {
					ru: 'Кольца, крючки и багеты подбираем вместе с карнизом.',
					be: 'Кольцы, кручкі і багеты падбіраем разам з карнізам.',
					en: 'We match rings, hooks and bays to the rod.',
				},
			},
		],
		facts: [
			{
				label: {
					ru: 'Проёмы',
					be: 'Праёмы',
					en: 'Openings',
				},
				value: {
					ru: 'Система «Гранд» — до 6 м шириной, до 3 м высотой',
					be: 'Сістэма «Гранд» — да 6 м шырынёй, да 3 м вышынёй',
					en: 'Grand system — up to 6 m wide, 3 m high',
				},
			},
			{
				label: {
					ru: 'Размеры',
					be: 'Памеры',
					en: 'Sizes',
				},
				value: {
					ru: 'Изготовим карниз под ваш проём',
					be: 'Зробім карніз пад ваш праём',
					en: 'A rod made to your opening',
				},
			},
			{
				label: {
					ru: 'Замер',
					be: 'Замер',
					en: 'Measurement',
				},
				value: {
					ru: 'Бесплатно, с образцами',
					be: 'Бясплатна, з узорамі',
					en: 'Free, with samples',
				},
			},
		],
	},
];

export const collectionSlugs = collections.map((collection) => collection.slug);
