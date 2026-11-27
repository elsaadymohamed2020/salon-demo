# صالون لوميير (ديمو) — Salon Booking Demo

صفحة حجز تجريبية لكوافير (عربي RTL أولاً + إنجليزي)، مبنية بـ **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

A bilingual (Arabic-first RTL + English) salon booking demo built with **Next.js 14 (App Router), TypeScript and Tailwind CSS**. Services with prices, a working 3-step booking flow with live slot logic, WhatsApp confirmation via `wa.me`, and an interactive WhatsApp bot simulation.

## الواجهتين / Two sides, one demo

| URL | |
| --- | --- |
| `/` | موقع الصالون للعميلات — The public salon website |
| `/admin` | لوحة تحكم الصالون — Salon Dashboard (overview, calendar, appointments, inbox, clients, campaigns & offers, products & stock, team, services & prices) |

- **الحملات / Campaigns** (`/admin/campaigns`): عرض بخصم + جمهور + رسالة واتساب + كارت على الموقع. الحملات النشطة بتظهر في قسم "العروض" وبتخصم تلقائيًا في الحجز. — Offer + audience + WhatsApp message + website card; active ones appear in the site's Offers section and discount bookings automatically. Seed data: `src/lib/campaigns.ts`.
- **الرسائل / Inbox** (`/admin/inbox`): رسايل واتساب وإنستجرام وماسنجر وشات الموقع في مكان واحد، وأي حجز من الموقع بيفتح محادثة. — One inbox for every channel; website bookings open a thread. Seed: `src/data/inbox.ts`.
- **المنتجات / Products** (`/admin/products`): المخزون والأسعار واللي يظهر في متجر الموقع. — Stock, prices and what appears in the website shop. Seed: `src/data/products.ts`.

الاتنين بيشتغلوا على نفس البيانات التجريبية (`src/store/salon-store.tsx`): أي حجز من الموقع بيظهر فورًا في الكالندر وفيه إشعار، وأي تعديل في الأسعار من اللوحة بيظهر على الموقع، والمواعيد المحجوزة من اللوحة بتتقفل على الموقع.

Both sides share one demo appointment book (`src/store/salon-store.tsx`): a website booking lands in the dashboard calendar with a notification, price edits in the dashboard show on the website, and slots booked from the dashboard close on the website. The seed (3 weeks of history + 10 days ahead) is generated per date; visitor changes are saved in `localStorage`, sync live across open tabs, and "Reset demo" in the sidebar clears them. There is no backend and no login — it's a demo.

## التشغيل محليًا / Run locally

```bash
npm install
npm run dev    # http://localhost:3000
```

## البناء للإنتاج / Production build

```bash
npm run build
npm start
```

## النشر على Vercel / Deploy to Vercel

Push this repo to GitHub, then in Vercel: **Add New → Project → Import** this repository. Framework is auto-detected (Next.js), no extra config needed. Every push to `main` redeploys automatically.

## التعديل لأي صالون تاني / Rebrand for another salon

الديمو بيستخدم اسم محايد ("لوميير") ورقم واتساب تجريبي، عشان ينفع يتبعت لأي صالون.
The demo uses a neutral brand ("Lumière") and a placeholder WhatsApp number, so one link can be shown to any salon.

كل بيانات الصالون في مكان واحد — All salon data lives in three files:

- `src/config/salon.ts` — اسم الصالون، رقم الواتساب، مواعيد الشغل، المدينة، ملاحظة العربون (name, WhatsApp number, working hours, city, deposit note)
- `src/data/services.ts` — الخدمات والأسعار والمدد (services, prices, durations)
- `src/data/posts.ts` — المدوّنة: مقالات، فيديوهات، ومن شغلنا (journal: articles, videos, past work). لفيديو حقيقي حطي ملف `.mp4` في `public/videos/` واكتبي مساره في `video` — To use a real clip, drop an `.mp4` in `public/videos/` and set the post's `video` path; otherwise the post's `images` play as an animated reel.

الترجمات في `src/lib/i18n.ts`، ومنطق المواعيد في `src/lib/slots.ts`.

## Structure

```
src/
  app/            Next.js App Router entry (layout, page, globals.css — design tokens)
  components/     Nav, Hero, Ribbon, Services, About, Gallery, Team, Testimonials, Journal,
                  Booking, BotDemo, Visit, Footer, FloatingWhatsApp, Preloader, Cursor
  components/magic/  Motion primitives (split-words, magnetic, tilt, marquee, number-ticker…)
  context/        LangContext (AR/EN + RTL/LTR), BookingContext, ThemeContext (light / dark)
  config/         Per-salon config
  data/           Services, categories, journal posts
  lib/            i18n dictionary, slot engine, hooks
```

> ملاحظة: المواعيد والأسعار في الديمو أمثلة قابلة للتعديل، ومفيش حجز حقيقي بيتبعت من الصفحة.
> Demo note: slots and prices are editable examples; no real booking is sent from this page.
