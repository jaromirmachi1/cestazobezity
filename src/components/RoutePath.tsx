import { route } from "@/content/site";

/*
 * "Cesta" visual: the association's four goals as stops on a path.
 * The solid mint part is what has been achieved so far (route.progress),
 * the dotted rest is still ahead. Desktop: horizontal wave. Mobile: vertical rail.
 */

type Pt = [number, number];

// Stops sit on a gentle wave inside a 1000×100 box.
const STOP_X = [125, 375, 625, 875];
const STOP_Y = [62, 38, 58, 34];
const POINTS: Pt[] = [[0, 70], ...STOP_X.map((x, i): Pt => [x, STOP_Y[i]]), [1000, 22]];

/** Smooth curve through points (Catmull-Rom → cubic Bézier). */
function smoothPath(pts: Pt[], dy = 0): string {
  const p = pts.map(([x, y]): Pt => [x, y + dy]);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(i - 1, 0)];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[Math.min(i + 2, p.length - 1)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const MAIN = smoothPath(POINTS);
const FAINT: [number, number][] = [[-14, 0.1], [-7, 0.16], [7, 0.16], [14, 0.1]];

function Dot({ reached }: { reached: boolean }) {
  return reached ? (
    <span className="block size-6 rounded-full border-[5px] border-mint/25 bg-mint bg-clip-padding" />
  ) : (
    <span className="block size-[18px] rounded-full border-2 border-mint bg-petrol-ink" />
  );
}

const num = (i: number) => String(i + 1).padStart(2, "0");

export function RouteBand() {
  // Path runs left→right, so progress along it ≈ progress along x.
  const solidX = Math.round(route.progress * 1000);
  const reached = (i: number) => (i + 1) / route.stops.length <= route.progress + 0.05;

  return (
    <div data-route className="rounded-[2rem] border border-white/8 bg-petrol-ink py-10">
      <div className="flex items-baseline justify-between px-10">
        <span className="label text-white/55">{route.eyebrow}</span>
        <span className="label text-white/40">{route.note}</span>
      </div>

      <div className="relative my-6 h-[140px]" aria-hidden="true">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {FAINT.map(([dy, op]) => (
            <path key={dy} d={smoothPath(POINTS, dy)} fill="none" stroke="#fff" strokeOpacity={op} strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
          <path d={MAIN} fill="none" stroke="var(--color-mint)" strokeOpacity={0.7} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="1 9" vectorEffect="non-scaling-stroke" />
          <clipPath id="route-progress-clip">
            <rect x="0" y="-20" width={solidX} height="140" data-route-clip />
          </clipPath>
          <path d={MAIN} fill="none" stroke="var(--color-mint)" strokeWidth={2.5} strokeLinecap="round" vectorEffect="non-scaling-stroke" clipPath="url(#route-progress-clip)" />
        </svg>
        {STOP_X.map((x, i) => (
          <span key={x} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x / 10}%`, top: `${STOP_Y[i]}%` }}>
            <span data-route-stop className="block">
              <Dot reached={reached(i)} />
            </span>
          </span>
        ))}
      </div>

      <ol className="grid grid-cols-4 px-10">
        {route.stops.map((stop, i) => (
          <li key={stop.title} data-route-item className="flex flex-col gap-2 border-l border-white/12 pr-6 pl-5 first:border-l-0 first:pl-0">
            <span className="label text-mint">{num(i)}</span>
            <span className="display text-[clamp(1.5rem,2.1vw,2.25rem)] leading-[1.05] text-white">{stop.title}</span>
            <span className="max-w-[22rem] text-sm leading-normal text-white/60">{stop.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RouteList() {
  const reached = (i: number) => (i + 1) / route.stops.length <= route.progress + 0.05;

  return (
    <div className="rounded-[1.75rem] border border-white/8 bg-petrol-ink px-5 py-7">
      <div className="mb-7 flex items-baseline justify-between gap-3">
        <span className="label text-white/55">{route.eyebrow}</span>
        <span className="label text-[10px] text-white/40">{route.note}</span>
      </div>
      <ol className="relative flex flex-col gap-7">
        {/* dotted rail = still ahead; solid fill = achieved, grows with scroll */}
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[11px] w-0.5"
          style={{ background: "radial-gradient(circle, var(--color-mint) 1.3px, transparent 1.5px) top / 2px 10px repeat-y", opacity: 0.7 }}
        />
        <span
          aria-hidden="true"
          data-rail-fill
          className="absolute top-3 left-[11px] w-0.5 bg-mint"
          style={{ height: `calc((100% - 1.5rem) * ${route.progress})` }}
        />
        {route.stops.map((stop, i) => (
          <li key={stop.title} className="relative flex gap-5">
            <span className="relative z-10 mt-1 flex w-6 shrink-0 justify-center">
              <Dot reached={reached(i)} />
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="label text-mint">{num(i)}</span>
              <span className="display text-[28px] leading-[1.05] text-white">{stop.title}</span>
              <span className="text-sm leading-normal text-white/60">{stop.text}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
