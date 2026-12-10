// Вопросы брифа и проверка ответов. Общие для формы и для сервера.

export const goalOptions = [
  "Позвонить",
  "Написать в WhatsApp",
  "Записаться",
  "Оставить заявку",
  "Купить",
  "Посмотреть работы",
] as const;

export const assetOptions = ["Логотип", "Фото работ", "Отзывы", "Тексты", "Ничего пока нет"] as const;

export const sectionOptions = [
  "Услуги",
  "Цены",
  "Галерея / работы",
  "Отзывы",
  "О нас",
  "Вопросы и ответы",
  "Контакты и карта",
] as const;

export const budgetOptions = [
  "До 100 000 ₸",
  "100–250 000 ₸",
  "250–500 000 ₸",
  "Больше 500 000 ₸",
  "Пока не знаю",
] as const;

export type Brief = {
  name: string;
  contact: string;
  business: string;
  city: string;
  goals: string[];
  clients: string;
  advantage: string;
  assets: string[];
  sections: string[];
  references: string;
  domain: string;
  deadline: string;
  budget: string;
  comment: string;
};

const LIMITS: Record<keyof Omit<Brief, "goals" | "assets" | "sections">, number> = {
  name: 100,
  contact: 100,
  business: 1000,
  city: 100,
  clients: 1000,
  advantage: 1000,
  references: 1000,
  domain: 200,
  deadline: 200,
  budget: 100,
  comment: 2000,
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Берём из списка только варианты, которые реально есть в форме */
const pick = (v: unknown, allowed: readonly string[]) =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => allowed.includes(x)))] : [];

/** Чистит присланные данные. Возвращает бриф или текст ошибки для пользователя. */
export function parseBrief(input: unknown): { ok: true; brief: Brief } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Пустая форма" };
  const d = input as Record<string, unknown>;

  const brief: Brief = {
    name: str(d.name, LIMITS.name),
    contact: str(d.contact, LIMITS.contact),
    business: str(d.business, LIMITS.business),
    city: str(d.city, LIMITS.city),
    goals: pick(d.goals, goalOptions),
    clients: str(d.clients, LIMITS.clients),
    advantage: str(d.advantage, LIMITS.advantage),
    assets: pick(d.assets, assetOptions),
    sections: pick(d.sections, sectionOptions),
    references: str(d.references, LIMITS.references),
    domain: str(d.domain, LIMITS.domain),
    deadline: str(d.deadline, LIMITS.deadline),
    budget: budgetOptions.includes(d.budget as never) ? (d.budget as string) : "",
    comment: str(d.comment, LIMITS.comment),
  };

  if (!brief.name) return { ok: false, error: "Напишите, как к вам обращаться" };
  if (brief.contact.length < 3) return { ok: false, error: "Оставьте телефон или ник в Telegram" };
  if (!brief.business) return { ok: false, error: "Расскажите в двух словах про ваш бизнес" };

  return { ok: true, brief };
}
