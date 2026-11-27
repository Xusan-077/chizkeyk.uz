import type { Review } from "@/types";

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: { uz: "Madina R.", ru: "Мадина Р.", en: "Madina R." },
    rating: 5,
    product: { uz: "Nyu-York klassik", ru: "Нью-Йорк классический", en: "Classic New York" },
    text: {
      uz: "Toshkentda yegan eng mayin chizkeykim! Endi har hafta oilam bilan buyurtma qilamiz.",
      ru: "Самый нежный чизкейк, который я ела в Ташкенте! Теперь заказываем всей семьёй каждую неделю.",
      en: "The silkiest cheesecake I've had in Tashkent! Now our family orders every week.",
    },
  },
  {
    id: 2,
    author: { uz: "Jasur T.", ru: "Джасур Т.", en: "Jasur T." },
    rating: 5,
    product: { uz: "Buyurtma torti", ru: "Торт на заказ", en: "Custom cake" },
    text: {
      uz: "Qizimning tug'ilgan kuniga tort buyurtma qildik — dizayn rasmdagidan ham chiroyli chiqdi. Rahmat!",
      ru: "Заказали торт на день рождения дочки — получился даже красивее, чем на фото. Спасибо!",
      en: "We ordered a cake for our daughter's birthday — it came out even prettier than the photo. Thank you!",
    },
  },
  {
    id: 3,
    author: { uz: "Dilnoza A.", ru: "Дилноза А.", en: "Dilnoza A." },
    rating: 5,
    product: { uz: "Qulupnayli chizkeyk", ru: "Клубничный чизкейк", en: "Strawberry cheesecake" },
    text: {
      uz: "Qulupnay har doim yangi, shirinligi me'yorida. Telegram orqali buyurtma juda qulay.",
      ru: "Клубника всегда свежая, сладость в меру. Заказывать через Telegram очень удобно.",
      en: "The strawberries are always fresh and it's just sweet enough. Ordering via Telegram is so easy.",
    },
  },
  {
    id: 4,
    author: { uz: "Sardor M.", ru: "Сардор М.", en: "Sardor M." },
    rating: 5,
    product: { uz: "Tiramisu", ru: "Тирамису", en: "Tiramisu" },
    text: {
      uz: "Tiramisu va kapuchino — ishdan keyingi eng yaxshi kombinatsiya. Kofe bari ham zo'r.",
      ru: "Тирамису и капучино — лучшее сочетание после работы. Кофе-бар тоже отличный.",
      en: "Tiramisu and a cappuccino — the best after-work combo. The coffee bar is great too.",
    },
  },
  {
    id: 5,
    author: { uz: "Nigora X.", ru: "Нигора Х.", en: "Nigora Kh." },
    rating: 5,
    product: { uz: "Shokoladli tort", ru: "Шоколадный торт", en: "Chocolate cake" },
    text: {
      uz: "Shokoladli tort juda nam va boy ta'mli. Yetkazib berish o'z vaqtida, qadoqlash a'lo.",
      ru: "Шоколадный торт очень влажный и насыщенный. Доставили вовремя, упаковка отличная.",
      en: "The chocolate cake is so moist and rich. Delivered on time, beautifully packed.",
    },
  },
  {
    id: 6,
    author: { uz: "Bekzod U.", ru: "Бекзод У.", en: "Bekzod U." },
    rating: 5,
    product: { uz: "San Sebastyan", ru: "Сан-Себастьян", en: "San Sebastián" },
    text: {
      uz: "San Sebastyanni sinab ko'ring — ichi kremsimon, usti karamel. Do'stlarimga ham tavsiya qildim.",
      ru: "Попробуйте Сан-Себастьян — внутри кремовый, сверху карамель. Уже посоветовал друзьям.",
      en: "Try the San Sebastián — creamy inside, caramelised on top. I've recommended it to all my friends.",
    },
  },
];
