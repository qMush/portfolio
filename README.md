# Egor Web: портфолио

Next.js (статический экспорт) + TypeScript + Tailwind 4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # готовая статика в out/
```

## Что править

Всё в одном файле: **`lib/site.ts`**.

- `whatsapp`, `telegram`, `email`: твои контакты (сейчас стоят заглушки);
- `area`: город или «по всему Казахстану»;
- `works`: тексты и ссылки на сайты из портфолио;
- `services`: услуги и цены.

Скриншоты сайтов лежат в `public/works/` (`<slug>-desktop.webp` 1440×900 и `<slug>-mobile.webp`).
Новый проект добавляется так: кладёшь два скриншота с новым slug и добавляешь объект в `works`.
