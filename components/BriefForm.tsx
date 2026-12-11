"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { assetOptions, budgetOptions, goalOptions, sectionOptions } from "@/lib/brief";
import { whatsappLink } from "@/lib/site";

// ?type=coffee с первого экрана → подставляем бизнес в первый вопрос
const typeLabels: Record<string, string> = {
  coffee: "Кофейня",
  salon: "Салон красоты",
  denta: "Стоматология",
  autoservice: "Автосервис",
  stroi: "Строительная компания",
};

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; text: string };

const inputCls =
  "mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors hover:border-ink/40 focus:border-cobalt focus:outline-none";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-medium">{label}</span>
      {hint && <span className="mt-0.5 block text-sm text-muted">{hint}</span>}
      {children}
    </label>
  );
}

/** Группа «чипсов»: несколько вариантов (checkbox) или один (radio) */
function Chips({
  name,
  legend,
  hint,
  options,
  type = "checkbox",
}: {
  name: string;
  legend: string;
  hint?: string;
  options: readonly string[];
  type?: "checkbox" | "radio";
}) {
  return (
    <fieldset>
      <legend className="font-medium">{legend}</legend>
      {hint && <p className="mt-0.5 text-sm text-muted">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type={type} name={name} value={o} className="peer sr-only" />
            <span className="block rounded-full border border-line bg-card px-4 py-2 text-[0.95rem] transition-colors select-none peer-checked:border-cobalt peer-checked:bg-cobalt peer-checked:text-night peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt hover:border-ink/40">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Group({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-ink pt-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <span className="text-4xl font-semibold tracking-[-0.04em] text-cobalt tabular-nums">{n}</span>
        <h2 className="mt-2 text-xl font-semibold">{title}</h2>
      </div>
      <div className="space-y-7 lg:col-span-8">{children}</div>
    </section>
  );
}

export default function BriefForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const businessRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    const label = type && typeLabels[type];
    if (label && businessRef.current && !businessRef.current.value) businessRef.current.value = `${label}. `;
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return; // защита от двойной отправки

    const fd = new FormData(e.currentTarget);
    const text = (k: string) => String(fd.get(k) ?? "");
    const payload = {
      name: text("name"),
      contact: text("contact"),
      business: text("business"),
      city: text("city"),
      goals: fd.getAll("goals"),
      clients: text("clients"),
      advantage: text("advantage"),
      assets: fd.getAll("assets"),
      sections: fd.getAll("sections"),
      references: text("references"),
      domain: text("domain"),
      deadline: text("deadline"),
      budget: text("budget"),
      comment: text("comment"),
      website: text("website"), // honeypot
    };

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/brief/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Не получилось отправить");
      setStatus({ kind: "done" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus({ kind: "error", text: err instanceof Error ? err.message : "Не получилось отправить" });
    }
  }

  if (status.kind === "done") {
    return (
      <div className="rounded-3xl border border-line bg-card p-8 sm:p-12">
        <p className="text-5xl">🙌</p>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">Спасибо, анкета у меня</h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">
          Посмотрю ответы и напишу вам в течение дня: предложу, каким может быть сайт, сколько это
          стоит и когда будет готово.
        </p>
        <a
          href="/"
          className="mt-8 inline-block rounded-full bg-cobalt px-6 py-3.5 font-semibold text-night transition-colors hover:bg-cobalt-deep"
        >
          Вернуться на сайт
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-14">
      <Group n={1} title="О вашем бизнесе">
        <Field label="Чем вы занимаетесь? *" hint="Название и пара предложений о том, что вы делаете">
          <textarea ref={businessRef} name="business" required rows={3} maxLength={1000} className={inputCls} />
        </Field>
        <Field label="В каком городе работаете?">
          <input name="city" maxLength={100} className={inputCls} placeholder="Например, Усть-Каменогорск" />
        </Field>
        <Field label="Кто ваши клиенты?" hint="Кто к вам обычно приходит: возраст, чем занимаются">
          <textarea name="clients" rows={2} maxLength={1000} className={inputCls} />
        </Field>
        <Field label="Почему клиенты выбирают вас, а не конкурентов?">
          <textarea name="advantage" rows={2} maxLength={1000} className={inputCls} />
        </Field>
      </Group>

      <Group n={2} title="Каким будет сайт">
        <Chips
          name="goals"
          legend="Что человек должен сделать на сайте?"
          hint="Можно выбрать несколько"
          options={goalOptions}
        />
        <Chips name="sections" legend="Какие разделы нужны?" options={sectionOptions} />
        <Chips name="assets" legend="Что у вас уже есть?" options={assetOptions} />
        <Field
          label="Какие сайты вам нравятся?"
          hint="Ссылки на 1–3 сайта, можно не из вашей сферы. И что в них нравится"
        >
          <textarea name="references" rows={3} maxLength={1000} className={inputCls} />
        </Field>
      </Group>

      <Group n={3} title="Сроки и контакты">
        <Field label="Есть ли у вас домен (адрес сайта)?">
          <input name="domain" maxLength={200} className={inputCls} placeholder="Например, mysalon.kz или «нет»" />
        </Field>
        <Field label="К какому сроку нужен сайт?">
          <input name="deadline" maxLength={200} className={inputCls} placeholder="Например, к концу января" />
        </Field>
        <Chips name="budget" type="radio" legend="Примерный бюджет" options={budgetOptions} />
        <Field label="Что-то ещё хотите добавить?">
          <textarea name="comment" rows={3} maxLength={2000} className={inputCls} />
        </Field>
        <div className="grid gap-7 sm:grid-cols-2">
          <Field label="Как к вам обращаться? *">
            <input name="name" required maxLength={100} autoComplete="name" className={inputCls} />
          </Field>
          <Field label="Телефон / WhatsApp / Telegram *">
            <input
              name="contact"
              required
              minLength={3}
              maxLength={100}
              autoComplete="tel"
              className={inputCls}
              placeholder="+7 7__ ___ __ __"
            />
          </Field>
        </div>

        {/* Honeypot: человек это поле не видит, бот заполнит */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Сайт
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {status.kind === "error" && (
          <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-red-300">
            {status.text.replace(/\.$/, "")}.{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline">
              Написать в WhatsApp
            </a>
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status.kind === "sending"}
            className="rounded-full bg-cobalt px-7 py-4 text-lg font-semibold text-night transition-colors hover:bg-cobalt-deep disabled:cursor-wait disabled:opacity-60"
          >
            {status.kind === "sending" ? "Отправляю…" : "Отправить анкету"}
          </button>
          <p className="text-sm text-muted">Обязательные поля отмечены *. Остальное по желанию.</p>
        </div>
      </Group>
    </form>
  );
}
