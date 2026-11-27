# Chizkeyk.uz — demo sayt

Marketing + buyurtma sayti (Next.js 16 App Router, TypeScript, Tailwind v4, Framer Motion, Zustand).
Backend yo'q — barcha ma'lumotlar `src/data/*.ts` da. Buyurtmalar Telegram deep link (`t.me/chizkeykuz_admin?text=…`) orqali yuboriladi.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Tuzilma

```
src/
  app/                 sahifalar: /, /menyu, /menyu/[slug], /buyurtma-tort, /biz-haqimizda
                       + sitemap.ts, robots.ts, opengraph-image.tsx
  components/
    layout/            Header, Footer, MobileBar, TelegramFab, JsonLd (Bakery)
    home/              Hero, TrustStrip, Bestsellers, CustomCakePromo, CoffeeBar, Reviews, InstagramGrid, Location
    menu/              MenuBrowser (kategoriya tablari, ?k=<kategoriya>)
    product/           ProductCard, AddToCart, QuickAdd, ProductGallery
    cart/              CartDrawer, CheckoutForm, CartHydrator
    order/             CustomCakeForm
    ui/                Icons, Field, Reveal, Toast, QuantityStepper, …
  data/                products, categories, reviews, instagram, site (aloqa ma'lumotlari)
  lib/                 format.ts (narx + Telegram xabar), phone.ts (+998 mask), images.ts, date.ts
  store/               cart.ts (Zustand + localStorage), toast.ts
  types/               Product, Category, CartItem, Order, CustomCakeOrder, Review
```

## Ishga tushirishdan oldin almashtirish kerak

- `src/data/site.ts` — manzil, telefon, xarita koordinatalari, `NEXT_PUBLIC_SITE_URL`.
- `src/lib/images.ts` — Unsplash placeholder rasmlar → haqiqiy mahsulot rasmlari.
- `src/data/products.ts` — narxlar namunaviy.

## Django REST ga ulash

`src/types` dagi turlar API shakliga mos. `src/data/products.ts` dagi `getProductBySlug`, `getBestsellers` va h.k.
funksiyalarni `fetch` chaqiruvlariga almashtirish yetarli; buyurtma uchun `buildOrderMessage` o'rniga `Order` obyektini POST qilish mumkin.


## Tillar (UZ / RU / EN)

- Barcha sahifalar `src/app/[lang]/` ichida: `/uz`, `/ru`, `/en`. `src/proxy.ts` tilsiz manzillarni (`/menyu` → `/uz/menyu`) yo'naltiradi: avval `NEXT_LOCALE` cookie, keyin brauzer tili, aks holda `uz`.
- Matnlar: `src/i18n/dictionaries/{uz,ru,en}.ts` (`uz` — asosiy, `ru`/`en` turi tekshiriladi).
- Mahsulot nomlari/tavsiflari: `src/data/products.ts` da `{ uz, ru, en }` ko'rinishida.
- Server komponentlarda `getI18n()`, client komponentlarda `useI18n()`.
- Shriftlar: Onest (matn) + Playfair Display (sarlavhalar), ikkalasi ham kirillchani qo'llaydi.
