<script lang="ts">
  type Tower = {
    id: string;
    name: string;
    italian: string;
    year: string;
    detail: string;
    left: string;
    top: string;
    width: string;
    height: string;
  };

  const towers: Tower[] = [
    { id: 'azzoguidi', name: 'Azzoguidi Tower', italian: 'Torre Azzoguidi', year: '12th century', detail: 'Known as the Altabella, this is one of Bologna’s tallest surviving medieval towers.', left: '22%', top: '53%', width: '8%', height: '45%' },
    { id: 'lapi', name: 'Lapi Towers', italian: 'Torri dei Lapi', year: '12th century', detail: 'A pair of medieval towers woven into the historic city fabric.', left: '9%', top: '69%', width: '7%', height: '30%' },
    { id: 'asinelli', name: 'Asinelli Tower', italian: 'Torre degli Asinelli', year: '1109–1119', detail: 'At 97.2 metres, it is the tallest surviving medieval tower in Bologna.', left: '41%', top: '15%', width: '9%', height: '84%' },
    { id: 'garisenda', name: 'Garisenda Tower', italian: 'Torre Garisenda', year: 'c. 1100', detail: 'The famous leaning tower, immortalised by Dante in the Divine Comedy.', left: '52%', top: '43%', width: '9%', height: '56%' },
    { id: 'prendiparte', name: 'Prendiparte Tower', italian: 'Torre Prendiparte', year: 'c. 1150', detail: 'Also called the Coronata, it rises to almost 60 metres.', left: '67%', top: '38%', width: '8%', height: '61%' },
    { id: 'galluzzi', name: 'Galluzzi Tower', italian: 'Torre Galluzzi', year: '1257', detail: 'Built for the powerful Galluzzi family in the heart of medieval Bologna.', left: '80%', top: '59%', width: '7%', height: '40%' },
    { id: 'alberici', name: 'Alberici Tower', italian: 'Torre Alberici', year: '12th century', detail: 'A distinctive medieval tower whose base has hosted a shop since 1273.', left: '92%', top: '66%', width: '6%', height: '33%' }
  ];

  let activeTower: string | null = 'asinelli';

  function activate(id: string) {
    activeTower = activeTower === id ? null : id;
  }
</script>

