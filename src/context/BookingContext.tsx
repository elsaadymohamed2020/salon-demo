'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CONFIG } from '@/config/salon';
import type { Service } from '@/data/services';
import { staffById } from '@/data/staff';
import { fmtMinutes, getDates, type Slot } from '@/lib/slots';
import { assignStaff, slotsFor } from '@/lib/availability';
import { toISO } from '@/lib/dates';
import { useStore } from '@/store/salon-store';
import { bestOffer, type Campaign } from '@/lib/campaigns';
import { useLang } from './LangContext';

export type Confirmed = { when: string; waUrl: string; staffId: string; apptId: string };

type BookingCtx = {
  step: number;
  service: Service | null;
  offer: { campaign: Campaign; price: number } | null;
  staffId: string; // 'any' or a staff id
  dateIdx: number;
  slot: number | null;
  name: string;
  phone: string;
  errs: { name: boolean; phone: boolean };
  confirmed: Confirmed | null;
  dates: Date[];
  slots: Slot[];
  chooseService: (id: number, fromOutside?: boolean, staffId?: string) => void;
  pickStaff: (id: string) => void;
  pickDate: (i: number) => void;
  pickSlot: (m: number) => void;
  goStep: (n: number) => void;
  setName: (v: string) => void;
  setPhone: (v: string) => void;
  confirmBooking: () => void;
  resetBooking: () => void;
};

const Ctx = createContext<BookingCtx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const { t, nm, fmtPrice, fmtDate } = useLang();
  const store = useStore();
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<number | null>(null);
  const [staffId, setStaffId] = useState('any');
  const [dateIdx, setDateIdx] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errs, setErrs] = useState({ name: false, phone: false });
  const [confirmed, setConfirmed] = useState<Confirmed | null>(null);

  const dates = useMemo(() => getDates(), []);
  const service = store.services.find((s) => s.id === serviceId) ?? null;
  // Active website campaigns discount the booking automatically.
  const offer = service ? bestOffer(service, store.campaigns) : null;
  const durOf = useCallback((id: number) => store.serviceById(id)?.dur ?? 60, [store]);
  // Availability comes from the shared appointment book, so dashboard bookings block slots here.
  const slots = useMemo(
    () => (service && store.ready ? slotsFor(dates[dateIdx] ?? dates[0], service, staffId, store.appts, durOf) : []),
    [service, staffId, dates, dateIdx, store.ready, store.appts, durOf],
  );

  /* From the booking panel: just select. From anywhere else on the page (menu, team, journal):
     select, skip straight to picking a time, and scroll the booking panel into view. */
  const chooseService = useCallback((id: number, fromOutside = false, staff?: string) => {
    setServiceId(id);
    setSlot(null);
    setConfirmed(null);
    setStaffId(staff ?? 'any');
    if (fromOutside) {
      setStep(2);
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const pickStaff = useCallback((id: string) => {
    setStaffId(id);
    setSlot(null);
  }, []);

  const pickDate = useCallback((i: number) => {
    setDateIdx(i);
    setSlot(null);
  }, []);

  const pickSlot = useCallback((m: number) => setSlot(m), []);
  const goStep = useCallback((n: number) => setStep(n), []);

  const confirmBooking = useCallback(() => {
    const okName = name.trim().length > 0;
    const cleanPhone = phone.replace(/\D/g, '');
    const okPhone = /^01[0-9]{9}$/.test(cleanPhone);
    setErrs({ name: !okName, phone: !okPhone });
    if (!okName || !okPhone || !service || slot == null) return;
    const day = dates[dateIdx] ?? dates[0];
    const iso = toISO(day);
    const who = staffId === 'any' ? assignStaff(iso, service, slot, store.appts, durOf) : staffId;
    const charged = offer ? offer.price : service.price;
    const appt = store.addAppt({
      clientName: name.trim(),
      phone: cleanPhone,
      serviceId: service.id,
      staffId: who,
      date: iso,
      start: slot,
      status: 'pending',
      source: 'online',
      deposit: charged >= 700 ? 150 : undefined,
      campaignId: offer?.campaign.id,
      price: offer ? charged : undefined,
    });
    const when = `${fmtDate(day)} — ${fmtMinutes(slot)}`;
    const stylist = staffById(who);
    const msg = `${t('bookedMsg')}👤 ${name.trim()}\n📱 ${cleanPhone}\n💇‍♀️ ${nm(service)}${stylist ? ` — ${nm(stylist.name)}` : ''}\n📅 ${when}\n💰 ${fmtPrice(charged)}${offer ? ` (${offer.campaign.code})` : ''}`;
    // The booking also opens a conversation in the dashboard inbox.
    store.startThread('website', appt.clientId, `${t('threadBooked')}${nm(service)} — ${when}`, t('threadReply'));
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setConfirmed({ when, waUrl, staffId: who, apptId: appt.id });
  }, [name, phone, service, offer, slot, dates, dateIdx, staffId, store, durOf, t, nm, fmtPrice, fmtDate]);

  const resetBooking = useCallback(() => {
    setServiceId(null);
    setStaffId('any');
    setSlot(null);
    setStep(1);
    setConfirmed(null);
    setName('');
    setPhone('');
    setErrs({ name: false, phone: false });
  }, []);

  const value: BookingCtx = {
    step, service, offer, staffId, dateIdx, slot, name, phone, errs, confirmed, dates, slots,
    chooseService, pickStaff, pickDate, pickSlot, goStep, setName, setPhone, confirmBooking, resetBooking,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBooking(): BookingCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
  return ctx;
}
