'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CONFIG } from '@/config/salon';
import { SERVICES, type Service } from '@/data/services';
import { fmtMinutes, getDates, getSlots, type Slot } from '@/lib/slots';
import { useLang } from './LangContext';

export type Confirmed = { when: string; waUrl: string };

type BookingCtx = {
  step: number;
  service: Service | null;
  dateIdx: number;
  slot: number | null;
  name: string;
  phone: string;
  errs: { name: boolean; phone: boolean };
  confirmed: Confirmed | null;
  dates: Date[];
  slots: Slot[];
  chooseService: (id: number, scroll?: boolean) => void;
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
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<number | null>(null);
  const [dateIdx, setDateIdx] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errs, setErrs] = useState({ name: false, phone: false });
  const [confirmed, setConfirmed] = useState<Confirmed | null>(null);

  const dates = useMemo(() => getDates(), []);
  const service = SERVICES.find((s) => s.id === serviceId) ?? null;
  const slots = useMemo(
    () => (service ? getSlots(dates[dateIdx] ?? dates[0], service) : []),
    [service, dates, dateIdx]
  );

  /* From the booking panel: just select. From anywhere else on the page (menu, team):
     select, skip straight to picking a time, and scroll the booking panel into view. */
  const chooseService = useCallback((id: number, fromOutside = false) => {
    setServiceId(id);
    setSlot(null);
    setConfirmed(null);
    if (fromOutside) {
      setStep(2);
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }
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
    const when = `${fmtDate(dates[dateIdx] ?? dates[0])} — ${fmtMinutes(slot)}`;
    const msg = `${t('bookedMsg')}👤 ${name.trim()}\n📱 ${cleanPhone}\n💇‍♀️ ${nm(service)}\n📅 ${when}\n💰 ${fmtPrice(service.price)}`;
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setConfirmed({ when, waUrl });
  }, [name, phone, service, slot, dates, dateIdx, t, nm, fmtPrice, fmtDate]);

  const resetBooking = useCallback(() => {
    setServiceId(null);
    setSlot(null);
    setStep(1);
    setConfirmed(null);
    setName('');
    setPhone('');
    setErrs({ name: false, phone: false });
  }, []);

  const value: BookingCtx = {
    step, service, dateIdx, slot, name, phone, errs, confirmed, dates, slots,
    chooseService, pickDate, pickSlot, goStep, setName, setPhone, confirmBooking, resetBooking,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBooking(): BookingCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
  return ctx;
}
