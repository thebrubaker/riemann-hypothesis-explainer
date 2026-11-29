import { useState } from "react";
import { PlayIcon } from "./ui/icons";

export type Video = { id: string; title: string; by: string };
type Reading = { href: string; title: string };

function Player({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-muted">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${video.title}`} className="group absolute inset-0 outline-none">
            <img
              src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="size-full object-cover"
            />
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-foreground transition-transform group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-ring">
              <PlayIcon className="size-5" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          className="text-body text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
        >
          {video.title}
        </a>
        <span className="mt-1 block text-caption text-faint">{video.by}</span>
      </figcaption>
    </figure>
  );
}

export function Watch({ label, videos, reading }: { label: string; videos: Video[]; reading?: Reading }) {
  return (
    <aside aria-label={label} className="lg:col-start-1">
      <p className="text-label text-faint uppercase">{label}</p>
      <div className={"mt-4 grid gap-x-6 gap-y-8 " + (videos.length > 1 ? "sm:grid-cols-2" : "sm:max-w-[19.25rem]")}>
        {videos.map((video) => (
          <Player key={video.id} video={video} />
        ))}
      </div>
      {reading && (
        <p className="mt-6 text-body text-soft">
          <a href={reading.href} className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
            {reading.title}
          </a>
        </p>
      )}
    </aside>
  );
}
