export type GiftScope = "journey" | "single";

export interface DayInfo {
  day: number;
  number: string;
  name: string;
  date: string;
  chapter: string;
  built: boolean;
}

export const DAYS: DayInfo[] = [
  { day: 1, number: "01", name: "Rose", date: "07 February", chapter: "Gather", built: true },
  { day: 2, number: "02", name: "Propose", date: "08 February", chapter: "Ask", built: true },
  { day: 3, number: "03", name: "Chocolate", date: "09 February", chapter: "Savour", built: true },
  { day: 4, number: "04", name: "Teddy", date: "10 February", chapter: "Hold", built: true },
  { day: 5, number: "05", name: "Promise", date: "11 February", chapter: "Keep", built: true },
  { day: 6, number: "06", name: "Hug", date: "12 February", chapter: "Stay", built: true },
  { day: 7, number: "07", name: "Kiss", date: "13 February", chapter: "Near", built: true },
  { day: 8, number: "08", name: "Valentine", date: "14 February", chapter: "Always", built: true },
];

export const ROSE_DAY = DAYS[0];
export const PROPOSE_DAY = DAYS[1];
export const CHOCOLATE_DAY = DAYS[2];
export const TEDDY_DAY = DAYS[3];
export const PROMISE_DAY = DAYS[4];
export const HUG_DAY = DAYS[5];
export const KISS_DAY = DAYS[6];
export const VALENTINE_DAY = DAYS[7];

export interface JourneyData {
  giver: string;
  receiver: string;
  message: string;
  scope: GiftScope;
  day: number;
  isSample: boolean;
}

export const SAMPLE_MESSAGE =
  "There are a hundred ordinary things I love about you — the way you tilt your head when you listen, the way your laugh arrives a second before mine.\n\nBut what I love most is how much like home you feel. This week is only a small way of saying what every day already knows.";

export const SAMPLE_JOURNEY: JourneyData = {
  giver: "Aarav",
  receiver: "Meera",
  message: SAMPLE_MESSAGE,
  scope: "journey",
  day: 1,
  isSample: true,
};

export const MESSAGE_LIMIT = 420;

export function dayInfo(day: number): DayInfo {
  return DAYS.find((item) => item.day === day) ?? ROSE_DAY;
}

export function cleanName(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function firstName(value: string): string {
  const cleaned = cleanName(value);
  if (!cleaned) return "You";
  return cleaned.split(" ")[0];
}

export function initialOf(value: string, fallback = "A"): string {
  const cleaned = cleanName(value);
  if (!cleaned) return fallback;
  return cleaned.charAt(0).toUpperCase();
}

export function initialsFor(data: Pick<JourneyData, "giver" | "receiver">): {
  first: string;
  second: string;
} {
  return {
    first: initialOf(data.giver, "A"),
    second: initialOf(data.receiver, "M"),
  };
}

export function scopeLabel(data: JourneyData): string {
  if (data.scope === "journey") return "The full eight-day journey";
  return `${dayInfo(data.day).name} Day, on its own`;
}
