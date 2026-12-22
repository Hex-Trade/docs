"use client";

import { useState } from "react";

type Clip = { src: string; title: string; seconds: number; steps: string[]; broker: boolean };

export function GuidePlayer({ clips }: { clips: Clip[] }) {
  const [selected, setSelected] = useState(0);
  const clip = clips[selected] ?? clips[0];
  if (!clip) return null;
  const pricing = clip.src.endsWith("/03-plan.mp4");
  return (
    <section aria-label="Dashboard walkthrough" className="my-5 min-w-0 overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center gap-3 px-3 py-2">
        {clips.length > 1 ? (
          <select aria-label="Choose a walkthrough" className="min-w-0 flex-1 truncate rounded-lg border border-border bg-surface px-2 py-2 text-sm font-medium"
            value={selected} onChange={event => setSelected(Number(event.target.value))}>
            {clips.map((item, index) => (
              <option key={item.src} value={index}>{index + 1}. {item.title}</option>
            ))}
          </select>
        ) : <span className="flex-1 text-sm font-semibold">{clip.title}</span>}
        <span className="shrink-0 text-xs text-muted">{clip.seconds}s · Demo</span>
      </div>
      <video key={clip.src} src={clip.src + "?v=fullframe1#t=0.1"} aria-label={clip.title}
        controls playsInline preload="metadata" className="block h-auto w-full object-contain bg-black" />
      {["/videos/13-demo.mp4", "/videos/14-demo.mp4"].includes(clip.src) && (
        <p className="px-4 py-2 text-xs text-muted">Historical figures from the <a className="underline" href="https://hextrade.io/algos-showcase">HexTrade showcase</a> can change. They are not live account results.</p>
      )}
      {(pricing || clip.broker) && (
        <div className="px-4 pt-3 text-xs text-muted">
          {pricing ? "This demo shows a subscribed account. Check Subscriptions for current prices and available plans."
            : "Example setup. Your provider may require different fields or additional verification."}
        </div>
      )}
      <details key={"steps-" + clip.src} className="px-4 py-3 text-sm">
        <summary className="cursor-pointer font-medium">Written steps</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          {clip.steps.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      </details>
    </section>
  );
}
