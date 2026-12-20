<script lang="ts">
  import { base } from '$app/paths';

  const towers = [
    { id: 'asinelli', name: 'Asinelli Tower', year: '1109–1119', x: '45.1%', y: '9%', detail: 'The tallest surviving medieval tower in Bologna.' },
    { id: 'garisenda', name: 'Garisenda Tower', year: 'c. 1100', x: '54.2%', y: '31%', detail: 'The celebrated leaning tower, known from Dante’s Divine Comedy.' },
    { id: 'azzoguidi', name: 'Azzoguidi Tower', year: '12th century', x: '32.5%', y: '44%', detail: 'Also known as the Altabella, one of the city’s best-known medieval towers.' },
    { id: 'prendiparte', name: 'Prendiparte Tower', year: 'c. 1150', x: '20.8%', y: '55%', detail: 'A medieval tower also known as the Coronata.' },
    { id: 'galluzzi', name: 'Galluzzi Tower', year: '13th century', x: '69.4%', y: '53%', detail: 'A family tower close to Piazza Galvani.' },
    { id: 'alberici', name: 'Alberici Tower', year: '12th century', x: '78.4%', y: '59%', detail: 'A historic tower in Bologna’s medieval centre.' },
    { id: 'lapi', name: 'Lapi Tower', year: '12th century', x: '91.2%', y: '59%', detail: 'A surviving trace of Bologna’s dense medieval skyline.' }
  ];

  let selectedTower: string | null = null;
  let pointerX = 0;
  let pointerY = 0;

  function moveScene(event: PointerEvent) {
    const rect = event.currentTarget instanceof HTMLElement ? event.currentTarget.getBoundingClientRect() : null;
    if (!rect || event.pointerType === 'touch') return;
    pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
  }

  function resetScene() {
    pointerX = 0;
    pointerY = 0;
  }
</script>

<section
  class="bologna-hero"
  aria-label="SEMANTiCS 2027 in Bologna"
  onpointermove={moveScene}
  onpointerleave={resetScene}
  style={`--pointer-x:${pointerX}px; --pointer-y:${pointerY}px;`}
