import type { CategorySlug, Localized, Product, ProductSize } from "@/types";
import { IMG } from "@/lib/images";

/**
 * Menu taken from the brand's Instagram (@chizkeyk.uz) posts, Nov 2026.
 * Prices are only set where a post states them; everything else is `priceOnRequest`.
 * Photos are placeholders until the brand's own photos are added.
 */

const L = (uz: string, ru: string, en: string): Localized => ({ uz, ru, en });
const IG = (code: string) => `https://www.instagram.com/chizkeyk.uz/reel/${code}/`;

/* ---------- shared ingredients ---------- */

const ING = {
  creamCheese: L("Krem-pishloq", "Сливочный сыр", "Cream cheese"),
  belgianChoc: L("Belgiya shokoladi", "Бельгийский шоколад", "Belgian chocolate"),
  steviaChoc: L("Steviyali shokolad", "Шоколад на стевии", "Stevia chocolate"),
  cherry: L("Olcha", "Вишня", "Sour cherry"),
  raspberry: L("Malina", "Малина", "Raspberries"),
  strawberry: L("Qulupnay", "Клубника", "Strawberries"),
  pistachio: L("Pista", "Фисташка", "Pistachio"),
  orange: L("Apelsin", "Апельсин", "Orange"),
  passionFruit: L("Marakuya", "Маракуйя", "Passion fruit"),
  meringue: L("Qarsildoq beze", "Хрустящее безе", "Crisp meringue"),
  caramelNuts: L("Karamelli yong'oq", "Карамельный арахис", "Caramel peanuts"),
  cream: L("Qaymoqli krem", "Сливочный крем", "Cream"),
  honey: L("Asal", "Мёд", "Honey"),
  tvorog: L("Tvorog", "Творог", "Curd cheese"),
  cinnamon: L("Doljin", "Корица", "Cinnamon"),
  dough: L("Yumshoq xamir", "Сдобное тесто", "Soft dough"),
  choux: L("Zavarnoy xamir", "Заварное тесто", "Choux pastry"),
  toffee: L("Iriska", "Ириска", "Toffee"),
  iceCream: L("Muzqaymoqli krem", "Мороженое-крем", "Ice-cream cream"),
};

/* ---------- size presets ---------- */

const portion = (price = 0): ProductSize[] => [{ id: "std", label: L("Porsiya", "Порция", "Portion"), price }];
const slice8 = (price: number): ProductSize[] => [{ id: "8-1", label: L("1/8 qism", "1/8 часть", "1/8 slice"), price }];
const quarter = (price: number): ProductSize[] => [{ id: "chorak", label: L("Chorak", "Четверть", "Quarter"), price }];
const piece = (price: number): ProductSize[] => [{ id: "dona", label: L("1 dona", "1 шт.", "1 piece"), price }];

/* ---------- products ---------- */

