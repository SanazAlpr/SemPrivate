<script lang="ts">
  import { base } from '$app/paths';

  type Tower = {
    id: 'asinelli' | 'garisenda';
    name: string;
    italian: string;
    year: string;
    detail: string;
    image: string;
    left: string;
    height: string;
    zIndex: number;
  };

  const towers: Tower[] = [
    {
      id: 'asinelli',
      name: 'Asinelli Tower',
      italian: 'Torre degli Asinelli',
      year: '1109–1119',
      detail: 'At 97.2 metres, it is the tallest surviving medieval tower in Bologna.',
      image: 'images/hero/towers/asinelli.webp',
      left: '59%',
      height: '82%',
      zIndex: 3
    },
    {
      id: 'garisenda',
      name: 'Garisenda Tower',
      italian: 'Torre Garisenda',
      year: 'c. 1100',
      detail: 'The celebrated leaning tower, immortalised by Dante in the Divine Comedy.',
      image: 'images/hero/towers/garisenda.webp',
      left: '69%',
      height: '52%',
      zIndex: 4
    }
  ];

  let activeTower: Tower['id'] | null = null;

  function activateOnPointer(event: PointerEvent, id: Tower['id']) {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') activeTower = id;
  }

  function clearOnPointer(event: PointerEvent) {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') activeTower = null;
  }

  function toggleOnTouch(event: PointerEvent, id: Tower['id']) {
    if (event.pointerType === 'touch') activeTower = activeTower === id ? null : id;
  }
</script>

