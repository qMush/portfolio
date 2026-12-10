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

## Страница «Бриф» (`/brief`)

Анкета для клиента. Ответы приходят тебе в Telegram и (по желанию) сохраняются в Supabase.

Файлы: `app/brief/page.tsx` (страница), `components/BriefForm.tsx` (форма),
`app/api/brief/route.ts` (сервер: отправка в Telegram и Supabase), `lib/brief.ts` (варианты ответов,
бюджеты — правь тут), `supabase/briefs.sql` (таблица + RLS).

> Сайт больше не статический (`output: "export"` убран): форме нужен серверный роут, чтобы токен бота
> не попал в браузер. Vercel это поддерживает сам. Если в настройках проекта на Vercel вручную
> указан Output Directory `out` — сотри его (Settings → Build and Deployment).

### Настройка

1. **Telegram.** Создай бота у @BotFather → получишь токен. Напиши своему боту любое сообщение.
   Открой в браузере `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и найди `"chat":{"id":...}` —
   это `TELEGRAM_CHAT_ID`.
2. **Supabase (необязательно).** Создай проект → SQL Editor → вставь `supabase/briefs.sql` → Run.
   URL и anon key возьми в Project Settings → API. `service_role` ключ сюда НЕ нужен.
3. Скопируй `.env.example` в `.env.local` и впиши значения (для `npm run dev`).
4. Те же переменные добавь в Vercel: Settings → Environment Variables → Production → Redeploy.

Защита: honeypot-поле от ботов, лимит 5 отправок с IP за 10 минут, проверка и обрезка всех полей
на сервере, в Supabase анониму можно только добавлять строки, читать нельзя.
