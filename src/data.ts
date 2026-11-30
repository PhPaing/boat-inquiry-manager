export type Boat = { id: number; n: string; t: string; l: string; cap: number; p: number; ev: string[] };
export type Addon = { id: string; n: string; p: number; per?: boolean };
export type Status = "New" | "Quoted" | "Confirmed" | "Done";
export type Inquiry = {
  id: number; name: string; contact: string; boat: string;
  date: string; guests: number; ev: string; total: number; st: Status;
};

export const BOATS: Boat[] = [
  { id: 1, n: "Chao Phraya Princess", t: "Barge", l: "Bangkok", cap: 120, p: 45000, ev: ["Corporate", "Birthday", "Wedding"] },
  { id: 2, n: "Bangkok Night Cruiser", t: "Yacht", l: "Bangkok", cap: 35, p: 48000, ev: ["Birthday", "Bachelor", "Corporate"] },
  { id: 3, n: "Black Pearl", t: "Pirate ship", l: "Pattaya", cap: 60, p: 52000, ev: ["Kids birthday", "Birthday", "Bachelor"] },
  { id: 4, n: "Gulf Majesty", t: "Super yacht", l: "Pattaya", cap: 80, p: 150000, ev: ["Wedding", "Corporate", "Birthday"] },
  { id: 5, n: "Azure 55", t: "Yacht", l: "Phuket", cap: 18, p: 65000, ev: ["Bachelor", "Family", "Birthday"] },
  { id: 6, n: "Sunset Catamaran", t: "Catamaran", l: "Phuket", cap: 40, p: 38000, ev: ["Corporate", "Family", "Birthday"] },
  { id: 7, n: "Samui Breeze", t: "Sailing ship", l: "Koh Samui", cap: 25, p: 42000, ev: ["Wedding", "Family", "Bachelor"] },
  { id: 8, n: "Hua Hin Spirit", t: "Catamaran", l: "Hua Hin", cap: 30, p: 36000, ev: ["Family", "Corporate", "Kids birthday"] },
  { id: 9, n: "River Kwai Raft", t: "Barge", l: "Kanchanaburi", cap: 100, p: 30000, ev: ["Corporate", "Family", "Birthday"] },
  { id: 10, n: "Krabi Speedster", t: "Speed boat", l: "Krabi", cap: 12, p: 22000, ev: ["Bachelor", "Family"] },
];
export const ADD: Addon[] = [
  { id: "dj", n: "DJ", p: 8000 },
  { id: "food", n: "Food catering (per guest)", p: 600, per: true },
  { id: "limo", n: "Stretch limo transfer", p: 6500 },
  { id: "photo", n: "Photographer", p: 5000 },
  { id: "sl", n: "Sound and lighting", p: 4000 },
];
export const ST: Status[] = ["New", "Quoted", "Confirmed", "Done"];
export const COL: Record<Status, string> = { New: "var(--flag)", Quoted: "var(--blue)", Confirmed: "var(--accent)", Done: "var(--grey)" };
export const LOCS = [...new Set(BOATS.map((b) => b.l))];
export const EVS = ["Corporate", "Birthday", "Kids birthday", "Bachelor", "Wedding", "Family"];

export const th = (n: number) => "฿" + Math.round(n).toLocaleString("en-US");
export const iso = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const fd = (s: string) => new Date(s + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export const seed = (): Inquiry[] => [
  { id: 1, name: "Lena Fischer", contact: "lena@example.com", boat: "Black Pearl", date: iso(21), guests: 25, ev: "Kids birthday", total: 61400, st: "New" },
  { id: 2, name: "Somchai Co., Ltd.", contact: "LINE: somchai.hr", boat: "Chao Phraya Princess", date: iso(35), guests: 90, ev: "Corporate", total: 107000, st: "Quoted" },
  { id: 3, name: "Marc Dubois", contact: "marc@example.com", boat: "Azure 55", date: iso(14), guests: 12, ev: "Bachelor", total: 80200, st: "Confirmed" },
  { id: 4, name: "Aye Chan", contact: "LINE: ayechan", boat: "Sunset Catamaran", date: iso(-6), guests: 30, ev: "Birthday", total: 56000, st: "Done" },
];
