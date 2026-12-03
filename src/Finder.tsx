import { useEffect, useState, type ChangeEvent } from "react";
import { ADD, BOATS, EVS, LOCS, iso, th, type Boat, type Inquiry } from "./data";
import BoatArt from "./BoatArt";

type Props = { onSend: (i: Inquiry) => void; toast: (m: string) => void };

export default function Finder({ onSend, toast }: Props) {
  const [f, setF] = useState({ g: "", l: "", e: "", b: "" });
  const [sel, setSel] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", contact: "", date: "" });
  const [extra, setExtra] = useState<string[]>([]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const g = +f.g || 0;
  const budget = +f.b || Infinity;
  const results = BOATS
    .filter((x) => x.cap >= g && (!f.l || x.l === f.l) && (!f.e || x.ev.includes(f.e)) && x.p <= budget)
    .sort((a, b) => a.p - b.p);
  const boat = BOATS.find((x) => x.id === sel);

  const change = (k: keyof typeof f) => (ev: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: ev.target.value });
  const guestsFor = (x: Boat) => g || Math.min(20, x.cap);
  const totalFor = (x: Boat) =>
    ADD.filter((a) => extra.includes(a.id)).reduce((s, a) => s + (a.per ? a.p * guestsFor(x) : a.p), x.p);
  const toggle = (id: string) => setExtra(extra.includes(id) ? extra.filter((z) => z !== id) : [...extra, id]);

  const send = (x: Boat) => {
    if (!form.name.trim() || !form.contact.trim() || !form.date) {
      toast("Add your name, a contact, and an event date.");
      return;
    }
    onSend({
      id: Date.now(), name: form.name.trim(), contact: form.contact.trim(), boat: x.n,
      date: form.date, guests: guestsFor(x), ev: f.e || "Not specified", total: totalFor(x), st: "New",
    });
    setSel(null);
    setForm({ name: "", contact: "", date: "" });
  };

  return (
    <>
      <div className="filters">
        <label>Guests<input type="number" min="1" placeholder="e.g. 40" value={f.g} onChange={change("g")} /></label>
        <label>Location
          <select value={f.l} onChange={change("l")}>
            <option value="">Anywhere in Thailand</option>
            {LOCS.map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
        <label>Max budget (฿ per day)<input type="number" min="0" step="1000" placeholder="e.g. 60000" value={f.b} onChange={change("b")} /></label>
        <div className="chips" role="group" aria-label="Event type">
          {["", ...EVS].map((v) => (
            <button key={v || "all"} className={"chip" + (f.e === v ? " on" : "")} onClick={() => setF({ ...f, e: v })}>{v || "Any event"}</button>
          ))}
        </div>
      </div>
      <div className="count">
        {results.length
          ? `${results.length} of ${BOATS.length} boats match`
          : "No boats match. Try fewer guests, a higher budget, or another location."}
      </div>
      <div className="grid">
        {results.map((x) => (
          <article className="boat" key={x.id}>
            <BoatArt type={x.t} id={x.id} />
            <div className="body">
              <div className="row"><h3>{x.n}</h3><span className="badge">Up to {x.cap}</span></div>
              <p className="m">{x.t} in {x.l}</p>
              <div className="price">{th(x.p)} <span>per day</span></div>
              <div className="tags">{x.ev.map((v) => <span key={v}>{v}</span>)}</div>
              <button className="full" onClick={() => { setSel(x.id); setExtra([]); }}>Request a quote</button>
            </div>
          </article>
        ))}
      </div>
      {boat && (
        <>
          <div className="overlay" onClick={() => setSel(null)} />
          <aside className="drawer" role="dialog" aria-label={`Request a quote for ${boat.n}`}>
            <BoatArt type={boat.t} id={boat.id + 100} />
            <div className="in">
              <div><h3 style={{ margin: 0, fontSize: 22 }}>{boat.n}</h3><div className="m">{boat.t} in {boat.l}. Estimate for {guestsFor(boat)} guests.</div></div>
              <div className="ex">
                {ADD.map((a) => (
                  <label key={a.id}>
                    <input type="checkbox" checked={extra.includes(a.id)} onChange={() => toggle(a.id)} /> {a.n}, {th(a.p)}
                  </label>
                ))}
              </div>
              <div className="tot"><small>Estimated total</small>{th(totalFor(boat))}</div>
              <label>Your name<input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
              <label>Email or LINE ID<input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></label>
              <label>Event date<input type="date" min={iso(0)} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
              <div className="acts">
                <button className="go" onClick={() => send(boat)}>Send quote request</button>
                <button className="ghost" onClick={() => setSel(null)}>Cancel</button>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
