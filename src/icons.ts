const linkArrow='<path d="M5 19 19 5M7 5h12v12"/>'
const icons: Record<string,string> = {
  save:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4.5L6 21z"/>',
  saved:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4.5L6 21z" fill="currentColor"/>',
  search:'<circle cx="10" cy="10" r="6.8"/><path d="m15.3 15.3 5.5 5.5"/>',
  note:'<path d="M4 20l5-1 12-12-4-4L5 15Zm11-15 4 4M5 15l4 4"/>',
  arrow:linkArrow,
  back:'<path d="M21 12H4m6-6-6 6 6 6"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',
  up:'<path d="m5 15 7-7 7 7"/>',
  down:'<path d="m5 9 7 7 7-7"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  external:linkArrow,
  info:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor" stroke="none"/><path d="M10.5 11H12v6m-1.5 0h3"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  check:'<path d="m4 13 5 5L21 6"/>',
  book:'<path d="M12 6C9 4 5 4 2 4v14c3 0 7 0 10 2 3-2 7-2 10-2V4c-3 0-7 0-10 2v14"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  print:'<path d="M6 8V3h12v5m0 10h3V8H3v10h3m0-4h12v7H6Z"/>',
  copy:'<path d="M9 8h11v13H9zM5 16H4V3h11v1"/>'
}
export const icon=(id:string)=>`<svg aria-hidden="true" class="icon i-${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`
export const flourish=`<svg aria-hidden="true" class="fleur" viewBox="0 0 82 24" fill="currentColor"><path d="M41 0c-9 11-1 10 0 19 1-9 9-8 0-19ZM39 17C32 0 20 5 16 11c12-9 12 6 23 6Zm4 0c7-17 19-12 23-6-12-9-12 6-23 6Z"/><path d="M41 19Q24 9 3 15q13-1 20 2c-6-4-10-3-10-3q11-2 28 5Zm0 0q17-10 38-4-13-1-20 2 6-4 10-3-11-2-28 5Zm-4 1 4 4 4-4Z"/><circle cx="2" cy="15" r="1.5"/><circle cx="80" cy="15" r="1.5"/></svg>`

// Instruction VI.9. Each chord joins two people at the same distance
// from the centre. The length of the inner chord is a third of the outer.
export const compass=`<figure class="compass">
  <svg viewBox="-112 -112 224 224" role="img" aria-label="Two paths converge at the centre of a circle. At the second pair of dots the gap between the walkers is a third of what it was at the first.">
    <g fill="none" stroke="var(--gold)" stroke-width="1.2">
      <circle r="100"/><circle r="103" stroke-width=".5"/>
      <path d="M-100 0H100M-60 80L60 -80M60 80L-60 -80" stroke-dasharray="1 4"/>
    </g>
    <path d="M-60 -80L0 0L60 -80" stroke="var(--ink)" stroke-width="1.65" fill="none"/>
    <g fill="var(--wine)" stroke="var(--wine)">
      <path d="M-54 -72H54 M-18 -24H18" stroke-width="1.6" stroke-dasharray="3 2.5"/>
      <circle cx="-54" cy="-72" r="3.6"/><circle cx="54" cy="-72" r="3.6"/>
      <circle cx="-18" cy="-24" r="3.6"/><circle cx="18" cy="-24" r="3.6"/>
      <circle r="3.2"/><circle r="7" stroke-width="1" fill="none"/>
    </g>
  </svg>
  <figcaption>Two neighbours, each on a different path. See how short the distance between them has become.<br>Drawn for this edition.</figcaption>
</figure>`
