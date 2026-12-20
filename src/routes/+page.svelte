<script lang="ts">
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import * as THREE from 'three';

  let cityCanvas: HTMLCanvasElement;
  let heroSection: HTMLElement;

  onMount(() => {
    let cleanup = () => {};
    let cancelled = false;

    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger')
      ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#172630');
    scene.fog = new THREE.Fog('#172630', 18, 48);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 7.2, 22);
    camera.lookAt(0, 3.2, 0);

    const renderer = new THREE.WebGLRenderer({ canvas: cityCanvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    scene.add(new THREE.HemisphereLight('#f8dfc0', '#263a45', 2.1));
    const sun = new THREE.DirectionalLight('#ffd5a1', 3.2);
    sun.position.set(-8, 14, 8);
    sun.castShadow = true;
    scene.add(sun);

    const city = new THREE.Group();
    scene.add(city);

    const palette = ['#b65f43', '#d18b61', '#e1b17e', '#8e4d3e', '#c47b58', '#e0a878'];
    const makeBuilding = (x: number, z: number, w: number, h: number, d: number, color: string) => {
      const geometry = new THREE.BoxGeometry(w, h, d);
      const material = new THREE.MeshStandardMaterial({ color, roughness: 0.92 });
      const building = new THREE.Mesh(geometry, material);
      building.position.set(x, h / 2, z);
      building.castShadow = true;
      building.receiveShadow = true;
      city.add(building);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.12, 0.16, d + 0.12),
        new THREE.MeshStandardMaterial({ color: '#573c35', roughness: 1 })
      );
      roof.position.set(x, h + 0.08, z);
      city.add(roof);

      const rows = Math.max(2, Math.floor(h / 0.62));
      const cols = Math.max(1, Math.floor(w / 0.48));
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const window = new THREE.Mesh(
            new THREE.PlaneGeometry(0.13, 0.2),
            new THREE.MeshStandardMaterial({ color: '#f5c88c', emissive: '#6e3d22', emissiveIntensity: 0.22 })
          );
          window.position.set(
            x - w / 2 + 0.28 + col * 0.48,
            0.48 + row * 0.62,
            z - d / 2 - 0.008
          );
          city.add(window);
        }
      }
    };

    for (let i = 0; i < 13; i++) {
      const x = (i - 6) * 1.65;
      const h = 3.4 + ((i * 7) % 5) * 0.72;
      makeBuilding(x, -2.6 - (i % 3) * 0.9, 1.2 + (i % 2) * 0.25, h, 1.15, palette[i % palette.length]);
    }

    // Twin medieval towers inspired by Bologna's skyline.
    const towerMaterial = new THREE.MeshStandardMaterial({ color: '#c47b55', roughness: 0.88 });
    const addTower = (x: number, height: number, lean = 0) => {
      const tower = new THREE.Group();
      tower.position.set(x, 0, 1.1);
      tower.rotation.z = lean;
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.05, height, 1.05), towerMaterial);
      shaft.position.y = height / 2;
      shaft.castShadow = true;
      tower.add(shaft);
      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(0.83, 1.35, 4),
        new THREE.MeshStandardMaterial({ color: '#6e4638', roughness: 1 })
      );
      cap.position.y = height + 0.62;
      cap.rotation.y = Math.PI / 4;
      tower.add(cap);
      const slitMaterial = new THREE.MeshStandardMaterial({ color: '#f4c18b', emissive: '#9a5d37', emissiveIntensity: 0.3 });
      for (let y = 1.2; y < height - 0.6; y += 1.15) {
        const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.42), slitMaterial);
        slit.position.set(0, y, -0.53);
        tower.add(slit);
      }
      city.add(tower);
    };
    addTower(-1.35, 11.2, -0.045);
    addTower(1.15, 7.1, 0.012);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshStandardMaterial({ color: '#34434a', roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.08;
    ground.receiveShadow = true;
    scene.add(ground);

    const resize = () => {
      if (!cityCanvas) return;
      const width = cityCanvas.clientWidth;
      const height = cityCanvas.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.65;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.25;
    };
    window.addEventListener('pointermove', onPointer);
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!reducedMotion) {
        city.rotation.y += (pointerX * 0.08 - city.rotation.y) * 0.025;
        camera.position.y += (7.2 + pointerY - camera.position.y) * 0.025;
      }
      renderer.render(scene, camera);
    };
    animate();

    if (!reducedMotion) {
      gsap.from('.hero-copy > *', { y: 28, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', delay: 0.15 });
      gsap.to('.hero-art', {
        yPercent: 13,
        ease: 'none',
        scrollTrigger: { trigger: heroSection, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 86%' }
        });
      });
    }

      cleanup = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      };
    };

    void initialize();

    return () => {
      cancelled = true;
      cleanup();
    };
  });
