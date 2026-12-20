<script lang="ts">
  import { onMount } from 'svelte';
  import { fade } from 'svelte/transition';

  const slides = [
    {
      eyebrow: 'THE SYMBOL OF BOLOGNA',
      title: 'The Two Towers',
      name: 'Le Due Torri',
      description: 'A skyline shaped by centuries of ambition, craft and history.',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Due_Torri_di_Bologna_Asinelli_e_Garisenda.jpg?width=1800',
      credit: 'Vanni Lazzari · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Due_Torri_di_Bologna_Asinelli_e_Garisenda.jpg',
      position: 'center 48%'
    },
    {
      eyebrow: 'A CITY ABOVE THE ROOFTOPS',
      title: 'Bologna, in view',
      name: 'The medieval skyline',
      description: 'Terracotta rooftops and historic towers define the heart of Emilia-Romagna.',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Le_Due_Torri_di_Bologna.jpg?width=1800',
      credit: 'AndrewRm · CC BY 3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Le_Due_Torri_di_Bologna.jpg',
      position: 'center 52%'
    },
    {
      eyebrow: 'A CLOSER PERSPECTIVE',
      title: 'Stone & stories',
      name: 'Asinelli and Garisenda',
      description: 'Two remarkable medieval landmarks, standing side by side in the historic centre.',
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Le_due_torri_-_Bologna.jpg?width=1800',
      credit: 'Giacomo Alessandroni · CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Le_due_torri_-_Bologna.jpg',
      position: 'center 42%'
    }
  ];

  let activeIndex = 0;
  let progress = 0;
  let paused = false;

  function goTo(index: number) {
    activeIndex = (index + slides.length) % slides.length;
    progress = 0;
  }

  function next() {
    goTo(activeIndex + 1);
  }

  function previous() {
    goTo(activeIndex - 1);
  }

  onMount(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const started = Date.now();
    const duration = 7200;
    const timer = window.setInterval(() => {
      if (paused) return;
      progress = Math.min(100, ((Date.now() - started) % duration) / duration * 100);
      if (progress >= 99.5) next();
    }, 80);

    return () => window.clearInterval(timer);
  });
</script>

