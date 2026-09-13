# АВРЕЛИЯ — jewelry e-commerce (Next.js + Bootstrap)

## Başlamaq üçün

1. Bu qovluğu VS Code-da aç.
2. Terminalda: `npm install`
3. Sonra: `npm run dev`
4. Brauzerdə aç: http://localhost:3000

## Struktur

- `app/page.js` — əsas səhifə, bütün hissələri birləşdirir
- `app/layout.js` — qlobal layout, Bootstrap CSS import
- `app/globals.css` — bütün dizayn (rənglər, tipoqrafiya, komponent stilləri)
- `components/` — Header, Hero, CategoryFilter, ProductGrid, ProductCard, CartDrawer, ProductModal, CheckoutModal, Footer
- `context/CartContext.js` — səbət üçün qlobal state (React Context)
- `data/products.js` — məhsul siyahısı (buradan real məhsullarınızı əlavə edin)
- `lib/format.js` — qiymət formatlaşdırma

## Növbəti addımlar

- Real ödəniş üçün backend + ödəniş provayderi (YooKassa, CloudPayments, Stripe) qoşulmalıdır.
- Real şəkillər üçün `components/GemPlaceholder.js` yerinə `next/image` ilə şəkil komponenti yazın.
- Sifarişləri saxlamaq üçün verilənlər bazası (Postgres, Supabase və s.) və API route lazımdır.
