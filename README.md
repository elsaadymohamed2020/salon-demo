# صالون لوميير (ديمو) — Salon Booking Demo

صفحة حجز تجريبية لكوافير (عربي RTL أولاً + إنجليزي)، مبنية بـ **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

A bilingual (Arabic-first RTL + English) salon booking demo built with **Next.js 14 (App Router), TypeScript and Tailwind CSS**. Services with prices, a working 3-step booking flow with live slot logic, WhatsApp confirmation via `wa.me`, and an interactive WhatsApp bot simulation.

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

كل بيانات الصالون في مكان واحد — All salon data lives in two files:

- `src/config/salon.ts` — اسم الصالون، رقم الواتساب، مواعيد الشغل، المدينة، ملاحظة العربون (name, WhatsApp number, working hours, city, deposit note)
- `src/data/services.ts` — الخدمات والأسعار والمدد (services, prices, durations)

الترجمات في `src/lib/i18n.ts`، ومنطق المواعيد في `src/lib/slots.ts`.

## Structure

```
src/
  app/            Next.js App Router entry (layout, page, globals.css)
  components/     Nav, Hero, Services, Booking, BotDemo, Features, Footer, FloatingWhatsApp
  context/        LangContext (AR/EN + RTL/LTR), BookingContext (booking state)
  config/         Per-salon config
  data/           Services & categories
  lib/            i18n dictionary, slot engine, hooks
```

> ملاحظة: المواعيد والأسعار في الديمو أمثلة قابلة للتعديل، ومفيش حجز حقيقي بيتبعت من الصفحة.
> Demo note: slots and prices are editable examples; no real booking is sent from this page.