<section class="tower-slider" aria-label="Discover the Two Towers of Bologna">
  <div class="tower-slider__visual">
    {#key activeIndex}
      <img
        class="tower-slider__image"
        src={slides[activeIndex].image}
        alt={slides[activeIndex].name}
        style:object-position={slides[activeIndex].position}
        transition:fade={{ duration: 650 }}
      />
    {/key}
    <div class="tower-slider__shade"></div>
    <div class="tower-slider__topline">
      <span><i></i> BOLOGNA, ITALY</span>
      <span>44°29′ N&nbsp; 11°20′ E</span>
    </div>
    <div class="tower-slider__copy" aria-live="polite">
      <p class="tower-slider__eyebrow">{slides[activeIndex].eyebrow}</p>
      <h2>{slides[activeIndex].title}</h2>
      <p class="tower-slider__description">{slides[activeIndex].description}</p>
      <a class="tower-slider__credit" href={slides[activeIndex].source} target="_blank" rel="noreferrer">
        Photo: {slides[activeIndex].credit} <span>↗</span>
      </a>
    </div>
    <div class="tower-slider__bottom">
      <div class="tower-slider__counter"><strong>0{activeIndex + 1}</strong><span> / 0{slides.length}</span></div>
      <div class="tower-slider__controls">
        <button type="button" aria-label="Previous photograph" onclick={previous}>←</button>
        <button type="button" aria-label="Next photograph" onclick={next}>→</button>
      </div>
    </div>
    <div class="tower-slider__progress" aria-hidden="true">
      <span style:width={`${progress}%`}></span>
    </div>
  </div>
  <div class="tower-slider__rail">
    <div class="tower-slider__rail-heading">
      <span>THE LANDMARKS</span>
      <span>01 — 03</span>
    </div>
    {#each slides as slide, index}
      <button
        type="button"
        class:active={activeIndex === index}
        class="tower-slider__tab"
        aria-pressed={activeIndex === index}
        onclick={() => goTo(index)}
      >
        <span class="tower-slider__tab-number">0{index + 1}</span>
        <span class="tower-slider__tab-name">{slide.name}</span>
        <span class="tower-slider__tab-arrow">↗</span>
      </button>
    {/each}
    <p class="tower-slider__note">A glimpse of the city hosting SEMANTiCS 2027.</p>
  </div>
</section>

<style>
  .tower-slider{display:grid;grid-template-columns:minmax(0,1fr) 310px;min-height:590px;background:#172630;color:#f5f0e7}
  .tower-slider__visual{position:relative;min-height:590px;overflow:hidden;isolation:isolate;background:#26353b}
  .tower-slider__image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;animation:slow-zoom 8s ease-out both}
  .tower-slider__shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(13,25,33,.88),rgba(13,25,33,.48) 48%,rgba(13,25,33,.05)),linear-gradient(0deg,rgba(13,25,33,.62),transparent 40%)}
  .tower-slider__topline{position:absolute;top:34px;left:6.5%;right:6.5%;display:flex;justify-content:space-between;font-size:9px;letter-spacing:1.8px;color:#e4ddd2}
  .tower-slider__topline i{display:inline-block;width:6px;height:6px;border-radius:50%;background:#df9d70;margin-right:10px}
  .tower-slider__copy{position:absolute;left:12%;top:50%;transform:translateY(-46%);max-width:570px}
  .tower-slider__eyebrow{font-size:10px;letter-spacing:2.4px;color:#e0a77f;margin:0 0 22px}
  .tower-slider__copy h2{font:500 clamp(54px,6.2vw,86px)/.98 'Playfair Display',serif;letter-spacing:-3px;margin:0 0 22px;max-width:600px}
  .tower-slider__description{max-width:390px;color:#d0d2ce;font-size:14px;line-height:1.9;margin:0}
  .tower-slider__credit{display:inline-block;margin-top:27px;color:rgba(245,240,231,.72);font-size:9px;letter-spacing:.3px}
  .tower-slider__credit span{color:#e0a77f;margin-left:8px}
  .tower-slider__bottom{position:absolute;left:6.5%;right:6.5%;bottom:35px;display:flex;align-items:center;justify-content:space-between}
  .tower-slider__counter{font-size:11px;letter-spacing:1px;color:#aab5b4}
  .tower-slider__counter strong{font:500 24px 'Playfair Display',serif;color:#f5f0e7}
  .tower-slider__controls{display:flex;gap:8px}
  .tower-slider__controls button{width:43px;height:43px;border:1px solid rgba(255,255,255,.5);border-radius:50%;background:rgba(15,27,34,.2);color:white;font-size:19px;cursor:pointer;transition:background .2s,border-color .2s}
  .tower-slider__controls button:hover{background:#e8dfd1;border-color:#e8dfd1;color:#172630}
  .tower-slider__progress{position:absolute;left:0;right:0;bottom:0;height:3px;background:rgba(255,255,255,.2)}
  .tower-slider__progress span{display:block;height:100%;background:#df9d70;transition:width .08s linear}
  .tower-slider__rail{padding:48px 32px;display:flex;flex-direction:column;justify-content:center;background:#1b2b34}
  .tower-slider__rail-heading{display:flex;justify-content:space-between;color:#91a0a2;font-size:8px;letter-spacing:1.8px;margin-bottom:26px}
  .tower-slider__tab{display:grid;grid-template-columns:28px 1fr 16px;align-items:center;gap:9px;text-align:left;padding:21px 0;border:0;border-top:1px solid rgba(255,255,255,.14);background:transparent;color:#9eaaab;cursor:pointer;transition:color .2s}
  .tower-slider__tab:last-of-type{border-bottom:1px solid rgba(255,255,255,.14)}
  .tower-slider__tab.active{color:#f5f0e7}
  .tower-slider__tab-number{font-size:9px;color:#d69b72}
  .tower-slider__tab-name{font:500 17px 'Playfair Display',serif}
  .tower-slider__tab-arrow{font-size:15px;opacity:0;transform:translate(-4px,4px);transition:opacity .2s,transform .2s}
  .tower-slider__tab.active .tower-slider__tab-arrow{opacity:1;transform:none;color:#df9d70}
  .tower-slider__note{margin:38px 0 0;color:#849294;font-size:10px;line-height:1.8;max-width:190px}
  @keyframes slow-zoom{from{transform:scale(1.07)}to{transform:scale(1)}}
  @media(max-width:900px){.tower-slider{grid-template-columns:minmax(0,1fr) 250px}.tower-slider__rail{padding:35px 22px}.tower-slider__copy{left:8%}}
  @media(max-width:640px){.tower-slider{grid-template-columns:1fr}.tower-slider__visual{min-height:560px}.tower-slider__copy{left:7%;right:7%;top:48%}.tower-slider__copy h2{font-size:57px}.tower-slider__description{font-size:13px}.tower-slider__topline{left:7%;right:7%;font-size:8px}.tower-slider__bottom{left:7%;right:7%;bottom:26px}.tower-slider__rail{padding:28px 7% 36px}.tower-slider__rail-heading{margin-bottom:15px}.tower-slider__tab{padding:16px 0}.tower-slider__note{margin-top:22px}}
  @media(prefers-reduced-motion:reduce){.tower-slider__image{animation:none}.tower-slider__controls button,.tower-slider__tab-arrow{transition:none}}
</style>
