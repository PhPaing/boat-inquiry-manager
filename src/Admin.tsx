import { useState } from "react";
import { COL, ST, fd, th, type Inquiry, type Status } from "./data";

type Props = { list: Inquiry[]; setList: (l: Inquiry[]) => void; toast: (m: string) => void };

export default function Admin({ list, setList, toast }: Props) {
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<Status | null>(null);
  const waiting = list.filter((i) => i.st === "New" || i.st === "Quoted").length;
  const value = (s: Status) => list.filter((i) => i.st === s).reduce((t, i) => t + i.total, 0);
  const max = Math.max(1, ...ST.map(value));
  const setStatus = (id: number, st: Status) => setList(list.map((i) => (i.id === id ? { ...i, st } : i)));

  return (
    <>
      <div className="ph"><h1>Inquiry pipeline</h1><p>Drag a card to another stage, or use the buttons on a card.</p></div>
      <div className="stats">
        <div className="stat"><b>{list.length}</b><span>Total inquiries</span></div>
        <div className="stat"><b>{waiting}</b><span>Waiting for a reply</span></div>
        <div className="stat"><b>{th(value("Confirmed"))}</b><span>Confirmed value</span></div>
        <div className="chart">
          <h2>Value by stage</h2>
          {ST.map((s) => (
            <div className="bar" key={s}><span>{s}</span><i style={{ width: (value(s) / max) * 100 + "%", background: COL[s] }} /><em>{th(value(s))}</em></div>
          ))}
        </div>
      </div>
      <div className="board">
        {ST.map((s, k) => {
          const col = list.filter((i) => i.st === s);
          return (
            <section
              className={"col" + (over === s ? " over" : "")} key={s} style={{ ["--c" as string]: COL[s] }}
              onDragOver={(e) => { e.preventDefault(); setOver(s); }}
              onDragLeave={() => setOver(null)}
              onDrop={() => { if (drag !== null) setStatus(drag, s); setDrag(null); setOver(null); }}
            >
              <h2>{s}<span>{col.length}</span></h2>
              {col.length === 0 && <p className="empty">Drop a card here.</p>}
              {col.map((i) => (
                <div className={"card" + (drag === i.id ? " drag" : "")} key={i.id} draggable
                  onDragStart={() => setDrag(i.id)} onDragEnd={() => { setDrag(null); setOver(null); }}>
                  <b>{i.name}</b>
                  <p>{i.boat}</p>
                  <p>{fd(i.date)}, {i.guests} guests, {i.ev}</p>
                  <p>{i.contact}</p>
                  <p><b>{th(i.total)}</b></p>
                  <div className="acts">
                    {k < 3 && <button className="sm go" onClick={() => setStatus(i.id, ST[k + 1])}>Move to {ST[k + 1]}</button>}
                    {k > 0 && <button className="sm ghost" onClick={() => setStatus(i.id, ST[k - 1])}>Back</button>}
                    <button className="sm ghost" onClick={() => { setList(list.filter((z) => z.id !== i.id)); toast("Inquiry removed."); }}>Remove</button>
                  </div>
                </div>
              ))}
            </section>
          );
        })}
      </div>
    </>
  );
}
