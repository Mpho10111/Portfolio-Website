// Deliberately irregular paths, rounded strokes and small asymmetries keep the
// drawings in the same personal, pen-on-paper language as the Venn figure.
function Figure({ x, y, scale = 1, className = '' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={className}>
      <path d="M-8-21 C-9-33 9-34 10-22 C11-10-7-10-8-21 Z M1-11 L-1 20 M0-3 L-17 9 M1-3 L17 7 M-1 20 L-14 41 M-1 20 L13 40" />
    </g>
  );
}

export function JourneyTeaser() {
  return (
    <svg className="journey-teaser" viewBox="0 0 340 210" role="img" aria-labelledby="journey-teaser-title">
      <title id="journey-teaser-title">A curious figure following a winding line towards new discoveries</title>
      <g className="journey-ink">
        <Figure x={75} y={110} scale={1.05} />
        <path className="journey-faint" d="M31 158 Q77 153 108 159 M104 152 C151 180 203 150 174 122 S158 65 201 61 S271 86 275 41" />
        <path d="M227 109 Q250 100 274 110 L273 153 Q250 144 228 153 Z M250 106 L250 148 M234 118 L243 116 M257 116 L267 118 M234 126 L244 124 M257 124 L267 126" />
        <path className="journey-pink" d="M72 62 C65 49 87 47 86 59 C86 65 78 67 79 73 M79 81 L79 82 M277 30 L280 23 M287 36 L295 34 M267 25 L265 18" />
      </g>
    </svg>
  );
}

export function LiftScene() {
  return (
    <svg viewBox="0 0 500 400" className="journey-scene" role="img" aria-labelledby="journey-lifts-title journey-lifts-description">
      <title id="journey-lifts-title">Algorithms in real life</title>
      <desc id="journey-lifts-description">A curious stick figure waits before three lifts with gently changing floor indicators, wondering which will arrive first.</desc>
      <g className="journey-ink">
        <path className="journey-faint" d="M39 302 Q246 296 464 301" />
        {[88, 219, 350].map((x, index) => <g key={x}>
          <path d={`M${x} 273 L${x - 1} 98 Q${x + 46} 95 ${x + 91} 99 L${x + 93} 273 M${x + 45} 98 L${x + 46} 271 M${x - 4} 275 Q${x + 46} 272 ${x + 98} 276`} />
          <path className="journey-faint" d={`M${x + 27} 80 L${x + 28} 56 L${x + 65} 57 L${x + 65} 81 Z`} />
          <g className={`journey-floor journey-floor--${index}`}>
            <text x={x + 47} y="75" textAnchor="middle" className="journey-drawn-type journey-floor-first">{[3, 5, 1][index]}</text>
            <text x={x + 47} y="75" textAnchor="middle" className="journey-drawn-type journey-floor-next">{[2, 4, 0][index]}</text>
          </g>
        </g>)}
        <Figure x={56} y={247} scale={1.15} />
        <path className="journey-pink" d="M39 196 C31 180 56 174 56 190 C56 199 46 198 48 207 M49 215 L49 217 M86 327 C150 345 180 336 208 308 M199 310 L208 308 L205 318" />
        <text className="journey-hand" x="98" y="369" transform="rotate(-4 98 369)">Algorithms in real life!</text>
      </g>
    </svg>
  );
}

