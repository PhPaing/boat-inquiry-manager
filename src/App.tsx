import { useEffect, useRef, useState } from "react";
import Finder from "./Finder";
import Admin from "./Admin";
import { seed } from "./data";
import { useInquiries } from "./useInquiries";

const getView = () => (location.hash === "#admin" ? "admin" : "finder");

export default function App() {
  const [view, setView] = useState<"admin" | "finder">(getView);
  const [list, setList] = useInquiries();
  const [msg, setMsg] = useState("");
  const timer = useRef<number>();

  useEffect(() => {
    const on = () => setView(getView());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const toast = (m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(""), 2600);
  };

  return (
    <>
      <div className="note">Concept demo with fictional boats, prices and customers. Not the official Thai Boat Party site.</div>
      <div className="wrap">
        <header>
          <h1>
            Boat inquiry &amp; quote manager
            <small>Guests find a boat and ask for a quote. Staff track every inquiry to confirmation.</small>
          </h1>
          <nav aria-label="Views">
            <a href="#finder" aria-current={view === "finder" ? "page" : undefined}>Find a boat</a>
            <a href="#admin" aria-current={view === "admin" ? "page" : undefined}>Inquiries</a>
          </nav>
        </header>
        <main>
          {view === "finder" ? (
            <Finder
              toast={toast}
              onSend={(i) => { setList([...list, i]); toast("Quote request sent. Staff can see it under Inquiries."); }}
            />
          ) : (
            <Admin list={list} setList={setList} toast={toast} />
          )}
        </main>
        <footer>
          Concept demo built by Phone Myat Paing with React and TypeScript. Data is saved in this browser only.
          <button className="ghost" onClick={() => { setList(seed()); toast("Demo data reset."); }}>Reset demo data</button>
        </footer>
      </div>
      <div id="toast" role="status" className={msg ? "on" : ""}>{msg}</div>
    </>
  );
}
