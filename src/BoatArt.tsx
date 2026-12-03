const SKY: Record<string, [string, string]> = {
  Barge: ["#ffd89b", "#ff8a65"], Yacht: ["#a1c4fd", "#5aa9e6"], "Super yacht": ["#c3b1ff", "#7b5cff"],
  Catamaran: ["#ffe29f", "#ffa99f"], "Pirate ship": ["#ffb199", "#ff6b6b"],
  "Sailing ship": ["#a8edea", "#4fd1c5"], "Speed boat": ["#fbc2eb", "#a6c1ee"],
};

function Shape({ type }: { type: string }) {
  switch (type) {
    case "Catamaran":
      return (<><path d="M150 98V36l46 62z" /><path d="M90 104h50l-8 14H98zM160 104h50l-8 14h-34z" /><path d="M100 98h100v6H100z" /></>);
    case "Pirate ship":
      return (<><path fill="#3b2a20" d="M75 98h150l-20 22H95z" /><path d="M120 98V44M160 98V36M200 98V50" /><path d="M122 48h30v36h-30zM162 40h30v40h-30z" /><path fill="#0b2545" d="M160 36V22l16 6z" /></>);
    case "Sailing ship":
      return (<><path d="M85 100h130l-17 18H102z" /><path d="M140 100V40l-38 60zM180 100V50l34 50z" /></>);
    case "Barge":
      return (<><path d="M60 104h180l-12 14H72z" /><path d="M80 82h140v18H80z" /><path d="M90 82v18M130 82v18M170 82v18M210 82v18" /></>);
    case "Speed boat":
      return (<><path d="M100 104h105l22-10-26 24h-93z" /><path d="M150 104l15-16h16l5 16z" /></>);
    case "Super yacht":
      return (<><path d="M60 98h180l-25 22H85z" /><path d="M95 80h110v18H95z" /><path d="M120 64h60v16h-60z" /><path d="M150 64V46" /></>);
    default:
      return (<><path d="M80 100h140l-20 18H100z" /><path d="M120 100l15-20h50l10 20z" /><path d="M150 80V50" /></>);
  }
}

export default function BoatArt({ type, id }: { type: string; id: number }) {
  const [a, b] = SKY[type] ?? SKY.Yacht;
  const g = "sky" + id;
  return (
    <svg viewBox="0 0 300 140" className="art" role="img" aria-label={`${type} illustration`}>
      <defs><linearGradient id={g} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="300" height="140" fill={`url(#${g})`} />
      <circle cx="245" cy="36" r="20" fill="#fff" opacity=".55" />
      <g fill="#fff" stroke="#0b2545" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"><Shape type={type} /></g>
      <path d="M0 112q37-12 75 0t75 0 75 0 75 0v28H0z" fill="#fff" opacity=".4" />
      <path d="M0 123q37-12 75 0t75 0 75 0 75 0v17H0z" fill="#0b2545" opacity=".28" />
    </svg>
  );
}