<section class="bologna-hero" aria-label="SEMANTiCS 2027 in Bologna">
  <div class="scene" class:has-active={activeTower !== null}>
    <img class="sky-layer" src={`${base}/images/hero/sky.webp`} alt="" fetchpriority="high" />
    <div class="sky-wash" aria-hidden="true"></div>
    <img class="city-layer" src={`${base}/images/hero/city.webp`} alt="Bologna's historic rooftops, church domes and surrounding hills" fetchpriority="high" />

    <div class="semantic-network" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
        <g class="network-edges">
          <path d="M70 180 230 100 390 190 560 95 730 175 900 85 1080 170 1280 80 1510 175" />
          <path d="M70 180 170 390 390 310 560 470 760 340 940 510 1160 360 1370 520 1510 175" />
          <path d="M230 100 170 390 300 650 560 470 600 760 940 510 1080 720 1370 520 1510 740" />
          <path d="M390 190 390 310 760 340 900 85M730 175 760 340 940 510 1160 360 1280 80" />
        </g>
        <g class="network-points">
          <circle cx="70" cy="180" r="4"/><circle cx="230" cy="100" r="3"/><circle cx="390" cy="190" r="4"/>
          <circle cx="560" cy="95" r="3"/><circle cx="730" cy="175" r="4"/><circle cx="900" cy="85" r="3"/>
          <circle cx="1080" cy="170" r="4"/><circle cx="1280" cy="80" r="3"/><circle cx="1510" cy="175" r="4"/>
          <circle cx="170" cy="390" r="3"/><circle cx="390" cy="310" r="4"/><circle cx="560" cy="470" r="3"/>
          <circle cx="760" cy="340" r="4"/><circle cx="940" cy="510" r="3"/><circle cx="1160" cy="360" r="4"/>
          <circle cx="1370" cy="520" r="3"/><circle cx="300" cy="650" r="3"/><circle cx="600" cy="760" r="4"/>
          <circle cx="1080" cy="720" r="3"/><circle cx="1510" cy="740" r="4"/>
        </g>
      </svg>
    </div>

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

    {#each towers as tower (tower.id)}
      <button
        type="button"
        class="tower"
        class:active={activeTower === tower.id}
        class:dimmed={activeTower !== null && activeTower !== tower.id}
        style:left={tower.left}
        style:height={tower.height}
        style:z-index={activeTower === tower.id ? 8 : tower.zIndex}
        aria-label={`Explore ${tower.name}`}
        aria-expanded={activeTower === tower.id}
        onpointerenter={(event) => activateOnPointer(event, tower.id)}
        onpointerleave={clearOnPointer}
        onpointerdown={(event) => toggleOnTouch(event, tower.id)}
        onfocus={() => activeTower = tower.id}
        onblur={() => activeTower = null}
        onclick={(event) => {
          if (event.detail === 0) activeTower = activeTower === tower.id ? null : tower.id;
        }}
      >
        <img src={`${base}/${tower.image}`} alt="" draggable="false" />
        {#if activeTower === tower.id}
          <span class="tower-popover" role="status">
            <span class="popover-kicker">{tower.italian}</span>
            <strong>{tower.name}</strong>
            <span class="popover-year">BUILT · {tower.year}</span>
            <span class="popover-detail">{tower.detail}</span>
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
  </div>
</section>

<style>
  .bologna-hero{position:relative;min-height:720px;height:min(100svh,980px);overflow:hidden;background:#142b54;color:#fff7e9;isolation:isolate}
  .scene{position:absolute;inset:0;overflow:hidden;isolation:isolate}
  .sky-layer{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:-5}
  .sky-wash{position:absolute;inset:0;z-index:-4;background:linear-gradient(90deg,rgba(13,31,57,.48),transparent 58%),linear-gradient(0deg,rgba(30,36,55,.15),transparent 55%)}
  .city-layer{position:absolute;z-index:-2;left:0;bottom:-1%;width:100%;height:77%;object-fit:cover;object-position:center bottom;pointer-events:none}
  .semantic-network{position:absolute;inset:0;z-index:5;pointer-events:none;opacity:.27;mix-blend-mode:screen}
  .semantic-network svg{width:100%;height:100%}
  .network-edges{fill:none;stroke:#d9eff5;stroke-width:1.25;stroke-opacity:.55;stroke-dasharray:4 10;animation:network-flow 42s linear infinite}
  .network-points{fill:#e9ffff;filter:drop-shadow(0 0 7px rgba(183,238,255,.9))}
  .network-points circle{transform-box:fill-box;transform-origin:center;animation:node-pulse 4.5s ease-in-out infinite}
  .network-points circle:nth-child(3n){animation-delay:-1.5s}
  .network-points circle:nth-child(3n + 1){animation-delay:-3s}
  .conference-brand{position:absolute;top:0;left:6.2%;right:6.2%;height:106px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.28);z-index:12}
  .conference-logo{display:flex;align-items:center;max-width:290px}
  .conference-logo img{display:block;width:100%;max-height:70px;object-fit:contain;object-position:left center}
  .conference-date{font:700 10px/1.5 Arial,sans-serif;letter-spacing:2px;color:#fff4e6;text-shadow:0 1px 8px #24364a}
  .conference-copy{position:absolute;left:9.5%;top:29%;max-width:510px;z-index:10;text-shadow:0 2px 18px rgba(28,32,49,.3);animation:copy-arrive 1s .12s both}
  .conference-kicker{font:700 9px/1 Arial,sans-serif;letter-spacing:2.8px;color:#ffe0b6;margin:0 0 22px}
  .conference-copy h1{font:500 clamp(54px,6.6vw,92px)/.95 'Playfair Display',Georgia,serif;letter-spacing:-3px;margin:0 0 18px}
  .conference-copy h1 span{color:#ffe0b6}
  .conference-copy h2{font:500 clamp(19px,2.1vw,27px)/1.35 'Playfair Display',Georgia,serif;margin:0;max-width:490px}
  .conference-tagline{font:400 12px/1.7 Arial,sans-serif;letter-spacing:.3px;color:#fff0dd;margin:20px 0 28px}
  .conference-link{display:inline-flex;align-items:center;gap:25px;padding:14px 17px;border:1px solid rgba(255,247,233,.8);background:rgba(25,42,59,.28);backdrop-filter:blur(8px);font:700 8px/1 Arial,sans-serif;letter-spacing:1.6px;transition:background .25s,color .25s,transform .25s}
  .conference-link:hover{background:#fff1dc;color:#28394c;transform:translateY(-3px)}
  .conference-link span{font-size:15px}
  .tower{position:absolute;bottom:0;display:block;width:auto;max-width:17%;padding:0;border:0;background:transparent;transform:translateX(-50%);transform-origin:50% 100%;cursor:pointer;z-index:3;transition:filter .35s ease,opacity .35s ease,transform .35s ease;filter:brightness(.91) saturate(.95)}
  .tower img{display:block;height:100%;width:auto;max-width:100%;object-fit:contain;object-position:center bottom;pointer-events:none;user-select:none}
  .tower.active{filter:brightness(1.16) saturate(1.12) drop-shadow(0 0 18px rgba(255,214,155,.55));transform:translateX(-50%) scale(1.035)}
  .tower.dimmed{filter:brightness(.48) saturate(.62) blur(.7px);opacity:.76}
  .tower:focus-visible{outline:2px solid #fff0c8;outline-offset:8px}
  .tower-popover{position:absolute;left:50%;bottom:calc(100% + 15px);width:220px;padding:15px 16px;display:flex;flex-direction:column;gap:7px;text-align:left;background:rgba(22,39,59,.95);border:1px solid rgba(255,231,195,.7);box-shadow:0 12px 32px rgba(24,28,40,.4);backdrop-filter:blur(12px);transform:translateX(-50%);animation:card-pop .2s ease-out both;pointer-events:none}
  .tower-popover:after{content:"";position:absolute;left:calc(50% - 6px);bottom:-7px;width:12px;height:12px;background:#16273b;border-right:1px solid rgba(255,231,195,.7);border-bottom:1px solid rgba(255,231,195,.7);transform:rotate(45deg)}
  .popover-kicker{font:700 8px/1.3 Arial,sans-serif;letter-spacing:1.5px;color:#e9b98e;text-transform:uppercase}
  .tower-popover strong{font:500 18px/1.2 'Playfair Display',Georgia,serif;color:#fff6e8}
  .popover-year{font:700 8px/1.3 Arial,sans-serif;letter-spacing:1.4px;color:#ffd39d}
  .popover-detail{font:400 10px/1.6 Arial,sans-serif;color:#dce1e3}
  .hero-bottomline{position:absolute;left:6.2%;right:6.2%;bottom:0;min-height:62px;display:flex;align-items:center;gap:18px;border-top:1px solid rgba(255,255,255,.35);font:700 8px/1 Arial,sans-serif;letter-spacing:1.5px;color:#fff2df;text-shadow:0 1px 6px #253447;z-index:12}
  .bottom-rule{width:42px;height:1px;background:#ffe0b6}
  .explore-hint{margin-left:auto;color:#fff0d9}
  .explore-hint b{font-size:14px;margin-left:8px}
  @keyframes network-flow{to{stroke-dashoffset:-260}}
  @keyframes node-pulse{0%,100%{opacity:.42;transform:scale(.8)}50%{opacity:1;transform:scale(1.4)}}
  @keyframes card-pop{from{opacity:0;translate:0 7px}to{opacity:1;translate:0 0}}
  @keyframes copy-arrive{from{opacity:0;translate:0 22px}to{opacity:1;translate:0 0}}
  @media(max-width:760px){
    .bologna-hero{height:820px;min-height:760px}
    .city-layer{height:64%;width:145%;max-width:none;left:-23%;object-fit:cover}
    .conference-brand{left:6%;right:6%;height:82px}
    .conference-logo{max-width:190px}
    .conference-logo img{max-height:52px}
    .conference-date{max-width:130px;text-align:right;font-size:8px;letter-spacing:1px}
    .conference-copy{left:7%;right:7%;top:20%;max-width:440px}
    .conference-copy h1{font-size:clamp(50px,12vw,76px)}
    .conference-copy h2{font-size:21px}
    .conference-tagline{font-size:11px}
    .tower{max-width:24%}
    .tower-popover{width:185px}
    .semantic-network{opacity:.19}
    .hero-bottomline{left:6%;right:6%;min-height:58px;gap:9px;font-size:7px;letter-spacing:.7px}
    .hero-bottomline>span:nth-child(3){display:none}
    .explore-hint{font-size:6px}
  }
  @media(max-width:420px){
    .bologna-hero{height:760px;min-height:740px}
    .conference-logo{max-width:155px}
    .conference-copy{top:19%}
    .conference-copy h2{font-size:19px}
    .tower-popover{width:160px;padding:12px}
    .tower-popover strong{font-size:15px}
    .tower-popover .popover-detail{font-size:9px}
    .hero-bottomline{font-size:6px}
    .explore-hint{letter-spacing:0}
  }
  @media(prefers-reduced-motion:reduce){
    .network-edges,.network-points circle,.conference-copy,.tower-popover{animation:none!important}
    .tower{transition:none}
  }
</style>
