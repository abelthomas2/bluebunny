'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { PlayGlyph } from '@/app/components/BrandIcons';
import { track } from '@/app/lib/analytics';
import s from './Film.module.css';

// The film on YouTube: "How We Handle Vacation Rental Turnovers", on the Blue Bunny Turnover Services channel.
const VIDEO_ID = '9pCk7C9n29w';
// YouTube's player in its privacy-enhanced mode. Nothing is loaded from YouTube until the visitor presses play.
const PLAYER_HOST = 'https://www.youtube-nocookie.com';
const PLAYER_API = 'https://www.youtube.com/iframe_api';
/** Where the film sits, for analytics (the same events the sample report's film sends). */
const LOCATION = 'home_why';

const ENDED = 0;

type YouTubePlayer = {
  playVideo(): void;
  getCurrentTime(): number;
  getDuration(): number;
};

type YouTubeApi = {
  Player: new (
    frame: HTMLIFrameElement,
    options: { events: { onReady?: () => void; onStateChange?: (event: { data: number }) => void } },
  ) => YouTubePlayer;
};

type YouTubeWindow = Window & { YT?: YouTubeApi; onYouTubeIframeAPIReady?: () => void };

let api: Promise<YouTubeApi> | null = null;

/** Loads YouTube's player script once. It only adds the halfway and finished events; the film plays without it. */
function loadPlayerApi(): Promise<YouTubeApi> {
  const w = window as YouTubeWindow;
  if (w.YT?.Player) return Promise.resolve(w.YT);
  if (!api) {
    api = new Promise<YouTubeApi>((resolve, reject) => {
      const earlier = w.onYouTubeIframeAPIReady;
      w.onYouTubeIframeAPIReady = () => {
        earlier?.();
        if (w.YT?.Player) resolve(w.YT);
        else reject(new Error('YouTube player script did not start'));
      };
      const script = document.createElement('script');
      script.src = PLAYER_API;
      script.async = true;
      script.onerror = () => {
        api = null;
        reject(new Error('YouTube player script did not load'));
      };
      document.head.appendChild(script);
    });
  }
  return api;
}

export default function Film() {
  // The player's address once the visitor has pressed play; until then only the poster is on the page.
  const [player, setPlayer] = useState<string | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  const play = () => {
    const params = new URLSearchParams({
      autoplay: '1',
      playsinline: '1',
      rel: '0',
      enablejsapi: '1',
      origin: window.location.origin,
    });
    setPlayer(`${PLAYER_HOST}/embed/${VIDEO_ID}?${params.toString()}`);
    track('video_play', { location: LOCATION });
  };

  useEffect(() => {
    const el = frame.current;
    if (!player || !el) return;

    // Keyboard focus follows the press into the player, so Space and the arrow keys work right away.
    el.focus();

    let stopped = false;
    let timer: number | undefined;
    let half = false;
    let finished = false;

    loadPlayerApi()
      .then((YT) => {
        if (stopped) return;
        const yt = new YT.Player(el, {
          events: {
            onReady: () => {
              if (stopped) return;
              // Phones often ignore "autoplay" in the address; asking the player directly starts the film
              // without a second tap.
              try {
                yt.playVideo();
              } catch {
                /* the visitor can still press YouTube's own play button */
              }
              timer = window.setInterval(() => {
                try {
                  const length = yt.getDuration();
                  if (!half && length > 0 && yt.getCurrentTime() / length >= 0.5) {
                    half = true;
                    track('video_50', { location: LOCATION });
                  }
                } catch {
                  /* analytics must never break the film */
                }
              }, 1000);
            },
            onStateChange: (event) => {
              if (event.data === ENDED && !finished) {
                finished = true;
                track('video_complete', { location: LOCATION });
              }
            },
          },
        });
      })
      .catch(() => {
        /* The film still plays. Only the halfway and finished events are lost. */
      });

    return () => {
      stopped = true;
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, [player]);

  return (
    <figure className={s.film}>
      <div className={s.card}>
        {player ? (
          <iframe
            ref={frame}
            className={s.frame}
            src={player}
            title="How we handle turnovers"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            // YouTube refuses to play ("Error 153") when the page does not say where the player is embedded.
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" className={s.poster} aria-label="Play video" onClick={play}>
            <Image
              src="/thumbnail.jpg"
              alt="Video thumbnail: How we handle turnovers"
              fill
              sizes="(min-width: 1024px) 620px, (min-width: 720px) 680px, 100vw"
              className={s.posterImage}
            />
            <span className={s.play}>
              <PlayGlyph className={s.playGlyph} />
            </span>
          </button>
        )}
      </div>
      <figcaption className={s.caption}>Watch the film · 2:52</figcaption>
    </figure>
  );
}
