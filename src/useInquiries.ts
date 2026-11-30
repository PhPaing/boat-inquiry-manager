import { useEffect, useState } from "react";
import { seed, type Inquiry } from "./data";

const KEY = "bft-inq-react";

export function useInquiries() {
  const [list, setList] = useState<Inquiry[]>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as Inquiry[]) : seed();
    } catch {
      return seed();
    }
  });
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage unavailable */ }
  }, [list]);
  return [list, setList] as const;
}
