import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { useDocs } from '../i18n/docs';
import cover from '../assets/vox_capsule.svg';
import { siteFile } from '../lib/sitePaths';

interface VoxMediaManifest {
  syncedAt: string | null;
  screenshots: { thumb: string; full: string }[];
  trailer: { name: string; poster: string; hls: string } | null;
}

// Written by scripts/fetch-steam-media.mjs before every build; absent until the first sync,
// in which case the section simply doesn't render
const found = import.meta.glob<VoxMediaManifest>('../generated/vox-media.json', { eager: true, import: 'default' });
export const VOX_MEDIA: VoxMediaManifest | undefined = Object.values(found)[0];

// Steam trailers are HLS streams: Safari plays them natively, other browsers need hls.js,
// which is only downloaded once someone presses play
const Trailer: React.FC<{ trailer: NonNullable<VoxMediaManifest['trailer']> }> = ({ trailer }) => {
  const { vox } = useDocs();
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = trailer.hls;
      video.play().catch(() => undefined);
    } else {
      import('hls.js').then(({ default: Hls }) => {
        if (cancelled || !Hls.isSupported()) return;
        const hls = new Hls();
        hls.loadSource(trailer.hls);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => undefined));
        destroy = () => hls.destroy();
      });
    }
    return () => {
      cancelled = true;
      destroy?.();
      video.removeAttribute('src');
      video.load();
    };
  }, [playing, trailer.hls]);

  return (
      <div className="relative aspect-video rounded-md overflow-hidden bg-black ring-1 ring-slate-200 dark:ring-white/10 shadow-xl">
        {playing ? (
          <video ref={videoRef} controls playsInline poster={siteFile(trailer.poster)} className="w-full h-full" aria-label={trailer.name} />
        ) : (
          <button onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={vox.media.playTrailer}>
            <img src={siteFile(trailer.poster)} alt="" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
            <span className="absolute inset-x-0 bottom-0 p-2 sm:p-4 flex justify-start">
              <span className="flex items-center gap-2 px-3 py-2.5 rounded-md bg-slate-950/90 ring-1 ring-white/40 text-white text-sm font-semibold group-hover:bg-red-700 transition-colors">
                <Play size={20} className="fill-current" />
                {vox.media.playTrailer}
              </span>
            </span>
          </button>
        )}
      </div>
  );
};

// Full-size screenshot viewer: arrow keys and buttons move between images, Escape closes
const Lightbox: React.FC<{ shots: VoxMediaManifest['screenshots']; index: number; onChange: (i: number | null) => void }> = ({ shots, index, onChange }) => {
  const { vox } = useDocs();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const step = useCallback((delta: number) => onChange((index + delta + shots.length) % shots.length), [index, onChange, shots.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal?.();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onChange(null)}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      onClick={e => { if (e.target === dialogRef.current) dialogRef.current?.close(); }}
      aria-label={vox.media.screenshot.replace('{n}', String(index + 1))}
      className="p-0 m-auto max-w-[min(1200px,95vw)] w-full bg-transparent backdrop:bg-black/85"
    >
      <img src={siteFile(shots[index].full)} alt={vox.media.screenshot.replace('{n}', String(index + 1))} className="w-full max-h-[80dvh] object-contain rounded-md" />
      <div className="mt-3 flex items-center justify-center gap-3">
        <button onClick={() => step(-1)} aria-label={vox.media.previous} className="p-2.5 rounded-md bg-white/10 text-white hover:bg-white/20"><ChevronLeft size={22} /></button>
        <span className="text-sm text-slate-300 tabular-nums">{index + 1} / {shots.length}</span>
        <button onClick={() => step(1)} aria-label={vox.media.next} className="p-2.5 rounded-md bg-white/10 text-white hover:bg-white/20"><ChevronRight size={22} /></button>
        <button onClick={() => dialogRef.current?.close()} aria-label={vox.media.close} className="ml-4 p-2.5 rounded-md bg-white/10 text-white hover:bg-white/20"><X size={22} /></button>
      </div>
    </dialog>
  );
};

const VoxMedia: React.FC = () => {
  const { vox } = useDocs();
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const trailer = VOX_MEDIA?.trailer;
  const shots = VOX_MEDIA?.screenshots ?? [];
  const count = shots.length + Number(!!trailer);
  if (!count) return <img src={cover} alt="" width={1232} height={706} className="w-full" />;

  const index = selected - Number(!!trailer);
  const label = (n: number) => vox.media.screenshot.replace('{n}', String(n + 1));
  const choose = (n: number) => {
    const next = (n + count) % count;
    setSelected(next);
    // Scroll just the filmstrip. Moving the page here would hide the controls.
    const row = strip.current;
    const item = row?.children[next] as HTMLElement | undefined;
    if (row && item) row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
  };

  return (
    <section id="media" aria-labelledby="media-title" className="min-w-0">
      <div className="flex items-center justify-between gap-2 mb-3 text-white">
        <h2 id="media-title" className="font-semibold">{vox.media.title}</h2>
        {count>1 && <div className="flex items-center gap-1 shrink-0">
          <button className="vox-arrow" onClick={()=>choose(selected-1)} aria-label={vox.media.previous}><ChevronLeft size={18}/></button>
          <span aria-live="polite" className="text-xs tabular-nums text-slate-300">{selected+1} / {count}</span>
          <button className="vox-arrow" onClick={()=>choose(selected+1)} aria-label={vox.media.next}><ChevronRight size={18}/></button>
        </div>}
      </div>
      {trailer && index<0 ? <Trailer trailer={trailer}/> :
        <button className="block w-full aspect-video bg-black cursor-zoom-in" aria-haspopup="dialog" onClick={()=>setOpen(true)}>
          <img src={siteFile(shots[index].full)} alt={label(index)} className="w-full h-full object-contain"/>
        </button>}
      <div className="mt-2 text-xs text-slate-300 grid">
        {trailer && <p className="col-start-1 row-start-1" style={{visibility:index<0?'visible':'hidden'}}>{vox.media.trailerNotice}</p>}
        {index>=0 && <span className="col-start-1 row-start-1">{label(index)}</span>}
      </div>
      {count>1 && <div ref={strip} className="vox-strip">
        {trailer && <button onClick={()=>choose(0)} aria-pressed={index<0} aria-label={trailer.name}>
          <img src={siteFile(trailer.poster)} alt=""/>
          <Play size={18} className="absolute inset-0 m-auto fill-white text-white"/>
        </button>}
        {shots.map((shot,i)=><button key={shot.full} aria-pressed={index===i} onClick={()=>choose(i+Number(!!trailer))}>
          <img src={siteFile(shot.thumb)} alt={label(i)} loading="lazy"/>
        </button>)}
      </div>}
      {open && index>=0 && <Lightbox shots={shots} index={index} onChange={i=>{
        if(i===null) setOpen(false);
        else choose(i+Number(!!trailer));
      }}/>}
    </section>
  );
};

export default VoxMedia;