>
  <div class="hero-artwork">
    <img
      src={`${base}/images/bologna-anime-skyline.webp`}
      alt="Anime-inspired panoramic illustration of Bologna’s medieval towers at sunset"
      fetchpriority="high"
    />
  </div>
  <div class="hero-shade"></div>

  <svg class="semantic-network" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
    <g class="network-links">
      <path d="M75 170 190 105 310 165 430 90 555 145 690 75 835 145 945 85" />
      <path d="M75 170 150 315 275 265 390 360 520 285 655 375 790 285 945 385" />
      <path d="M190 105 150 315 M310 165 275 265 300 470 M430 90 390 360 510 505 M555 145 520 285 655 375 700 525 M690 75 790 285 835 145 M835 145 945 385 M75 170 45 430 M275 265 150 520 M790 285 900 535" />
      <path d="M150 315 300 470 510 505 700 525 900 535 M390 360 655 375 945 385" />
    </g>
    <g class="network-nodes">
      <circle cx="75" cy="170" r="3"/><circle cx="190" cy="105" r="2.5"/><circle cx="310" cy="165" r="3"/>
      <circle cx="430" cy="90" r="2.5"/><circle cx="555" cy="145" r="3"/><circle cx="690" cy="75" r="2.5"/>
      <circle cx="835" cy="145" r="3"/><circle cx="945" cy="85" r="2.5"/><circle cx="150" cy="315" r="3"/>
      <circle cx="275" cy="265" r="2.5"/><circle cx="390" cy="360" r="3"/><circle cx="520" cy="285" r="2.5"/>
      <circle cx="655" cy="375" r="3"/><circle cx="790" cy="285" r="2.5"/><circle cx="945" cy="385" r="3"/>
      <circle cx="45" cy="430" r="2.5"/><circle cx="300" cy="470" r="3"/><circle cx="510" cy="505" r="2.5"/>
      <circle cx="700" cy="525" r="3"/><circle cx="900" cy="535" r="2.5"/>
    </g>
  </svg>

  <header class="conference-brand">
    <a class="conference-logo" href="#top" aria-label="SEMANTiCS 2027 home">
      <img src="https://2027.semantics.cc/img/semantics-logo-white-blue-dark.png" alt="SEMANTiCS 2027" />
    </a>
    <div class="conference-date">BOLOGNA, 6–8 SEPTEMBER 2027</div>
  </header>

  <div class="conference-copy">
    <p class="conference-kicker">THE CITY OF TOWERS · ITALY</p>
    <h1>SEMANTiCS <span>2027</span></h1>
    <h2>23rd International Conference<br />on Semantic Systems</h2>
    <p class="conference-tagline">Where knowledge, data and meaning meet.</p>
    <a class="conference-link" href="#about">DISCOVER THE CONFERENCE <span>↗</span></a>
  </div>

  {#each towers as tower}
    <button
      type="button"
      class="tower-marker"
      class:chosen={selectedTower === tower.id}
      style:left={tower.x}
      style:top={tower.y}
      aria-label={`Show details for ${tower.name}`}
      aria-expanded={selectedTower === tower.id}
      onclick={() => selectedTower = selectedTower === tower.id ? null : tower.id}
      onmouseenter={() => selectedTower = tower.id}
      onfocus={() => selectedTower = tower.id}
    >
      <span class="marker-pulse"></span>
      {#if selectedTower === tower.id}
        <span class="tower-card">
          <strong>{tower.name}</strong>
          <span class="tower-year">BUILT · {tower.year}</span>
          <span class="tower-detail">{tower.detail}</span>
        </span>
      {/if}
    </button>
  {/each}

  <div class="hero-bottomline">
    <span>BOLOGNA, ITALY</span>
    <span class="bottom-rule"></span>
    <span>23rd INTERNATIONAL CONFERENCE ON SEMANTIC SYSTEMS</span>
    <span class="explore-hint">HOVER OVER A TOWER TO EXPLORE <b>↓</b></span>
  </div>
</section>

<style>
  .bologna-hero{position:relative;isolation:isolate;min-height:760px;height:min(100svh,980px);overflow:hidden;background:#1a2938;color:#fff7e9;--pointer-x:0px;--pointer-y:0px}
  .hero-artwork{position:absolute;inset:-2%;z-index:-3;overflow:hidden;transform:translate3d(var(--pointer-x),var(--pointer-y),0);transition:transform .18s ease-out}
  .hero-artwork img{width:100%;height:100%;object-fit:cover;object-position:center 53%;transform:scale(1.055);animation:skyline-drift 24s ease-in-out infinite alternate;will-change:transform}
  .hero-shade{position:absolute;inset:0;z-index:-2;background:linear-gradient(90deg,rgba(17,31,49,.68) 0%,rgba(17,31,49,.24) 36%,rgba(17,31,49,.02) 72%),linear-gradient(0deg,rgba(17,29,44,.68),transparent 25%,rgba(17,29,44,.12))}
  .semantic-network{position:absolute;inset:0;width:100%;height:100%;z-index:-1;overflow:visible;pointer-events:none;opacity:.34;mix-blend-mode:screen}
  .network-links{fill:none;stroke:#c8e5e9;stroke-width:1;stroke-opacity:.42;stroke-dasharray:3 8;animation:network-flow 32s linear infinite}
  .network-nodes{fill:#e3f7f2;filter:drop-shadow(0 0 5px rgba(177,239,237,.9))}
  .network-nodes circle{transform-box:fill-box;transform-origin:center;animation:node-breathe 4s ease-in-out infinite}
  .network-nodes circle:nth-child(3n){animation-delay:-1.3s}
  .network-nodes circle:nth-child(3n + 1){animation-delay:-2.6s}
  .conference-brand{position:absolute;top:0;left:6.2%;right:6.2%;height:106px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.28);z-index:5}
  .conference-logo{display:flex;align-items:center;max-width:290px}
  .conference-logo img{display:block;width:100%;max-height:70px;object-fit:contain;object-position:left center}
  .conference-date{font:700 10px/1 Arial,sans-serif;letter-spacing:2px;color:#fff4e6;text-shadow:0 1px 8px #24364a}
  .conference-copy{position:absolute;left:9.5%;top:29%;max-width:510px;text-shadow:0 2px 18px rgba(28,32,49,.3);animation:copy-arrive 1s .12s both}
  .conference-kicker{font:700 9px/1 Arial,sans-serif;letter-spacing:2.8px;color:#ffe0b6;margin:0 0 22px}
  .conference-copy h1{font:500 clamp(54px,6.6vw,92px)/.95 'Playfair Display',Georgia,serif;letter-spacing:-3px;margin:0 0 18px}
  .conference-copy h1 span{color:#ffe0b6}
  .conference-copy h2{font:500 clamp(19px,2.1vw,27px)/1.35 'Playfair Display',Georgia,serif;margin:0;max-width:490px}
  .conference-tagline{font:400 12px/1.7 Arial,sans-serif;letter-spacing:.3px;color:#fff0dd;margin:20px 0 28px}
  .conference-link{display:inline-flex;align-items:center;gap:25px;padding:14px 17px;border:1px solid rgba(255,247,233,.8);background:rgba(25,42,59,.28);backdrop-filter:blur(8px);font:700 8px/1 Arial,sans-serif;letter-spacing:1.6px;transition:background .25s,color .25s,transform .25s}
  .conference-link:hover{background:#fff1dc;color:#28394c;transform:translateY(-3px)}
  .conference-link span{font-size:15px}
  .tower-marker{position:absolute;z-index:4;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:transparent;transform:translate(-50%,-50%);cursor:pointer}
  .marker-pulse{position:absolute;inset:6px;border-radius:50%;background:#fff0bf;box-shadow:0 0 0 4px rgba(255,237,192,.27),0 0 18px 5px rgba(255,229,159,.8);animation:marker-glow 2.4s ease-in-out infinite}
  .tower-marker.chosen{z-index:8}
  .tower-marker.chosen .marker-pulse{background:#fff;border-color:#fff;box-shadow:0 0 0 7px rgba(255,239,199,.35),0 0 28px 9px #ffe0a2}
  .tower-card{position:absolute;left:50%;bottom:calc(100% + 15px);width:210px;padding:15px 16px;display:flex;flex-direction:column;gap:7px;text-align:left;background:rgba(22,39,59,.94);border:1px solid rgba(255,231,195,.65);box-shadow:0 12px 32px rgba(24,28,40,.35);backdrop-filter:blur(12px);transform:translateX(-50%);animation:card-pop .2s ease-out both;pointer-events:none}
  .tower-card:after{content:"";position:absolute;left:calc(50% - 6px);bottom:-7px;width:12px;height:12px;background:#16273b;border-right:1px solid rgba(255,231,195,.65);border-bottom:1px solid rgba(255,231,195,.65);transform:rotate(45deg)}
  .tower-card strong{font:500 17px/1.2 'Playfair Display',Georgia,serif;color:#fff6e8}
  .tower-year{font:700 8px/1.3 Arial,sans-serif;letter-spacing:1.4px;color:#ffd39d}
  .tower-detail{font:400 10px/1.6 Arial,sans-serif;color:#dce1e3}
  .hero-bottomline{position:absolute;left:6.2%;right:6.2%;bottom:0;min-height:62px;display:flex;align-items:center;gap:18px;border-top:1px solid rgba(255,255,255,.35);font:700 8px/1 Arial,sans-serif;letter-spacing:1.5px;color:#fff2df;text-shadow:0 1px 6px #253447;z-index:5}
  .bottom-rule{width:42px;height:1px;background:#ffe0b6}
  .explore-hint{margin-left:auto;color:#fff0d9}
  .explore-hint b{font-size:14px;margin-left:8px}
  @keyframes network-flow{to{stroke-dashoffset:-220}}
  @keyframes node-breathe{0%,100%{opacity:.5;transform:scale(.8)}50%{opacity:1;transform:scale(1.45)}}
  @keyframes skyline-drift{from{transform:scale(1.055)}to{transform:scale(1.11)}}
  @keyframes marker-glow{0%,100%{opacity:.85;transform:scale(.88)}50%{opacity:1;transform:scale(1.12)}}
  @keyframes card-pop{from{opacity:0;translate:0 7px}to{opacity:1;translate:0 0}}
  @keyframes copy-arrive{from{opacity:0;translate:0 22px}to{opacity:1;translate:0 0}}
  @media(max-width:760px){.bologna-hero{height:820px;min-height:760px}.hero-artwork{inset:0}.hero-artwork img{object-position:53% center}.hero-shade{background:linear-gradient(90deg,rgba(17,31,49,.55),rgba(17,31,49,.08)),linear-gradient(0deg,rgba(17,29,44,.78),transparent 60%)}.conference-brand{left:6%;right:6%;height:82px}.conference-logo{max-width:190px}.conference-logo img{max-height:52px}.conference-date{max-width:130px;text-align:right;font-size:8px;line-height:1.6;letter-spacing:1px}.conference-copy{left:7%;right:7%;top:24%;max-width:440px}.conference-copy h1{font-size:clamp(50px,12vw,76px)}.conference-copy h2{font-size:21px}.conference-tagline{font-size:11px}.tower-marker{width:30px;height:30px}.tower-card{width:180px}.hero-bottomline{left:6%;right:6%;min-height:58px;gap:9px;font-size:7px;letter-spacing:.7px}.hero-bottomline>span:nth-child(3){display:none}.explore-hint{font-size:6px}}
  @media(max-width:420px){.bologna-hero{height:760px;min-height:740px}.conference-logo{max-width:155px}.conference-copy{top:22%}.conference-copy h2{font-size:19px}.hero-bottomline{font-size:6px}.explore-hint{letter-spacing:0}.tower-card{width:155px;padding:12px}.tower-card strong{font-size:15px}}
  @media(prefers-reduced-motion:reduce){.hero-artwork{transform:none!important;transition:none}.hero-artwork img,.marker-pulse,.conference-copy,.tower-card,.network-links,.network-nodes circle{animation:none!important}.hero-artwork img{transform:none}}
</style>
