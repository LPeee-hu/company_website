// src/data/zumi.ts – a Zumi projektoldal tartalma
// Forrás: task_2 modulok (lib/features), ADR 0002 (árazás). Csak meglévő funkció szerepelhet.
import type { ProjectData } from './project';

export const zumi: ProjectData = {
  id: 'zumi',
  name: 'Zumi',
  accent: '#ff7a3d',
  tagline: {
    en: 'The operating system for modern families.',
    hu: 'Az operációs rendszer modern családoknak.',
  },
  intro: {
    en: 'Tasks, calendar, money and shopping in one shared space – so everyone in the family sees the same picture.',
    hu: 'Feladatok, naptár, pénzügyek és bevásárlás egy közös helyen – hogy a családban mindenki ugyanazt lássa.',
  },
  heroShots: [2, 1, 4],
  shotCount: 10,
  idea: {
    en: 'A family runs like a small company: deadlines, budgets, shopping and appointments. Zumi gives it one shared place to run from.',
    hu: 'Egy család úgy működik, mint egy kis cég: határidők, büdzsé, bevásárlás, időpontok. A Zumi ehhez ad egy közös helyet.',
  },
  problem: {
    en: 'Chores live in chat threads, appointments in separate calendars, the shopping list on a scrap of paper – and nobody knows who is doing what.',
    hu: 'A teendők üzenetváltásokban, az időpontok külön naptárakban, a bevásárlólista egy cetlin vannak – és senki sem tudja, ki mit csinál.',
  },
  solution: {
    en: 'One app for the whole family, updated in real time. The Today screen shows what matters now, and you decide who sees each item.',
    hu: 'Egyetlen alkalmazás az egész családnak, valós idejű frissítéssel. A Ma képernyő megmutatja, mi fontos most, és te döntöd el, ki mit lát.',
  },
  features: [
    { shot: 1, title: { en: 'Today', hu: 'Ma' }, desc: { en: 'Open the app and see what needs attention: overdue items, today’s tasks and appointments in one view.', hu: 'Nyisd meg az appot, és látod, mire kell figyelni: lejárt tételek, a mai feladatok és időpontok egy nézetben.' } },
    { shot: 2, title: { en: 'Tasks', hu: 'Feladatok' }, desc: { en: 'Assign chores, split them into steps and set them to repeat. Everyone knows what’s theirs.', hu: 'Kioszthatod a teendőket, lépésekre bonthatod és ismétlődővé teheted. Mindenki tudja, mi az övé.' } },
    { shot: 4, title: { en: 'Calendar', hu: 'Naptár' }, desc: { en: 'A shared family calendar for events, appointments and everything with a date.', hu: 'Közös családi naptár eseményekhez, időpontokhoz és mindenhez, aminek dátuma van.' } },
    { shot: 3, title: { en: 'Shopping list', hu: 'Bevásárlólista' }, desc: { en: 'One list for the whole family, updated in real time while you shop.', hu: 'Egy lista az egész családnak, ami vásárlás közben is valós időben frissül.' } },
    { shot: 5, title: { en: 'Finances', hu: 'Pénzügyek' }, desc: { en: 'Shared expenses, recurring items and savings goals – the family budget at a glance.', hu: 'Közös kiadások, ismétlődő tételek és megtakarítási célok – a családi büdzsé egy pillantásra.' } },
    { shot: 6, title: { en: 'Kids’ wallet', hu: 'Gyerek pénztárca' }, desc: { en: 'Each child has their own wallet with money received, spending and savings goals.', hu: 'Minden gyereknek saját pénztárcája van: kapott pénz, költés és megtakarítási célok.' } },
    { shot: 7, title: { en: 'Who can see it', hu: 'Ki látja' }, desc: { en: 'Share an item with the whole family, only the parents, or keep it to yourself.', hu: 'Egy tételt megoszthatsz az egész családdal, csak a szülőkkel, vagy megtarthatod magadnak.' } },
    { shot: 8, title: { en: 'Countdowns', hu: 'Visszaszámlálók' }, desc: { en: 'Holidays, birthdays, trips – see how many days are left, and share a countdown with a link.', hu: 'Szünet, születésnap, utazás – lásd, hány nap van hátra, és oszd meg a visszaszámlálót linkkel.' } },
  ],
  steps: [
    { en: ['Create your family', 'Set up a family space and invite the others.'], hu: ['Hozd létre a családot', 'Készíts családi teret, és hívd meg a többieket.'] },
    { en: ['Add what matters', 'Tasks, events, expenses and shopping items – each with who can see it.'], hu: ['Vedd fel, ami fontos', 'Feladatok, események, kiadások és bevásárlás – mindegyiknél te döntöd el, ki látja.'] },
    { en: ['Stay in sync', 'Everyone sees changes in real time, with reminders when something is due.'], hu: ['Legyetek szinkronban', 'Mindenki valós időben látja a változásokat, és emlékeztetőt kap, ha valami esedékes.'] },
  ],
  tech: ['Flutter', 'Supabase'],
  extras: {
    en: ['Family contacts', 'Notifications', 'Home screen widgets', 'Dark mode'],
    hu: ['Családi névjegyek', 'Értesítések', 'Kezdőképernyő-widgetek', 'Sötét mód'],
  },
  platforms: ['iOS', 'Android', 'Web'],
  pricing: [
    { title: { en: '30-day free trial', hu: '30 napos ingyenes próba' }, desc: { en: 'Every feature, from day one.', hu: 'Minden funkció, az első naptól.' } },
    { title: { en: 'One family subscription', hu: 'Egy családi előfizetés' }, desc: { en: 'Monthly or yearly. One payer, the whole family included.', hu: 'Havi vagy éves. Egy fizető, az egész család benne van.' } },
  ],
};
