import { site } from "@/config/site";

/**
 * Copy for the consultation form (B-17), `/konsultacia` and `/blagodarim` (T5). First person,
 * feminine forms; the visitor is „вие“.
 */

export const leadSection = {
  anchor: "konsultacia",
  /** Id of the form card itself, for links that should land exactly on the form. */
  formAnchor: "forma",
  label: "Заявка за безплатна консултация",
  title: "Започнете с информирано решение",
  lead: "Заявете своята първоначална консултация без никакъв ангажимент. Ще се свържа с вас в рамките на работния ден за кратък, конфиденциален разговор, в който да обсъдим вашите цели и реалните възможности на пазара",
  badge: "100% безплатно — от първия разговор до ключовете",
  contactsLabel: "Или ми се обадете направо",
  noScript: "Формата има нужда от JavaScript. Обадете ми се или ми пишете във Viber или WhatsApp.",
};

/**
 * Live availability next to the contact buttons (1b), from `site.office.openingHours`.
 * No reply-time promise beyond "after opening time" until the owner confirms one.
 */
export const availabilityCopy = {
  open: "На линия съм сега",
  openHint: "Обадете се или оставете заявка.",
  closed: "Извън работно време съм",
  /** Followed by when: "днес след 09:00", "утре след 09:00", "в понеделник след 09:00". */
  closedHint: "Оставете заявка — ще ви се обадя",
  today: "днес",
  tomorrow: "утре",
  after: "след",
  /** Index = weekday (0 = Sunday), with the right preposition for each. */
  onDay: [
    "в неделя",
    "в понеделник",
    "във вторник",
    "в сряда",
    "в четвъртък",
    "в петък",
    "в събота",
  ],
};

export const leadForm = {
  product: "Какво ви трябва?",
  name: "Име",
  phone: "Телефон",
  phonePlaceholder: "08X XXX XXXX",
  phoneHint: "Номер от чужбина — с код на държавата, напр. +49…",
  city: "Населено място",
  cityOptional: "Населено място (по желание)",
  amount: "Приблизителна сума (€)",
  method: "Как предпочитате да говорим?",
  time: "Удобно време",
  timeAny: "Изберете…",
  email: "Имейл (по желание)",
  emailHint: "Ще ви изпратя потвърждение, че съм получила заявката.",
  notes: "Пояснения (по желание)",
  notesPlaceholder: "Напр. имам кредит в … банка с лихва …",
  /** Calculator hand-off (1a): shown above the form, sent at the start of the notes. */
  handoff: "Изчислено в калкулатора",
  handoffHint: "Ще го видя заедно със заявката ви.",
  handoffRemove: "Премахни",
  handoffNotes: "От калкулатора:",
  more: "Още подробности",
  moreHint: "град, сума, удобно време, имейл, пояснения",
  consentBefore: "Запознах се с ",
  consentLink: "Политиката за поверителност",
  consentAfter: " и искам да се свържете с мен във връзка със запитването ми.",
  submit: "Изпратете заявката",
  sending: "Изпращам…",
  required: "задължително",
  errors: {
    summary: "Моля, поправете отбелязаните полета.",
    verification:
      "Не успях да потвърдя, че заявката е изпратена от човек. Опитайте отново след малко или ми се обадете.",
    rateLimit:
      "Изпратихте няколко заявки за кратко време. Опитайте отново след минута или ми се обадете.",
    failed:
      "Заявката не можа да бъде изпратена. Моля, опитайте отново или се свържете с мен директно:",
    network:
      "Няма връзка със сървъра. Проверете интернета си и опитайте отново или се свържете с мен директно:",
  },
};

/** Auto-reply email (FR-11); `/blagodarim` shows the same message. */
export const autoReply = {
  subject: `Получих заявката ви — ${site.person.name}`,
  title: "Благодаря ви! Получих успешно заявката ви.",
  text: "Ще се свържа с вас възможно най-скоро в работно време, по начина и времето, които сте избрали. Консултацията е безплатна и не ви задължава с нищо.",
  closing:
    "Радвам се, че се обърнахте към мен. Ще направя всичко възможно да намерим най-подходящото решение за вас.",
};

export const consultationPage = {
  title: "Безплатна консултация за кредит",
  label: "Безплатна консултация",
  heading: "Разкажете ми какво ви трябва.",
  intro:
    "Попълнете кратката заявка и ще ви се обадя, за да обсъдим целта ви, възможностите и следващите стъпки. Без ангажимент и без такса за вас.",
  description:
    "Заявете безплатна консултация за ипотечен, потребителски или бизнес кредит или рефинансиране. Обаждам се лично, без ангажимент.",
  faqTitle: "Преди да изпратите заявката",
};

export const thanksPage = {
  title: "Благодаря за заявката",
  label: "Заявката е изпратена",
  nextLabel: "Какво следва",
  nextTitle: "Първите стъпки заедно",
  meanwhile: "Докато чакате",
  meanwhileTitle: "Вижте предварително колко бихте плащали",
  calculatorsLink: "Пресметнете вноската си",
  homeLink: "Към началната страница",
};