export const PRODUCTS: Product[] = [
  // Tortlar
  {
    id: 1,
    slug: "kiyevskiy-morojenniy-tort",
    category: "tortlar",
    name: L("Kiyevskiy morojenniy tort", "Киевский мороженый торт", "Kyiv ice-cream cake"),
    shortDescription: L(
      "Eng mashhur tortimiz — qulupnay bilan.",
      "Наш самый популярный торт — с клубникой.",
      "Our most popular cake — with strawberries.",
    ),
    description: L(
      "Har kuni yuzlab mijozlarimiz tanlovi bo'lgan tort. Chorak, bo'lak (kusok), shuningdek 20 va 35–40 kishilik variantlari bor — katta hajmlarni oldindan buyurtma qiling.",
      "Торт, который каждый день выбирают сотни наших клиентов. Есть четверть, кусочек, а также варианты на 20 и 35–40 человек — большие размеры заказывайте заранее.",
      "The cake hundreds of our customers choose every day. Available as a quarter, a slice, and in 20- and 35–40-person sizes — order the large ones in advance.",
    ),
    ingredients: [ING.meringue, ING.iceCream, ING.strawberry],
    images: [IMG.strawberryLayer, IMG.berryCake],
    sizes: quarter(350_000),
    tags: ["hit"],
    isBestseller: true,
    source: IG("DgCPVfhiHli"),
  },
  {
    id: 2,
    slug: "snikers-tort",
    category: "tortlar",
    name: L("Snikers tort", "Торт Сникерс", "Snickers cake"),
    shortDescription: L(
      "Qarsildoq beze, 2 xil krem va karamelli yong'oq.",
      "Хрустящее безе, 2 вида крема и карамельный арахис.",
      "Crisp meringue, two creams and caramel peanuts.",
    ),
    description: L(
      "Boshqa Snikerslardan farqi: qarsildoq beze va 2 xil noodatiy krem uyg'unligi, orasida mo'l karamelli yong'oq.",
      "Чем отличается от других «Сникерсов»: хрустящее безе и сочетание двух необычных кремов, а между ними — щедрая прослойка карамельного арахиса.",
      "What makes it different: crisp meringue with two unusual creams and a generous layer of caramel peanuts in between.",
    ),
    ingredients: [ING.meringue, ING.cream, ING.caramelNuts],
    images: [IMG.chocolateDrip, IMG.chocolateCake],
    sizes: quarter(300_000),
    tags: ["hit"],
    isBestseller: true,
    source: IG("DgKKYTtixBi"),
  },
  {
    id: 3,
    slug: "retro-medovik",
    category: "tortlar",
    name: L("Retro medovik", "Ретро медовик", "Retro honey cake"),
    shortDescription: L("Klassik asalli tort.", "Классический медовый торт.", "Classic honey cake."),
    description: L(
      "Eski uslubdagi asalli tort — yumshoq qatlamlar va qaymoqli krem. 1/8 qismi sotuvda.",
      "Медовик по-старинному — мягкие коржи и сливочный крем. В продаже 1/8 часть.",
      "Old-style honey cake — soft layers and cream. Sold by the 1/8 slice.",
    ),
    ingredients: [ING.honey, ING.cream],
    images: [IMG.ombreCake, IMG.weddingCake],
    sizes: slice8(50_000),
    tags: [],
    source: IG("Df_nE1cCunq"),
  },
  {
    id: 4,
    slug: "shokolad-olcha-tort",
    category: "tortlar",
    name: L("Shokolad-Olcha", "Шоколад-Вишня", "Chocolate & cherry"),
    shortDescription: L("Shokolad va olcha uyg'unligi.", "Шоколад и вишня.", "Chocolate meets sour cherry."),
    description: L(
      "Shokoladli tort olcha bilan. 1/8 qismi yoki porsiya holida sotuvda.",
      "Шоколадный торт с вишней. В продаже 1/8 часть или порция.",
      "Chocolate cake with sour cherries. Sold as a 1/8 slice or a portion.",
    ),
    ingredients: [ING.belgianChoc, ING.cherry, ING.cream],
    images: [IMG.chocolatePieces, IMG.chocolateCake],
    sizes: slice8(65_000),
    tags: [],
    source: IG("DfymQ0gCEur"),
  },
  {
    id: 5,
    slug: "tvorog-malina-tort",
    category: "tortlar",
    name: L("Tvorog-malina tort", "Творожно-малиновый торт", "Curd & raspberry cake"),
    shortDescription: L("Yengil tvorogli krem va malina.", "Лёгкий творожный крем и малина.", "Light curd cream and raspberries."),
    description: L(
      "Tvorogli krem va malina bilan yengil tort.",
      "Лёгкий торт с творожным кремом и малиной.",
      "A light cake with curd-cheese cream and raspberries.",
    ),
    ingredients: [ING.tvorog, ING.raspberry, ING.cream],
    images: [IMG.berryCake, IMG.pinkDrip],
    sizes: portion(),
    tags: ["yangi"],
    priceOnRequest: true,
    source: IG("Df91bWmsnx6"),
  },

  // Chizkeyklar
  {
    id: 6,
    slug: "san-sebastyan",
    category: "chizkeyklar",
    name: L("San Sebastyan (Belgiya shokoladi)", "Сан-Себастьян с бельгийским шоколадом", "San Sebastián with Belgian chocolate"),
    shortDescription: L("Premium sifatdagi bask chizkeyki.", "Баскский чизкейк премиум-качества.", "Premium Basque cheesecake."),
    description: L(
      "Premium sifatdagi San Sebastyan chizkeyki, Belgiya shokoladi bilan. Kafe va restoranlarga ham yetkazib beramiz.",
      "Сан-Себастьян премиум-качества с бельгийским шоколадом. Поставляем также в кафе и рестораны.",
      "Premium San Sebastián cheesecake with Belgian chocolate. We also supply it to cafés and restaurants.",
    ),
    ingredients: [ING.creamCheese, ING.belgianChoc],
    images: [IMG.blueberryCheesecake2, IMG.nyCheesecake],
    sizes: portion(),
    tags: ["hit"],
    isBestseller: true,
    priceOnRequest: true,
  },
  {
    id: 7,
    slug: "pp-san-sebastyan",
    category: "chizkeyklar",
    name: L("PP San Sebastyan", "ПП Сан-Себастьян", "Light San Sebastián"),
    shortDescription: L("Steviyali shokolad bilan.", "С шоколадом на стевии.", "With stevia-sweetened chocolate."),
    description: L(
      "To'g'ri ovqatlanish uchun San Sebastyan — shakar o'rniga steviyali shokolad.",
      "Сан-Себастьян для правильного питания — шоколад на стевии вместо сахара.",
      "A San Sebastián for mindful eating — stevia-sweetened chocolate instead of sugar.",
    ),
    ingredients: [ING.creamCheese, ING.steviaChoc],
    images: [IMG.nyCheesecake, IMG.blueberryCheesecake2],
    sizes: portion(),
    tags: ["yangi"],
    priceOnRequest: true,
  },
  {
    id: 8,
    slug: "apelsin-marakuya-chizkeyk",
    category: "chizkeyklar",
    name: L("Apelsin-marakuya chizkeyk", "Чизкейк апельсин-маракуйя", "Orange & passion fruit cheesecake"),
    shortDescription: L("Tropik apelsin va marakuya.", "Тропические апельсин и маракуйя.", "Tropical orange and passion fruit."),
    description: L(
      "Kremsimon chizkeyk apelsin va marakuya bilan.",
      "Кремовый чизкейк с апельсином и маракуйей.",
      "Creamy cheesecake with orange and passion fruit.",
    ),
    ingredients: [ING.creamCheese, ING.orange, ING.passionFruit],
    images: [IMG.orangeMousse, IMG.lemonTart],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
  {
    id: 9,
    slug: "shokoladli-morojenniy-chizkeyk",
    category: "chizkeyklar",
    name: L("Belgiya shokoladli morojenniy chizkeyk", "Мороженый чизкейк с бельгийским шоколадом", "Belgian chocolate ice-cream cheesecake"),
    shortDescription: L("Muzqaymoqdek mayin, shokoladli.", "Нежный, как мороженое, шоколадный.", "Silky like ice cream, chocolatey."),
    description: L(
      "Morojenniy (muzqaymoqli) chizkeyk Belgiya shokoladi bilan.",
      "Мороженый чизкейк с бельгийским шоколадом.",
      "An ice-cream cheesecake with Belgian chocolate.",
    ),
    ingredients: [ING.creamCheese, ING.iceCream, ING.belgianChoc],
    images: [IMG.chocolateDrip, IMG.chocolatePieces],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
  {
    id: 10,
    slug: "shokolad-olcha-chizkeyk",
    category: "chizkeyklar",
    name: L("Shokolad-olcha morojenniy chizkeyk", "Мороженый чизкейк шоколад-вишня", "Chocolate & cherry ice-cream cheesecake"),
    shortDescription: L("Shokolad, olcha va muzqaymoqli krem.", "Шоколад, вишня и крем-мороженое.", "Chocolate, cherry and ice-cream cream."),
    description: L(
      "Morojenniy chizkeyk shokolad va olcha bilan.",
      "Мороженый чизкейк с шоколадом и вишней.",
      "An ice-cream cheesecake with chocolate and sour cherries.",
    ),
    ingredients: [ING.creamCheese, ING.iceCream, ING.belgianChoc, ING.cherry],
    images: [IMG.blueberryCheesecake, IMG.chocolatePieces],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
  {
    id: 11,
    slug: "fistashka-malina-chizkeyk",
    category: "chizkeyklar",
    name: L("Fistashka-malina morojenniy chizkeyk", "Мороженый чизкейк фисташка-малина", "Pistachio & raspberry ice-cream cheesecake"),
    shortDescription: L("Pista va malina uyg'unligi.", "Фисташка и малина.", "Pistachio meets raspberry."),
    description: L(
      "Morojenniy chizkeyk pista va malina bilan.",
      "Мороженый чизкейк с фисташкой и малиной.",
      "An ice-cream cheesecake with pistachio and raspberry.",
    ),
    ingredients: [ING.creamCheese, ING.iceCream, ING.pistachio, ING.raspberry],
    images: [IMG.strawberryMousse, IMG.berryCake],
    sizes: portion(),
    tags: ["yangi"],
    priceOnRequest: true,
  },

  // Pishiriqlar
  {
    id: 12,
    slug: "sinnabon",
    category: "pishiriqlar",
    name: L("Sinnabon bulochka", "Булочка Синнабон", "Cinnabon roll"),
    shortDescription: L("Har kuni issiqqina pechdan.", "Каждый день горячие из печи.", "Warm from the oven every day."),
    description: L(
      "Issiqqina, yumshoqqina sinnabon bulochkalarimiz har kuni vipechkamizdan chiqadi.",
      "Тёплые и мягкие булочки Синнабон каждый день выходят из нашей печи.",
      "Warm, soft Cinnabon-style rolls come out of our oven every day.",
    ),
    ingredients: [ING.dough, ING.cinnamon, ING.creamCheese],
    images: [IMG.brownies, IMG.coffeeTable],
    sizes: piece(30_000),
    tags: ["hit"],
    source: IG("DfzAiq3kU2n"),
  },
  {
    id: 13,
    slug: "tvorojniy-pirog",
    category: "pishiriqlar",
    name: L("Tvorojniy pirog", "Творожный пирог", "Curd-cheese pie"),
    shortDescription: L("Butun, yarim yoki 1/8 qism.", "Целый, половина или 1/8.", "Whole, half or a 1/8 slice."),
    description: L(
      "Tvorogli pirog — butun, yarim yoki 1/8 qism holida.",
      "Творожный пирог — целиком, половиной или 1/8 частью.",
      "Curd-cheese pie — whole, half or by the 1/8 slice.",
    ),
    ingredients: [ING.tvorog, ING.dough],
    images: [IMG.lemonTart, IMG.nyCheesecake],
    sizes: [
      { id: "8-1", label: L("1/8 qism", "1/8 часть", "1/8 slice"), price: 40_000 },
      { id: "yarim", label: L("Yarim", "Половина", "Half"), price: 150_000 },
      { id: "butun", label: L("Butun", "Целый", "Whole"), price: 300_000 },
    ],
    tags: [],
    source: IG("DgExZOfCrSP"),
  },

  // Desertlar
  {
    id: 14,
    slug: "ari-ini",
    category: "desertlar",
    name: L("Ari ini", "«Пчелиное гнездо»", "Bee's nest"),
    shortDescription: L("Olchali desert.", "Десерт с вишней.", "A cherry dessert."),
    description: L(
      "Mijozlarimiz sevgan «Ari ini» deserti, olcha bilan.",
      "Любимый гостями десерт «Пчелиное гнездо» с вишней.",
      "Our guests' favourite “Bee's nest” dessert with sour cherries.",
    ),
    ingredients: [ING.cherry, ING.cream, ING.honey],
    images: [IMG.pannaCotta, IMG.strawberryMousse],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
  {
    id: 15,
    slug: "olcha-iriska-zavarnoy",
    category: "desertlar",
    name: L("Olcha-Iriska zavarnoy", "Заварное Вишня-Ириска", "Cherry & toffee choux"),
    shortDescription: L("Trenddagi zavarnoy pirojniy.", "Трендовое заварное пирожное.", "Our trending choux pastry."),
    description: L(
      "Zavarnoy xamirdan pirojniy — olcha va iriska bilan.",
      "Заварное пирожное с вишней и ириской.",
      "A choux pastry with sour cherry and toffee.",
    ),
    ingredients: [ING.choux, ING.cherry, ING.toffee],
    images: [IMG.chocolatePieces, IMG.fondant],
    sizes: portion(),
    tags: ["yangi"],
    priceOnRequest: true,
  },
  {
    id: 16,
    slug: "idishli-tort",
    category: "desertlar",
    name: L("Idishli tort", "Торт в баночке", "Cake in a jar"),
    shortDescription: L("Tort — qulay idishda.", "Торт в удобной баночке.", "Cake in a handy jar."),
    description: L(
      "Tortimiz qulay idishda — olib ketish va sovg'a qilish uchun.",
      "Наш торт в удобной баночке — взять с собой или подарить.",
      "Our cake in a handy jar — to take away or give as a gift.",
    ),
    ingredients: [ING.cream, ING.strawberry],
    images: [IMG.strawberryMousse, IMG.pannaCotta],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },

  // Ichimliklar (bar: ☕🧋🍵)
  {
    id: 17,
    slug: "kofe",
    category: "ichimliklar",
    name: L("Kofe", "Кофе", "Coffee"),
    shortDescription: L("Barimizdan — desert yoniga.", "Из нашего бара — к десерту.", "From our bar — to go with dessert."),
    description: L("Bar 11:00 dan 23:00 gacha ochiq.", "Бар открыт с 11:00 до 23:00.", "The bar is open 11:00–23:00."),
    ingredients: [],
    images: [IMG.coffeeCups, IMG.coffeeTable],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
  {
    id: 18,
    slug: "bubble-tea",
    category: "ichimliklar",
    name: L("Bubble tea", "Бабл-ти", "Bubble tea"),
    shortDescription: L("Tapiokali sutli choy.", "Молочный чай с тапиокой.", "Milk tea with tapioca."),
    description: L("Bar 11:00 dan 23:00 gacha ochiq.", "Бар открыт с 11:00 до 23:00.", "The bar is open 11:00–23:00."),
    ingredients: [],
    images: [IMG.icedTea],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
  {
    id: 19,
    slug: "matcha",
    category: "ichimliklar",
    name: L("Matcha", "Матча", "Matcha"),
    shortDescription: L("Yashil choy-matcha.", "Зелёный чай матча.", "Green matcha tea."),
    description: L("Bar 11:00 dan 23:00 gacha ochiq.", "Бар открыт с 11:00 до 23:00.", "The bar is open 11:00–23:00."),
    ingredients: [],
    images: [IMG.matcha],
    sizes: portion(),
    tags: [],
    priceOnRequest: true,
  },
];

/* ---------- queries (swap for API calls later) ---------- */

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestseller);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const same = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
  const others = PRODUCTS.filter((p) => p.isBestseller && p.id !== product.id && p.category !== product.category);
  return [...same, ...others].slice(0, limit);
}

export function minPrice(product: Product): number {
  return Math.min(...product.sizes.map((s) => s.price));
}
