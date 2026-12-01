# Enchant Order

Next.js (App Router) + TypeScript + plain CSS.

    npm install
    cp .env.example .env.local   # add your GA, Clarity and AdSense IDs
    npm run dev

- **Item images:** drop PNGs named like `public/items/sword.png` (ids are in `lib/enchantData.ts`). Emoji show until you do.
- **Ads:** edit slot IDs and on/off in `config/ads.ts`; move an ad by moving `<AdSlot name="..." />`.
- **Site name, email, nav, footer links:** `config/site.ts`.
- **Colors and spacing:** top of `app/globals.css`.
- **Enchantments and items:** `lib/enchantData.ts`. Cost logic: `lib/solver.ts`.
