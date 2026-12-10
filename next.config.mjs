/** @type {import('next').NextConfig} */
const nextConfig = {
  // Статический экспорт убран: форме брифа нужен серверный роут /api/brief,
  // чтобы токен Telegram-бота оставался на сервере, а не в браузере.
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