export function DataScene() {
  return (
    <svg viewBox="0 0 500 400" className="journey-scene" role="img" aria-labelledby="journey-data-title journey-data-description">
      <title id="journey-data-title">Discovering patterns</title>
      <desc id="journey-data-description">A figure at a laptop connects scattered data points into a network and discovers a rising graph.</desc>
      <g className="journey-ink">
        <Figure x={111} y={243} scale={1.15} />
        <path d="M134 222 L241 219 L235 290 L128 290 Z M123 291 L248 292 L262 302 L112 302 Z M154 240 L154 270 L219 270" />
        <path className="journey-graph journey-pink" d="M161 262 L175 253 L187 258 L200 242 L214 233" />
        <path className="journey-faint" d="M51 315 Q240 311 333 316 M268 273 L271 108 M269 273 L442 274" />
        <path className="journey-graph" d="M284 254 Q309 248 322 226 T357 217 T390 174 T431 136" />
        <g className="journey-faint">
          <path d="M182 103 L238 63 L297 111 L359 62 M238 63 L240 150 L297 111 L346 159 M182 103 L240 150 M359 62 L410 96 L346 159" />
          {[[182,103],[238,63],[297,111],[359,62],[240,150],[346,159],[410,96]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" />)}
        </g>
        <g className="journey-data-dots">
          {[[69,81],[98,126],[138,58],[185,165],[322,39],[451,72],[444,206],[371,301]].map(([cx,cy], index) => <circle key={cx} cx={cx} cy={cy} r={index % 2 ? 2 : 3} />)}
        </g>
        <path className="journey-pink" d="M302 321 C341 343 389 328 402 293 M392 299 L402 293 L404 304" />
      </g>
    </svg>
  );
}

export function PlanningScene() {
  return (
    <svg viewBox="0 0 540 580" className="journey-scene journey-scene--planning" role="img" aria-labelledby="journey-planning-title journey-planning-description">
      <title id="journey-planning-title">Planning together</title>
      <desc id="journey-planning-description">A team meets around a table beneath a planning board. Tasks move from a backlog across a work tracker. A pink me arrow identifies Mpho, and a small paper shows an A.</desc>
      <g className="journey-ink">
        <path d="M99 42 Q271 35 447 42 L450 203 Q267 207 101 203 Z M215 43 L216 202 M331 42 L331 202" />
        <text x="157" y="70" textAnchor="middle" className="journey-board-type">Backlog</text>
        <text x="274" y="70" textAnchor="middle" className="journey-board-type">In progress</text>
        <text x="390" y="70" textAnchor="middle" className="journey-board-type">Done</text>
        <path className="journey-faint" d="M109 83 Q272 80 441 84 M124 128 L184 127 L185 153 L123 154 Z M241 135 L305 137 L305 166 L240 165 Z M359 96 L421 95 L420 123 L357 124 Z M135 137 L173 137 M252 147 L293 148 M369 106 L407 106" />
        <g className="journey-moving-task">
          <path className="journey-pink" d="M124 96 L184 94 L185 117 L123 119 Z M134 106 L172 105" />
        </g>
        <path d="M116 334 C137 301 397 301 422 335 C408 371 137 372 116 334 Z M146 358 L139 409 M389 359 L395 410" />
        <Figure x={81} y={304} scale={1.08} />
        <Figure x={458} y={304} scale={1.08} />
        <g transform="translate(271 271)"><path d="M-10-31 C-9-45 12-44 12-31 C13-17-9-17-10-31 Z M1-18 L1 17 M0-7 L-22 8 M1-7 L24 8" /></g>
        <g className="journey-mpho" transform="translate(264 410)">
          <path d="M-10-31 C-10-46 12-44 12-32 C13-18-9-17-10-31 Z M1-18 L0 14 M0-9 L-24-24 M1-9 L26-25 M0 14 L-16 37 M0 14 L16 36" />
        </g>
        <path className="journey-faint" d="M180 328 L221 325 L225 344 L183 347 Z M319 326 L346 329 L341 346 L313 341 Z M115 421 Q272 417 418 421" />
        <path className="journey-pink" d="M360 475 C388 444 342 430 287 410 M298 409 L287 410 L293 420" />
        <text x="351" y="507" transform="rotate(-8 351 507)" className="journey-hand">me!</text>
        <g transform="translate(111 472) rotate(-10)">
          <path d="M0 0 L55 2 L56 66 L-2 64 Z M7 9 L30 9 M7 53 L46 55" />
          <text x="27" y="43" textAnchor="middle" className="journey-hand">A</text>
        </g>
      </g>
    </svg>
  );
}
