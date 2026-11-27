/* Shared easing: a long, soft "expo out" used across every reveal. */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const waLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
