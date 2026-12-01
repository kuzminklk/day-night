import {images} from './images';
import type {GalleryItem} from './types';

/**
 * Curated portfolio of real installation photography.
 *
 * Every item is a derivative of the salon's own Instagram photography (see
 * docs/content/image-credits.md). The copy describes only what is visible in
 * the frame and what the source post states about it; no product, room or
 * material is claimed beyond that. The items are ordered for the editorial
 * grid, mixing installations and close-ups of the mechanisms.
 */
export const gallery: GalleryItem[] = [
	{
		id: 'bamboo-dining',
		picture: {
			image: images.gallery.bambooDining,
			alt: {
				ru: 'Столовая с деревянным столом, плетёными светильниками и жалюзи медового оттенка',
				be: 'Сталовая з драўляным сталом, плеценымі свяцільнямі і жалюзі мядовага адцення',
				en: 'Dining room with a wooden table, woven pendant lights and honey-toned blinds',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Столовая в тёплых тонах',
			be: 'Сталовая ў цёплых тонах',
			en: 'Dining room in warm tones',
		},
		caption: {
			ru: 'Жалюзи медового оттенка перекликаются с плетёными абажурами и деревом стола.',
			be: 'Жалюзі мядовага адцення пераклікаюцца з плеценымі абажурамі і дрэвам стала.',
			en: 'Honey-toned blinds echo the woven pendant shades and the wooden table.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'plisse-skylight-half',
		picture: {
			image: images.gallery.plisseSkylight1,
			alt: {
				ru: 'Мансардное окно с плиссе, опущенным до половины, на фоне неба',
				be: 'Мансардавае акно з плісэ, апушчаным да паловы, на фоне неба',
				en: 'Skylight with a pleated blind lowered halfway against the sky',
			},
		},
		category: 'plisse-skylight',
		title: {
			ru: 'Плиссе на мансардном окне',
			be: 'Плісэ на мансардавым акне',
			en: 'Pleated blind on a skylight',
		},
		caption: {
			ru: 'Полотно опущено до половины — сверху открыто небо, нижняя часть окна закрыта.',
			be: 'Палатно апушчана да паловы — зверху адкрыта неба, ніжняя частка акна зачынена.',
			en: 'The blind is lowered halfway — the sky is open above and the lower part of the window is covered.',
		},
		instagramCode: 'DdVo-1FiIpq',
	},
	{
		id: 'bamboo-kitchen',
		picture: {
			image: images.gallery.bambooKitchen,
			alt: {
				ru: 'Бамбуковые жалюзи на двух балконных дверях над чёрной мойкой',
				be: 'Бамбукавыя жалюзі на дзвюх балконных дзвярах над чорнай мыйкай',
				en: 'Bamboo blinds on two balcony doors above a black kitchen sink',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Бамбуковые жалюзи на кухне',
			be: 'Бамбукавыя жалюзі на кухні',
			en: 'Bamboo blinds in a kitchen',
		},
		caption: {
			ru: 'Ламели повёрнуты — в кухню с чёрной мойкой и деревянной столешницей проходит мягкий свет.',
			be: 'Лямелі павернуты — у кухню з чорнай мыйкай і драўлянай стальніцай праходзіць мяккае святло.',
			en: 'The slats are turned, letting soft light into the kitchen with a black sink and a timber worktop.',
		},
		instagramCode: 'Dda98fwCCVL',
	},
	{
		id: 'bamboo-hardware',
		picture: {
			image: images.gallery.bambooHardware,
			alt: {
				ru: 'Плетёные шнуры бамбуковых жалюзи в отверстиях деревянного карниза',
				be: 'Плеценыя шнуры бамбукавых жалюзі ў адтулінах драўлянага карніза',
				en: 'Braided cords of bamboo blinds passing through openings in a wooden headrail',
			},
		},
		category: 'details',
		title: {
			ru: 'Фурнитура бамбуковых жалюзи',
			be: 'Фурнітура бамбукавых жалюзі',
			en: 'Bamboo blind hardware',
		},
		caption: {
			ru: 'Крупный план: плетёные шнуры проходят сквозь отверстия в деревянном карнизе.',
			be: 'Буйны план: плеценыя шнуры праходзяць праз адтуліны ў драўляным карнізе.',
			en: 'Close-up: braided cords run through openings in the wooden headrail.',
		},
		instagramCode: 'Dda98fwCCVL',
	},
	{
		id: 'bamboo-living',
		picture: {
			image: images.gallery.bambooLiving,
			alt: {
				ru: 'Бамбуковые жалюзи на двух окнах гостиной с деревянными балками',
				be: 'Бамбукавыя жалюзі на двух вокнах гасцёўні з драўлянымі бэлькамі',
				en: 'Bamboo blinds on two windows of a living room with timber beams',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Бамбуковые жалюзи в гостиной',
			be: 'Бамбукавыя жалюзі ў гасцёўні',
			en: 'Bamboo blinds in a living room',
		},
		caption: {
			ru: 'Тёплый бамбук рядом с деревом стен и балок; жалюзи закрывают два окна гостиной.',
			be: 'Цёплы бамбук побач з дрэвам сцен і бэлек; жалюзі закрываюць два акны гасцёўні.',
			en: 'Warm bamboo beside timber walls and beams; the blinds cover two windows of the living room.',
		},
		instagramCode: 'Db5UzdnCGMY',
	},
	{
		id: 'plisse-skylight-guides',
		picture: {
			image: images.gallery.plisseSkylight2,
			alt: {
				ru: 'Серое плиссе на мансардном окне, верхняя часть окна открыта',
				be: 'Шэрае плісэ на мансардавым акне, верхняя частка акна адкрыта',
				en: 'Grey pleated blind on a skylight with the upper part open',
			},
		},
		category: 'plisse-skylight',
		title: {
			ru: 'Плиссе с боковыми направляющими',
			be: 'Плісэ з бакавымі накіравальнымі',
			en: 'Pleated blind with side guides',
		},
		caption: {
			ru: 'Серое полотно закрывает нижнюю часть мансардного окна; верх остаётся открытым.',
			be: 'Шэрае палатно закрывае ніжнюю частку мансардавага акна; верх застаецца адкрытым.',
			en: 'The grey blind covers the lower part of the skylight; the top stays open.',
		},
		instagramCode: 'DdVo-1FiIpq',
	},
	{
		id: 'bamboo-office',
		picture: {
			image: images.gallery.bambooOffice,
			alt: {
				ru: 'Офис с четырьмя окнами и тёмными горизонтальными жалюзи',
				be: 'Офіс з чатырма вокнамі і цёмнымі гарызантальнымі жалюзі',
				en: 'Office with four windows and dark horizontal blinds',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Тёмные жалюзи в офисе',
			be: 'Цёмныя жалюзі ў офісе',
			en: 'Dark blinds in an office',
		},
		caption: {
			ru: 'Четыре окна закрыты горизонтальными жалюзи в тёмном тоне; ламели повёрнуты, в помещении ровный свет.',
			be: 'Чатыры акны зачынены гарызантальнымі жалюзі ў цёмным тоне; лямелі павернуты, у памяшканні роўнае святло.',
			en: 'Four windows are covered with dark horizontal blinds; the slats are turned to keep the room evenly lit.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'plisse-rail',
		picture: {
			image: images.gallery.plisseProfile,
			alt: {
				ru: 'Нижний профиль плиссе с заглушками и шнурами крупным планом',
				be: 'Ніжні профіль плісэ з заглушкамі і шнурамі буйным планам',
				en: "Close-up of a pleated blind's lower rail with end caps and cords",
			},
		},
		category: 'details',
		title: {
			ru: 'Профиль и шнуры плиссе',
			be: 'Профіль і шнуры плісэ',
			en: 'Pleated blind profile and cords',
		},
		caption: {
			ru: 'Нижний профиль плиссе: пластиковые заглушки, шнуры и край сложенного полотна.',
			be: 'Ніжні профіль плісэ: пластыкавыя заглушкі, шнуры і край складзенага палатна.',
			en: 'Lower rail of a pleated blind: plastic end caps, cords and the edge of the folded fabric.',
		},
		instagramCode: 'DcgJQsFiMcq',
	},
	{
		id: 'bamboo-wide-opening',
		picture: {
			image: images.gallery.bambooHallway,
			alt: {
				ru: 'Широкий проём с бамбуковыми жалюзи в холле',
				be: 'Шырокі праём з бамбукавымі жалюзі ў холе',
				en: 'Wide opening with bamboo blinds in a hallway',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Бамбуковые жалюзи на широком проёме',
			be: 'Бамбукавыя жалюзі на шырокім праёме',
			en: 'Bamboo blinds across a wide opening',
		},
		caption: {
			ru: 'Полотно закрывает проём почти целиком; верхние ламели приоткрыты, и в холл проходит дневной свет.',
			be: 'Палатно закрывае праём амаль цалкам; верхнія лямелі прыадчынены, і ў памяшканне праходзіць дзённае святло.',
			en: 'The blind covers almost the whole opening; the top slats are slightly open and daylight reaches the hallway.',
		},
		instagramCode: 'Db5UzdnCGMY',
	},
	{
		id: 'bamboo-light',
		picture: {
			image: images.gallery.bambooLight,
			alt: {
				ru: 'Бамбуковые жалюзи на двух высоких окнах, ламели повёрнуты',
				be: 'Бамбукавыя жалюзі на двух высокіх вокнах, лямелі павернуты',
				en: 'Bamboo blinds on two tall windows, slats turned',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Свет сквозь бамбуковые ламели',
			be: 'Святло скрозь бамбукавыя лямелі',
			en: 'Light through bamboo slats',
		},
		caption: {
			ru: 'Две высокие створки: ламели повёрнуты, поэтому свет проходит мягко, а окно остаётся закрытым.',
			be: 'Дзве высокія створкі: лямелі павернуты, таму святло праходзіць мякка, а акно застаецца зачыненым.',
			en: 'Two tall windows: the slats are turned so light passes softly while the opening stays covered.',
		},
		instagramCode: 'DdTZOudCAle',
	},
	{
		id: 'bamboo-full-width',
		picture: {
			image: images.gallery.bambooBedroom,
			alt: {
				ru: 'Широкое остекление с бамбуковыми жалюзи в комнате с мраморным полом',
				be: 'Шырокае шкленне з бамбукавымі жалюзі ў пакоі з мармуровай падлогай',
				en: 'Wide glazing with bamboo blinds in a room with a marble floor',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Бамбуковые жалюзи во всю ширину остекления',
			be: 'Бамбукавыя жалюзі на ўсю шырыню шклення',
			en: 'Bamboo blinds across the full glazing',
		},
		caption: {
			ru: 'Широкий проём закрыт одним полотном: слева ламели повёрнуты, остальная часть опущена.',
			be: 'Шырокі праём зачынены адным палатном: злева лямелі павернуты, астатняя частка апушчана.',
			en: 'A wide opening is covered by a single blind: the slats on the left are turned, the rest is lowered.',
		},
		instagramCode: 'Dda98fwCCVL',
	},
	{
		id: 'plisse-fabric',
		picture: {
			image: images.gallery.plisseFabric,
			alt: {
				ru: 'Макро-фотография полотна плиссе в складку',
				be: 'Макра-фатаграфія палатна плісэ ў складку',
				en: 'Macro photograph of folded pleated fabric',
			},
		},
		category: 'details',
		title: {
			ru: 'Полотно плиссе в складку',
			be: 'Палатно плісэ ў складку',
			en: 'Folded pleated fabric',
		},
		caption: {
			ru: 'Макро: плотные складки плиссе; с внутренней стороны видна тёмная поверхность полотна.',
			be: 'Макра: шчыльныя складкі плісэ; з унутранага боку бачная цёмная паверхня палатна.',
			en: 'Macro: the dense folds of a pleated blind; the dark inner face of the fabric is visible.',
		},
		instagramCode: 'DcgJQsFiMcq',
	},
	{
		id: 'bamboo-kitchen-window',
		picture: {
			image: images.gallery.bambooKitchenWindow,
			alt: {
				ru: 'Жалюзи на окне кухни над чёрной мойкой и деревянной столешницей',
				be: 'Жалюзі на акне кухні над чорнай мыйкай і драўлянай стальніцай',
				en: 'Blinds on a kitchen window above a black sink and a timber worktop',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Жалюзи над кухонной мойкой',
			be: 'Жалюзі над кухоннай мыйкай',
			en: 'Blinds above a kitchen sink',
		},
		caption: {
			ru: 'Жалюзи светлого тёплого тона на окне над чёрной мойкой; ламели пропускают дневной свет.',
			be: 'Жалюзі светлага цёплага тону на акне над чорнай мыйкай; лямелі прапускаюць дзённае святло.',
			en: 'Warm light-toned blinds on the window above a black sink; the slats let daylight through.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'plisse-skylight-cable',
		picture: {
			image: images.gallery.plisseSkylight3,
			alt: {
				ru: 'Натяжной трос плиссе на фоне неба у рамы мансардного окна',
				be: 'Нацяжны трос плісэ на фоне неба каля рамы мансардавага акна',
				en: 'Tension cable of a pleated blind against the sky by a skylight frame',
			},
		},
		category: 'plisse-skylight',
		title: {
			ru: 'Трос и рама мансардного окна',
			be: 'Трос і рама мансардавага акна',
			en: 'Cable and frame of a skylight',
		},
		caption: {
			ru: 'Крупный план: натяжной трос плиссе на фоне неба и деревянная рама окна.',
			be: 'Буйны план: нацяжны трос плісэ на фоне неба і драўляная рама акна.',
			en: 'Close-up: the tension cable of a pleated blind against the sky and the wooden window frame.',
		},
		instagramCode: 'DdVo-1FiIpq',
	},
	{
		id: 'bamboo-full-height',
		picture: {
			image: images.gallery.bambooTallWindow,
			alt: {
				ru: 'Бамбуковые жалюзи во всю высоту на высоком остеклении со светильниками',
				be: 'Бамбукавыя жалюзі на ўсю вышыню на высокім шкленні са свяцільнямі',
				en: 'Full-height bamboo blinds on tall glazing with spotlights',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Бамбуковые жалюзи от пола до потолка',
			be: 'Бамбукавыя жалюзі ад падлогі да столі',
			en: 'Bamboo blinds floor to ceiling',
		},
		caption: {
			ru: 'Высокое остекление закрыто полотном во всю высоту; вертикальные ленты и шнуры идут ровно.',
			be: 'Высокае шкленне зачынена палатном на ўсю вышыню; вертыкальныя стужкі і шнуры ідуць роўна.',
			en: 'Tall glazing is covered from floor to ceiling; the vertical tapes and cords run straight.',
		},
		instagramCode: 'Db5UzdnCGMY',
	},
	{
		id: 'bamboo-slats-turned',
		picture: {
			image: images.gallery.woodHalfOpen,
			alt: {
				ru: 'Бамбуковые ламели под углом, с видом на улицу',
				be: 'Бамбукавыя лямелі пад вуглом, з выглядам на вуліцу',
				en: 'Bamboo slats tilted at an angle with a view of the street',
			},
		},
		category: 'details',
		title: {
			ru: 'Поворот ламелей',
			be: 'Паварот лямеляў',
			en: 'Tilting the slats',
		},
		caption: {
			ru: 'Бамбуковые ламели повёрнуты — сквозь них видна улица; шнуры и ленты натянуты вдоль окна.',
			be: 'Бамбукавыя лямелі павернуты — скрозь іх бачная вуліца; шнуры і стужкі нацягнуты ўздоўж акна.',
			en: 'The bamboo slats are tilted — the street shows through; cords and tapes run along the window.',
		},
		instagramCode: 'DdTZOudCAle',
	},
	{
		id: 'bamboo-bathroom',
		picture: {
			image: images.gallery.bambooBathroom,
			alt: {
				ru: 'Ванная комната с горизонтальными жалюзи на окне, круглым зеркалом и подвесными лампами',
				be: 'Ванны пакой з гарызантальнымі жалюзі на акне, круглым люстэркам і падвеснымі лямпамі',
				en: 'Bathroom with horizontal blinds on the window, a round mirror and pendant lamps',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Жалюзи в ванной',
			be: 'Жалюзі ў ванным пакоі',
			en: 'Blinds in a bathroom',
		},
		caption: {
			ru: 'Окно ванной закрыто горизонтальными жалюзи; тёплый свет ламп отражается в круглом зеркале.',
			be: 'Акно ваннага пакоя зачынена гарызантальнымі жалюзі; цёплае святло лямпаў адбіваецца ў круглым люстэрку.',
			en: 'The bathroom window is covered with horizontal blinds; warm lamp light reflects in the round mirror.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'bamboo-dining-area',
		picture: {
			image: images.gallery.bambooCafe,
			alt: {
				ru: 'Обеденная зона с жалюзи светлого тона и тёмно-синими стенами',
				be: 'Абедзенная зона з жалюзі светлага тону і цёмна-сінімі сценамі',
				en: 'Dining area with light-toned blinds and dark blue walls',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Жалюзи в обеденной зоне',
			be: 'Жалюзі ў абедзеннай зоне',
			en: 'Blinds in a dining area',
		},
		caption: {
			ru: 'Окно с жалюзи светлого тона на фоне тёмно-синих стен; стол и мягкие стулья.',
			be: 'Акно з жалюзі светлага тону на фоне цёмна-сініх сцен; стол і мяккія крэслы.',
			en: 'A light-toned blind on the window against dark blue walls; a table and upholstered chairs.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'bamboo-tall-window-blinds',
		picture: {
			image: images.gallery.bambooBathroomSink,
			alt: {
				ru: 'Высокое окно с жалюзи рядом с рабочим столом и деревянными стеллажами',
				be: 'Высокае акно з жалюзі побач з працоўным сталом і драўлянымі стэлажамі',
				en: 'Tall window with blinds beside a desk and wooden shelving',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Жалюзи на высоком окне',
			be: 'Жалюзі на высокім акне',
			en: 'Blinds on a tall window',
		},
		caption: {
			ru: 'Высокое окно с жалюзи; рядом — рабочий стол, кресло и деревянные стеллажи.',
			be: 'Высокае акно з жалюзі; побач — працоўны стол, крэсла і драўляныя стэлажы.',
			en: 'A tall window with blinds; beside it a desk, a chair and wooden shelving.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'bamboo-kitchen-living',
		picture: {
			image: images.gallery.bambooDarkKitchen,
			alt: {
				ru: 'Кухня-гостиная с тёмными горизонтальными жалюзи и кухонным островом',
				be: 'Кухня-гасцёўня з цёмнымі гарызантальнымі жалюзі і кухонным востравам',
				en: 'Kitchen-living room with dark horizontal blinds and a kitchen island',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Жалюзи в кухне-гостиной',
			be: 'Жалюзі ў кухні-гасцёўні',
			en: 'Blinds in a kitchen-living room',
		},
		caption: {
			ru: 'Тёмные горизонтальные жалюзи на высоком окне; кухонный остров с деревянной столешницей и чёрные подвесные светильники.',
			be: 'Цёмныя гарызантальныя жалюзі на высокім акне; кухонны востраў з драўлянай стальніцай і чорныя падвесныя свяцільні.',
			en: 'Dark horizontal blinds on a tall window; a kitchen island with a timber top and black pendant lights.',
		},
		instagramCode: 'DanVJdcCKsj',
	},
	{
		id: 'bamboo-timber-recess',
		picture: {
			image: images.gallery.woodBright,
			alt: {
				ru: 'Два бамбуковых жалюзи в оконной нише с деревянной отделкой',
				be: 'Два бамбукавыя жалюзі ў аконнай нішы з драўлянай аздобай',
				en: 'Two bamboo blinds in a window recess with timber trim',
			},
		},
		category: 'bamboo-wood',
		title: {
			ru: 'Бамбуковые жалюзи в деревянной нише',
			be: 'Бамбукавыя жалюзі ў драўлянай нішы',
			en: 'Bamboo blinds in a timber recess',
		},
		caption: {
			ru: 'Два полотна в нише, обрамлённой деревом; ламели опущены, вдоль окна видны шнуры и ленты.',
			be: 'Два палатны ў нішы, аблямаванай дрэвам; лямелі апушчаны, уздоўж акна бачныя шнуры і стужкі.',
			en: 'Two blinds in a timber-framed recess; the slats are lowered and cords and tapes run along the window.',
		},
		instagramCode: 'DdTZOudCAle',
	},
	{
		id: 'roller-day-night-office',
		picture: {
			image: images.gallery.rollerDayNight,
			alt: {
				ru: 'Офисное помещение с рулонными шторами день-ночь на трёх окнах',
				be: 'Офіснае памяшканне з рулоннымі шторамі дзень-ноч на трох вокнах',
				en: 'Office space with day-night roller blinds on three windows',
			},
		},
		category: 'roller-blinds',
		title: {
			ru: 'Шторы день-ночь в офисе',
			be: 'Шторы дзень-ноч у офісе',
			en: 'Day-night blinds in an office',
		},
		caption: {
			ru: 'Полосы ткани чередуются: днём в комнате светло, вечером окна закрыты от взглядов.',
			be: 'Палосы тканіны чаргуюцца: днём у пакоі светла, увечары вокны зачыненыя ад позіркаў.',
			en: 'Sheer and opaque bands alternate: bright by day, closed to the outside by night.',
		},
		instagramCode: 'DMu4VgTI_bK',
	},
	{
		id: 'roller-cassette-window',
		picture: {
			image: images.gallery.rollerCassette,
			alt: {
				ru: 'Кассетная штора, закреплённая на створке окна без повреждения откоса',
				be: 'Касетная штора, замацаваная на створцы акна без пашкоджання адкосу',
				en: 'Cassette blind fixed to a window sash without damaging the reveal',
			},
		},
		category: 'roller-blinds',
		title: {
			ru: 'Кассетная штора «Исотра»',
			be: 'Касетная штора «Ісотра»',
			en: 'Isotra cassette blind',
		},
		caption: {
			ru: 'Кассетная система крепится на створку: откос остаётся целым, окно открывается свободно.',
			be: 'Касетная сістэма мацуецца на створку: адкос застаецца цэлым, акно адкрываецца свабодна.',
			en: 'The cassette fixes to the sash: the reveal stays intact and the window opens freely.',
		},
		instagramCode: 'DKbe_s9Id40',
	},
	{
		id: 'plisse-folds',
		picture: {
			image: images.gallery.plisseMacro,
			alt: {
				ru: 'Крупный план сложенного полотна плиссе у деревянной рамы',
				be: 'Буйны план складзенага палатна плісэ каля драўлянай рамы',
				en: 'Close-up of folded pleated fabric by a wooden frame',
			},
		},
		category: 'details',
		title: {
			ru: 'Складки плиссе',
			be: 'Складкі плісэ',
			en: 'Folds of a pleated blind',
		},
		caption: {
			ru: 'Крупный план: плотные складки плиссе у деревянной рамы.',
			be: 'Буйны план: шчыльныя складкі плісэ каля драўлянай рамы.',
			en: 'Close-up: dense pleated folds by a wooden frame.',
		},
		instagramCode: 'DcgJQsFiMcq',
	},
];