<section class="tower-atlas" aria-label="Illustrated skyline of Bologna's medieval towers">
  <div class="atlas-heading">
    <div>
      <p class="eyebrow">BOLOGNA · THE CITY OF TOWERS</p>
      <h2>A skyline of <em>stories.</em></h2>
    </div>
    <p class="atlas-intro">Seven landmarks. Centuries of history.<br />Explore the towers of medieval Bologna.</p>
  </div>

  <div class="skyline" class:has-selection={activeTower !== null}>
    <div class="skyline-caption"><span>AN ANIME-INSPIRED CITYSCAPE</span><span>44°29′ N&nbsp; 11°20′ E</span></div>

    <svg class="city-art" viewBox="0 0 1600 700" role="img" aria-label="Anime-inspired illustration of Bologna's medieval skyline at sunset" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#657fa7"/><stop offset=".48" stop-color="#f0a27d"/><stop offset="1" stop-color="#f6c18a"/></linearGradient>
        <linearGradient id="sunset" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe4a8"/><stop offset="1" stop-color="#e78c68"/></linearGradient>
        <linearGradient id="brick" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8f4938"/><stop offset=".45" stop-color="#d17a53"/><stop offset="1" stop-color="#753d37"/></linearGradient>
        <linearGradient id="brickLight" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#c36d4d"/><stop offset=".5" stop-color="#edaa73"/><stop offset="1" stop-color="#9d5140"/></linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9d4c3b"/><stop offset="1" stop-color="#593a3b"/></linearGradient>
        <filter id="softGlow"><feGaussianBlur stdDeviation="18"/></filter>
        <pattern id="brickLines" width="22" height="16" patternUnits="userSpaceOnUse"><path d="M0 8H22M11 0V8M0 8V16" stroke="#572f32" stroke-opacity=".22" stroke-width="1"/></pattern>
      </defs>

      <rect width="1600" height="700" fill="url(#sky)"/>
      <circle cx="280" cy="210" r="115" fill="#ffe2aa" opacity=".6" filter="url(#softGlow)"/>
      <circle cx="280" cy="210" r="65" fill="#ffe7bd" opacity=".78"/>
      <path d="M0 290Q170 210 340 275T680 260T1020 275T1360 230T1600 260V440H0Z" fill="#e7a080" opacity=".32"/>
      <g fill="#fff0d6" opacity=".34">
        <path d="M80 140q45-38 94-2q52-20 79 16q-72 17-173 0z"/><path d="M1020 120q50-42 105-5q53-16 84 20q-93 17-189 0z"/><path d="M1270 260q36-29 75-2q44-12 68 18q-73 14-143 0z"/>
      </g>
      <path d="M0 420Q180 340 350 410T700 385T1050 410T1400 365T1600 400V700H0Z" fill="#65736c" opacity=".55"/>
      <path d="M0 480Q220 410 430 470T850 450T1240 465T1600 430V700H0Z" fill="#435b59" opacity=".5"/>

      <!-- distant rooftops -->
      <g fill="#a75b49" opacity=".85">
        <path d="M0 470L75 415 145 470V640H0zM115 490L180 435 245 490V620H115zM240 475L320 410 400 475V630H240zM380 490L450 430 525 490V630H380zM1030 470L1100 405 1170 470V630H1030zM1150 485L1225 420 1300 485V640H1150zM1290 465L1370 400 1450 465V640H1290zM1430 490L1510 425 1600 490V650H1430z"/>
      </g>
      <g fill="#e9a16d" opacity=".55">
        <path d="M0 470L75 415 145 470H0zM115 490L180 435 245 490H115zM240 475L320 410 400 475H240zM380 490L450 430 525 490H380zM1030 470L1100 405 1170 470H1030zM1150 485L1225 420 1300 485H1150zM1290 465L1370 400 1450 465H1290zM1430 490L1510 425 1600 490H1430z"/>
      </g>

      <!-- left medieval towers -->
      <g class="drawn-tower">
        <path d="M285 560V290L304 267H370L389 290V560Z" fill="url(#brickLight)" stroke="#673b38" stroke-width="5"/>
        <path d="M276 292H398L381 269H294Z" fill="#5c3a3b" stroke="#75443e" stroke-width="4"/>
        <path d="M295 315H378M295 344H378M295 373H378M295 402H378M295 431H378" stroke="#78423a" stroke-width="3" opacity=".55"/>
        <path d="M314 315v28m42-28v28m-42 26v28m42-28v28m-42 28v28m42-28v28" stroke="#55383a" stroke-width="8"/>
      </g>
      <g class="drawn-tower">
        <path d="M120 590V405L139 386H188L207 405V590Z" fill="url(#brick)" stroke="#633b38" stroke-width="4"/>
        <path d="M112 406H215L199 385H130Z" fill="#563a3c" stroke="#70423b" stroke-width="3"/>
        <path d="M145 430v27m37-27v27m-37 25v27m37-27v27" stroke="#4d3436" stroke-width="7"/>
      </g>

      <!-- Azzoguidi -->
      <g class="drawn-tower">
        <path d="M330 570V320L348 299H415L432 320V570Z" fill="url(#brickLight)" stroke="#673b38" stroke-width="5"/>
        <path d="M321 321H441L425 299H340Z" fill="#56383a" stroke="#70413b" stroke-width="4"/>
        <path d="M345 345H418M345 380H418M345 415H418M345 450H418" stroke="#78423a" stroke-width="3" opacity=".55"/>
        <path d="M365 345v30m37-30v30m-37 25v30m37-30v30m-37 25v30m37-30v30" stroke="#513638" stroke-width="8"/>
      </g>

      <!-- Asinelli, tallest -->
      <g class="drawn-tower asinelli-art">
        <path d="M635 640L652 105L675 72H760L783 105L800 640Z" fill="url(#brickLight)" stroke="#633a37" stroke-width="6"/>
        <path d="M642 108H793L778 75H668Z" fill="#51383a" stroke="#70413c" stroke-width="5"/>
        <path d="M652 175H785M650 250H787M648 325H790M646 400H793M644 475H795M642 550H798" stroke="#7d493d" stroke-width="4" opacity=".5"/>
        <path d="M676 135v28m83-28v28m-83 47v28m83-28v28m-83 47v28m83-28v28m-83 47v28m83-28v28m-83 47v28m83-28v28m-83 47v28m83-28v28" stroke="#513638" stroke-width="11"/>
        <path d="M628 108H807L789 87H648Z" fill="#68413b" stroke="#513638" stroke-width="4"/>
        <path d="M655 92H780L764 65H672Z" fill="#d58a5d" stroke="#633a37" stroke-width="4"/>
        <path d="M690 72V49H745V72" fill="#b9664c" stroke="#633a37" stroke-width="4"/>
        <path d="M700 49V28H735V49" fill="#8f5143" stroke="#633a37" stroke-width="4"/>
        <path d="M717 28V8" stroke="#543a3b" stroke-width="4"/>
        <path d="M635 640L800 640" stroke="#50373a" stroke-width="8"/>
      </g>

      <!-- Garisenda, leaning -->
      <g class="drawn-tower garisenda-art">
        <path d="M820 640L858 320L878 292H950L969 321L1000 640Z" fill="url(#brick)" stroke="#633a37" stroke-width="6"/>
        <path d="M850 322H974L956 292H873Z" fill="#57393a" stroke="#70413c" stroke-width="4"/>
        <path d="M861 365H979M854 415H984M848 465H990M842 515H995M836 565H999" stroke="#713e39" stroke-width="4" opacity=".55"/>
        <path d="M888 350v28m48-28v28m-54 22v28m48-28v28m-55 22v28m48-28v28m-55 22v28m48-28v28" stroke="#4f3537" stroke-width="10"/>
      </g>

      <!-- Prendiparte -->
      <g class="drawn-tower">
        <path d="M1080 640V275L1098 250H1160L1178 275V640Z" fill="url(#brickLight)" stroke="#633a37" stroke-width="5"/>
        <path d="M1072 276H1186L1170 250H1090Z" fill="#573a3b" stroke="#70413c" stroke-width="4"/>
        <path d="M1092 315H1166M1092 360H1166M1092 405H1166M1092 450H1166M1092 495H1166M1092 540H1166" stroke="#77433b" stroke-width="3" opacity=".5"/>
        <path d="M1110 300v28m38-28v28m-38 48v28m38-28v28m-38 48v28m38-28v28m-38 48v28m38-28v28" stroke="#503638" stroke-width="9"/>
        <path d="M1078 280H1180" stroke="#f3bd83" stroke-width="7" opacity=".6"/>
      </g>

      <!-- Galluzzi -->
      <g class="drawn-tower">
        <path d="M1270 640V390L1288 366H1350L1368 390V640Z" fill="url(#brick)" stroke="#633a37" stroke-width="5"/>
        <path d="M1262 391H1376L1359 366H1280Z" fill="#56393a" stroke="#70413c" stroke-width="4"/>
        <path d="M1284 430H1354M1284 470H1354M1284 510H1354M1284 550H1354" stroke="#78423a" stroke-width="3" opacity=".55"/>
        <path d="M1300 415v29m39-29v29m-39 29v29m39-29v29m-39 29v29m39-29v29" stroke="#513638" stroke-width="9"/>
      </g>

      <!-- Alberici -->
      <g class="drawn-tower">
        <path d="M1430 640V430L1447 409H1508L1525 430V640Z" fill="url(#brickLight)" stroke="#633a37" stroke-width="5"/>
        <path d="M1422 431H1533L1517 409H1439Z" fill="#56393a" stroke="#70413c" stroke-width="4"/>
        <path d="M1445 465H1510M1445 505H1510M1445 545H1510" stroke="#78423a" stroke-width="3" opacity=".55"/>
        <path d="M1460 450v28m38-28v28m-38 30v28m38-28v28" stroke="#513638" stroke-width="9"/>
      </g>

      <!-- foreground arcades and rooftops -->
      <path d="M0 590L100 540 190 590 280 530 370 590 480 530 580 590 690 540 800 590 900 535 1010 590 1110 530 1220 590 1320 535 1430 590 1530 540 1600 575V700H0Z" fill="#a85645" stroke="#633d3a" stroke-width="5"/>
      <path d="M0 590L100 540 190 590 280 530 370 590 480 530 580 590 690 540 800 590 900 535 1010 590 1110 530 1220 590 1320 535 1430 590 1530 540 1600 575" fill="none" stroke="#e5a06e" stroke-width="8"/>
      <path d="M0 640H1600V700H0Z" fill="#533b3b"/>
      <g fill="#f3b17b" opacity=".45">
        <path d="M60 630h65v70H60zM240 620h60v80h-60zM460 620h70v80h-70zM690 625h65v75h-65zM930 620h65v80h-65zM1180 620h70v80h-70zM1410 620h65v80h-65z"/>
      </g>
      <g fill="#513638" opacity=".75">
        <path d="M80 645h24v55H80zM260 638h22v62h-22zM480 638h25v62h-25zM710 642h22v58h-22zM950 638h22v62h-22zM1200 638h25v62h-25zM1430 638h22v62h-22z"/>
      </g>
      <g fill="#ffe2b4" opacity=".8">
        <circle cx="510" cy="170" r="3"/><circle cx="540" cy="210" r="2"/><circle cx="1020" cy="190" r="3"/><circle cx="1220" cy="150" r="2"/><circle cx="1450" cy="240" r="3"/>
      </g>
    </svg>

    {#each towers as tower}
      <button
        type="button"
        class="tower-hit"
        class:active={activeTower === tower.id}
        class:expanded={activeTower === tower.id}
        style:left={tower.left}
        style:top={tower.top}
        style:width={tower.width}
        style:height={tower.height}
        aria-label={'Explore ' + tower.name}
        aria-expanded={activeTower === tower.id}
        onclick={() => activate(tower.id)}
        onmouseenter={() => activeTower = tower.id}
        onfocus={() => activeTower = tower.id}
      >
        <span class="hit-dot"></span>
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

    <div class="skyline-footer"><span>HOVER OR TAP A TOWER TO DISCOVER ITS STORY</span><span>01 — 07</span></div>
  </div>
  <p class="history-note">Dates are approximate where medieval records do not establish an exact construction year.</p>
</section>

<style>
  .tower-atlas{background:#f2e8d9;color:#26353b;padding:clamp(54px,7vw,100px) clamp(20px,6vw,96px) 28px;overflow:hidden}
  .atlas-heading{display:flex;align-items:end;justify-content:space-between;gap:30px;max-width:1500px;margin:0 auto 34px}
  .eyebrow{font-size:10px;letter-spacing:2.5px;color:#a45e48;margin:0 0 15px;font-weight:700}
  .atlas-heading h2{font:500 clamp(42px,5.6vw,76px)/1 'Playfair Display',Georgia,serif;letter-spacing:-2.5px;margin:0}
  .atlas-heading h2 em{color:#b46b50;font-weight:400}
  .atlas-intro{font:400 13px/1.9 Arial,sans-serif;color:#66706b;margin:0 0 5px;max-width:260px}
  .skyline{position:relative;max-width:1500px;height:clamp(430px,48vw,690px);min-height:430px;margin:auto;overflow:hidden;background:#e8a17c;isolation:isolate;box-shadow:0 24px 60px rgba(79,54,46,.16)}
  .skyline:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(27,39,51,.1),transparent 30%,rgba(34,35,38,.14));z-index:1}
  .skyline-caption,.skyline-footer{position:absolute;z-index:4;left:28px;right:28px;display:flex;justify-content:space-between;color:#fff4e6;font:700 8px/1 Arial,sans-serif;letter-spacing:2px;text-shadow:0 1px 5px rgba(35,29,34,.5);pointer-events:none}
  .skyline-caption{top:25px}.skyline-footer{bottom:22px}
  .city-art{position:absolute;inset:0;width:100%;height:100%;z-index:0}
  .drawn-tower{transform-box:fill-box;transform-origin:50% 100%;animation:tower-breathe 5s ease-in-out infinite}
  .asinelli-art{animation-delay:-1.5s}.garisenda-art{animation-delay:-3s}
  .tower-hit{position:absolute;z-index:3;display:flex;justify-content:center;align-items:flex-start;padding:0;border:0;background:transparent;cursor:pointer;transform:translate(-50%,-10%);outline:none}
  .tower-hit:before{content:"";position:absolute;inset:0;border-radius:48% 48% 0 0;background:transparent;transition:background .25s,box-shadow .25s}
  .tower-hit:hover:before,.tower-hit:focus-visible:before,.tower-hit.active:before{background:rgba(255,235,202,.08);box-shadow:inset 0 0 0 1px rgba(255,239,211,.55),0 0 25px rgba(255,220,168,.28)}
  .hit-dot{position:absolute;top:8%;left:50%;width:11px;height:11px;border:2px solid #fff3dc;border-radius:50%;background:#c66f51;box-shadow:0 0 0 5px rgba(255,242,219,.22);transform:translateX(-50%);transition:transform .2s,box-shadow .2s}
  .tower-hit:hover .hit-dot,.tower-hit.active .hit-dot{transform:translateX(-50%) scale(1.35);box-shadow:0 0 0 8px rgba(255,242,219,.3),0 0 24px #fff0cf}
  .tower-popover{position:absolute;left:50%;bottom:calc(100% - 5px);width:clamp(190px,18vw,260px);padding:17px 18px 16px;text-align:left;display:flex;flex-direction:column;gap:7px;background:rgba(31,47,54,.94);color:#fff4e6;border:1px solid rgba(255,231,200,.55);box-shadow:0 16px 35px rgba(38,30,31,.3);backdrop-filter:blur(12px);transform:translate(-50%,-8px);animation:popup-in .22s ease-out both;pointer-events:none}
  .tower-popover:after{content:"";position:absolute;left:calc(50% - 6px);bottom:-7px;width:12px;height:12px;background:#1f2f36;border-right:1px solid rgba(255,231,200,.55);border-bottom:1px solid rgba(255,231,200,.55);transform:rotate(45deg)}
  .popover-kicker{font:700 8px/1.3 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#e5a77c}
  .tower-popover strong{font:500 19px/1.15 'Playfair Display',Georgia,serif;color:#fff8ee}
  .popover-year{font:700 8px/1.4 Arial,sans-serif;letter-spacing:1.3px;color:#f0bb8f}
  .popover-detail{font:400 10px/1.65 Arial,sans-serif;color:#d7d6cf}
  .history-note{max-width:1500px;margin:15px auto 0;color:#7c7770;font:italic 10px/1.6 Arial,sans-serif}
  @keyframes popup-in{from{opacity:0;transform:translate(-50%,0)}to{opacity:1;transform:translate(-50%,-8px)}}
  @keyframes tower-breathe{0%,100%{translate:0 0}50%{translate:0 -4px}}
  @media(max-width:760px){.tower-atlas{padding:48px 16px 24px}.atlas-heading{align-items:start;flex-direction:column;gap:14px;margin-bottom:22px}.atlas-intro br{display:none}.skyline{height:540px;min-height:540px}.skyline-caption,.skyline-footer{left:14px;right:14px;font-size:7px;letter-spacing:1px}.skyline-caption{top:15px}.skyline-footer{bottom:13px}.tower-popover{width:190px;padding:13px}.tower-popover strong{font-size:16px}.popover-detail{font-size:9px}.tower-hit{min-width:28px}.history-note{font-size:9px}}
  @media(max-width:420px){.skyline{height:470px;min-height:470px}.tower-popover{width:165px}.tower-popover strong{font-size:14px}.popover-detail{font-size:8px}.skyline-caption span:last-child{display:none}}
  @media(prefers-reduced-motion:reduce){.drawn-tower{animation:none}.tower-popover{animation:none}.hit-dot,.tower-hit:before{transition:none}}
</style>