</script>

<svelte:head>
  <title>SEMANTiCS 2027 — Bologna, Italy</title>
  <meta name="description" content="The 23rd International Conference on Semantic Systems. Bologna, Italy · 2027." />
</svelte:head>

<main>
  <section class="hero" bind:this={heroSection}>
    <div class="hero-noise"></div>
    <header class="site-header">
      <a class="brand" href="#top" aria-label="SEMANTiCS 2027 home">
        <img class="brand-logo" src={`${base}/semantics-2027-logo.svg`} alt="SEMANTiCS Bologna 2027" />
      </a>
      <nav aria-label="Main navigation">
        <a href="#about">The conference</a>
        <a href="#topics">Topics</a>
        <a href="#venue">Bologna</a>
        <a class="nav-cta" href="#updates">Stay informed <span>↗</span></a>
      </nav>
      <button class="menu-button" aria-label="Open navigation">☰</button>
    </header>

    <div class="hero-art">
      <canvas bind:this={cityCanvas} aria-label="Three-dimensional illustration of Bologna's medieval towers and rooftops"></canvas>
      <div class="art-label label-left"><span class="label-dot"></span> ITALY / EMILIA-ROMAGNA</div>
      <div class="art-label label-right">44°29′ N&nbsp; 11°20′ E</div>
      <div class="art-coordinate">BOLOGNA<br /><span>THE CITY OF KNOWLEDGE</span></div>
      <svg class="orbit-lines" viewBox="0 0 900 600" aria-hidden="true">
        <ellipse cx="450" cy="300" rx="390" ry="155" transform="rotate(-18 450 300)" />
        <ellipse cx="450" cy="300" rx="320" ry="215" transform="rotate(32 450 300)" />
        <path d="M75 440 C240 80 630 60 830 330" />
        <circle cx="760" cy="166" r="4" />
        <circle cx="130" cy="360" r="3" />
      </svg>
    </div>

    <div class="hero-copy" id="top">
      <p class="eyebrow"><span></span> 23rd International Conference on Semantic Systems</p>
      <h1>Where data<br />finds <em>meaning.</em></h1>
      <p class="hero-description">Bringing together the people, ideas and technologies shaping a more meaningful digital world.</p>
      <div class="hero-actions">
        <a class="button button-light" href="#about">Discover the conference <span>↗</span></a>
        <a class="text-link" href="#updates">Get conference updates <span>→</span></a>
      </div>
    </div>

    <div class="hero-footer">
      <span>BOLOGNA, ITALY</span>
      <span class="footer-line"></span>
      <span>SEMANTIC TECHNOLOGIES · KNOWLEDGE · AI</span>
      <span class="scroll-hint">SCROLL TO EXPLORE <b>↓</b></span>
    </div>
  </section>

  <section class="intro section-wrap" id="about">
    <div class="section-kicker reveal"><span>01</span> / THE GATHERING</div>
    <div class="intro-content reveal">
      <p class="overline">A meeting point for ideas</p>
      <h2>Making knowledge<br />work <em>together.</em></h2>
      <div class="intro-bottom">
        <p>SEMANTiCS is where researchers, practitioners and innovators meet to explore how semantic technologies connect data, people and intelligent systems.</p>
        <a class="round-link" href="#topics" aria-label="Explore conference topics">↘</a>
      </div>
    </div>
    <div class="intro-side-note">CONNECTING<br />THE DIGITAL<br />ECOSYSTEM</div>
  </section>

  <section class="topics" id="topics">
    <div class="topics-heading section-wrap reveal">
      <div class="section-kicker"><span>02</span> / WHAT WE EXPLORE</div>
      <h2>Ideas that shape<br /><em>what comes next.</em></h2>
      <p>From foundational research to real-world applications, explore the evolving landscape of semantic systems.</p>
    </div>
    <div class="topic-grid">
      <article class="topic-card topic-dark reveal">
        <span class="topic-index">01 — KNOWLEDGE</span>
        <div class="topic-symbol symbol-network"><i></i><i></i><i></i><i></i><i></i><b></b></div>
        <h3>Knowledge<br />Graphs</h3>
        <p>Structuring, linking and reasoning over knowledge at scale.</p>
        <span class="topic-arrow">↗</span>
      </article>
      <article class="topic-card topic-rust reveal">
        <span class="topic-index">02 — INTELLIGENCE</span>
        <div class="topic-symbol symbol-orbit"><i></i><i></i><i></i><b></b></div>
        <h3>AI &amp; Semantic<br />Technologies</h3>
        <p>Building trustworthy, explainable and knowledge-driven AI.</p>
        <span class="topic-arrow">↗</span>
      </article>
      <article class="topic-card topic-sand reveal">
        <span class="topic-index">03 — CONNECTIONS</span>
        <div class="topic-symbol symbol-layers"><i></i><i></i><i></i></div>
        <h3>Data Spaces &amp;<br />Interoperability</h3>
        <p>Connecting ecosystems through shared meaning and standards.</p>
        <span class="topic-arrow">↗</span>
      </article>
    </div>
  </section>

  <section class="venue" id="venue">
    <div class="venue-image">
      <div class="venue-grid-lines"></div>
      <div class="venue-stamp">A CITY<br />OF MANY<br /><em>STORIES.</em></div>
      <div class="venue-caption">PORTICI · BOLOGNA</div>
    </div>
    <div class="venue-copy reveal">
      <div class="section-kicker"><span>03</span> / THE HOST CITY</div>
      <p class="overline">Meet us in Emilia-Romagna</p>
      <h2>Rooted in history.<br /><em>Open to the future.</em></h2>
      <p class="venue-text">With its historic porticoes, vibrant university culture and spirit of discovery, Bologna is a fitting place to connect perspectives and imagine what comes next.</p>
      <a class="button button-dark" href="https://www.bolognawelcome.com/en" target="_blank" rel="noreferrer">Explore Bologna <span>↗</span></a>
    </div>
  </section>

  <section class="updates section-wrap" id="updates">
    <div class="section-kicker reveal"><span>04</span> / KEEP IN THE LOOP</div>
    <div class="updates-content reveal">
      <p class="overline">The next chapter starts here</p>
      <h2>Be part of the<br /><em>conversation.</em></h2>
      <p>Conference dates, calls and programme announcements will be shared here as preparations progress.</p>
      <a class="button button-light" href="mailto:semantics@semantic-web.com?subject=SEMANTiCS%202027%20updates">Contact the organising team <span>↗</span></a>
    </div>
    <div class="updates-orbit" aria-hidden="true"><span>SEM</span><i></i><b></b></div>
  </section>

  <footer class="site-footer">
    <a class="brand footer-brand" href="#top"><img class="brand-logo" src={`${base}/semantics-2027-logo.svg`} alt="SEMANTiCS Bologna 2027" /></a>
    <span>23rd International Conference on Semantic Systems</span>
    <a href="#top">BACK TO TOP ↑</a>
    <small>© SEMANTiCS 2027 · BOLOGNA, ITALY</small>
  </footer>
</main>
