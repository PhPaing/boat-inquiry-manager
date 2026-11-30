import { COL, ST, fd, th, type Inquiry } from "./data";

type Props = { list: Inquiry[]; setList: (l: Inquiry[]) => void; toast: (m: string) => void };

export default function Admin({ list, setList, toast }: Props) {
  const waiting = list.filter((i) => i.st === "New" || i.st === "Quoted").length;
  const confirmed = list.filter((i) => i.st === "Confirmed").reduce((s, i) => s + i.total, 0);
  const move = (id: number, d: number) =>
    setList(list.map((i) => (i.id === id ? { ...i, st: ST[ST.indexOf(i.st) + d] } : i)));

  return (
    <>
      <div className="stats">
        <div><b>{list.length}</b>Total inquiries</div>
        <div><b>{waiting}</b>Waiting for a reply</div>
        <div><b>{th(confirmed)}</b>Confirmed value</div>
      </div>
      <div className="board">
        {ST.map((s, k) => {
          const col = list.filter((i) => i.st === s);
          return (
            <section className="col" key={s} style={{ ["--c" as string]: COL[s] }}>
              <h2>{s}<span>{col.length}</span></h2>
              {col.length === 0 && <p className="empty">Nothing here yet.</p>}
              {col.map((i) => (
                <div className="card" key={i.id}>
                  <b>{i.name}</b>
                  <p>{i.boat}</p>
                  <p>{fd(i.date)}, {i.guests} guests, {i.ev}</p>
                  <p>{i.contact}</p>
                  <p><b>{th(i.total)}</b></p>
                  <div className="acts">
                    {k < 3 && <button className="sm go" onClick={() => move(i.id, 1)}>Move to {ST[k + 1]}</button>}
                    {k > 0 && <button className="sm ghost" onClick={() => move(i.id, -1)}>Back to {ST[k - 1]}</button>}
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
