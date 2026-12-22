import { guides, playlists } from "./guides";
import { GuidePlayer } from "./GuidePlayer";

type VideoProps = { src: string; poster?: string; collection?: string };

function collectionFor(slug: string) {
  return (playlists[slug] ?? []).map(id => guides[id - 1]);
}

export function PageWalkthroughs({ slug }: { slug: string }) {
  // These pages place their players inline at the relevant MDX headings.
  if (["accounts", "brokers", "subscriptions", "quick-start", "settings"].includes(slug)) return null;
  const clips = collectionFor(slug);
  return clips.length ? <GuidePlayer key={slug} clips={clips} /> : null;
}

export function Video({ src, poster, collection }: VideoProps) {
  const clips = collection ? collectionFor(collection) : guides.filter(guide => guide.src === src);
  if (clips.length) return <GuidePlayer key={src} clips={clips} />;
  return <video src={src} poster={poster} controls playsInline preload="metadata"
    className="my-4 w-full rounded-xl border border-border" />;
}
