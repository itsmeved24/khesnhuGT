import "./styles.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

document.querySelector("#app").innerHTML = `
  <div class="preloader">
    <div class="preloader__curtain preloader__curtain--left"></div>
    <div class="preloader__curtain preloader__curtain--right"></div>
    <div class="preloader__center">
      <img class="preloader__logo" src="/khenshu-logo.png" alt="Khenshu logo" />
      <p class="preloader__text">Curated interiors. Sculpted motion.</p>
    </div>
  </div>

  <div class="grain"></div>

  <header class="site-header">
    <a class="brand" href="#top" aria-label="Khenshu home">
      <img src="/khenshu-logo.png" alt="Khenshu" />
      <span>KHENSHU</span>
    </a>

    <nav class="site-nav" aria-label="Main navigation">
      <a href="#top">Home</a>
      <a href="#collection">Buy</a>
      <a href="#collection">Blog</a>
      <a href="#residences">Khenshu Homes</a>
      <a href="#showrooms">Press</a>
      <a href="#atelier">About Us</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <div class="hero__backdrop"></div>
      <div class="hero__content">
        <div class="hero__copy">
          <p class="hero__eyebrow">Signature furniture house</p>
          <h1 class="hero__title">
            <span class="hero__title-line">Spaces with</span>
            <span class="hero__title-line">mythic calm</span>
          </h1>
          <p class="hero__body">
            Khenshu composes lounge pieces, bedrooms, and collector interiors with
            shadow, stone, brass, and a measured sense of drama.
          </p>
          <div class="hero__actions">
            <a class="button button--solid" href="#collection">Explore pieces</a>
            <a class="button button--ghost" href="#atelier">See the atelier</a>
          </div>
        </div>

        <div class="hero__media">
          <div class="hero__media-frame">
            <img
              class="hero__media-image"
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80"
              alt="Luxury green sofa in a calm interior"
            />
          </div>
          <div class="hero__badge">
            <span>Vol. 01</span>
            <strong>Art of stillness</strong>
          </div>
        </div>
      </div>

      <div class="thumb-rail">
        <div class="thumb-track">
          <article class="thumb-card hero__thumb">
            <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80" alt="Sofa detail" />
            <div>
              <p>Velvet study</p>
              <span>Atlas sofa</span>
            </div>
          </article>
          <article class="thumb-card hero__thumb">
            <img src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=700&q=80" alt="Neutral room detail" />
            <div>
              <p>Quiet lines</p>
              <span>Travertine nook</span>
            </div>
          </article>
          <article class="thumb-card hero__thumb">
            <img src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=700&q=80" alt="Moody bedroom interior" />
            <div>
              <p>Night suite</p>
              <span>Bronze bedscape</span>
            </div>
          </article>
          <article class="thumb-card hero__thumb">
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80" alt="Dark kitchen interior" />
            <div>
              <p>Material depth</p>
              <span>Obsidian dining</span>
            </div>
          </article>
          <article class="thumb-card hero__thumb">
            <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80" alt="Sofa detail" />
            <div>
              <p>Velvet study</p>
              <span>Atlas sofa</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="story" id="atelier">
      <div class="story__media" data-reveal>
        <img
          src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80"
          alt="Soft sculptural lounge interior"
        />
      </div>

      <div class="story__panel" data-reveal>
        <p class="section-label">The atelier</p>
        <h2>Art of perfection, without the showroom stiffness.</h2>
        <p>
          Every collection is arranged like a residence instead of a catalog.
          We layer warm limestone, matte oak, sculpted silhouettes, and pools of
          light so each piece lands with presence.
        </p>
        <a class="button button--ghost-dark" href="#residences">Walk the residences</a>
      </div>
    </section>

    <section class="collection" id="collection">
      <div class="section-head" data-reveal>
        <p class="section-label">Popular pieces</p>
        <h2>Objects built for slow admiration.</h2>
      </div>

      <div class="product-grid">
        <article class="product-card product-card--tall" data-depth="0.15" data-reveal>
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
            alt="Stone and leather armchair in a luxury setting"
          />
          <div class="product-card__meta">
            <p>01</p>
            <h3>Papyrus club chair</h3>
            <span>Stonewashed leather, smoked oak</span>
          </div>
        </article>

        <article class="product-card product-card--feature" data-depth="0.22" data-reveal>
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
            alt="Statement green velvet sofa"
          />
          <div class="product-card__meta">
            <p>02</p>
            <h3>Atlas crescent sofa</h3>
            <span>Performance velvet, brushed brass base</span>
          </div>
        </article>

        <article class="product-card" data-depth="0.18" data-reveal>
          <img
            src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80"
            alt="Moody upholstered bedroom"
          />
          <div class="product-card__meta">
            <p>03</p>
            <h3>Raine upholstered bed</h3>
            <span>Channel headboard, walnut shell</span>
          </div>
        </article>
      </div>
    </section>

    <section class="immersive" id="residences">
      <div class="immersive__pin">
        <div class="immersive__image-wrap">
          <img
            class="immersive__image"
            src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80"
            alt="Immersive residential interior with layered lighting"
          />
        </div>

        <div class="immersive__copy">
          <p class="section-label">Residential direction</p>
          <h2>Designed like a reveal sequence, not a flat catalog.</h2>
          <p>
            Scroll through staged residences where each room opens with its own
            temperature, rhythm, and texture. The transition language mirrors how
            the spaces themselves unfold.
          </p>
        </div>
      </div>
    </section>

    <section class="showrooms" id="showrooms">
      <div class="section-head" data-reveal>
        <p class="section-label">Showrooms</p>
        <h2>Visit the collection in rooms built to slow you down.</h2>
      </div>

      <div class="showrooms__grid">
        <article class="showroom-card" data-reveal>
          <h3>Modoko</h3>
          <p>Mon to Sat, 10:00 to 19:30</p>
          <span>Gallery floor, Istanbul</span>
        </article>
        <article class="showroom-card" data-reveal>
          <h3>Masko</h3>
          <p>Private residence staging by appointment</p>
          <span>Concept suite, Istanbul</span>
        </article>
        <article class="showroom-card" data-reveal>
          <h3>Gana</h3>
          <p>Open previews for hospitality projects</p>
          <span>Design district, Dubai</span>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer" id="contact">
    <div class="site-footer__brand" data-reveal>
      <img src="/khenshu-logo.png" alt="Khenshu" />
      <div>
        <p>KHENSHU</p>
        <span>Mythic interiors for residences, hospitality, and collector spaces.</span>
      </div>
    </div>

    <div class="site-footer__links" data-reveal>
      <a href="mailto:studio@khenshu.com">studio@khenshu.com</a>
      <a href="tel:+900000000000">+90 000 000 00 00</a>
      <a href="#top">Back to top</a>
    </div>
  </footer>
`;

const lenis = new Lenis({
  duration: 1.15,
  smoothWheel: true,
  smoothTouch: false,
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

const introTimeline = gsap.timeline({
  defaults: {
    ease: "power3.out",
  },
});

introTimeline
  .from(".preloader__logo", {
    autoAlpha: 0,
    y: 24,
    scale: 0.92,
    duration: 0.9,
  })
  .from(
    ".preloader__text",
    {
      autoAlpha: 0,
      y: 12,
      duration: 0.6,
    },
    "-=0.45",
  )
  .to(
    ".preloader__curtain--left",
    {
      xPercent: -100,
      duration: 1.1,
      ease: "power4.inOut",
    },
    "+=0.15",
  )
  .to(
    ".preloader__curtain--right",
    {
      xPercent: 100,
      duration: 1.1,
      ease: "power4.inOut",
    },
    "<",
  )
  .to(
    ".preloader__center",
    {
      autoAlpha: 0,
      duration: 0.2,
    },
    "<",
  )
  .to(
    ".preloader",
    {
      autoAlpha: 0,
      pointerEvents: "none",
      duration: 0.2,
    },
    "-=0.15",
  )
  .from(
    [".site-header", ".hero__eyebrow", ".hero__title-line", ".hero__body", ".hero__actions", ".hero__media", ".hero__thumb"],
    {
      y: 44,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.08,
    },
    "-=0.45",
  );

gsap.to(".hero__media-image", {
  yPercent: 12,
  scale: 1.08,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.2,
  },
});

gsap.to(".thumb-track", {
  xPercent: -16,
  ease: "none",
  scrollTrigger: {
    trigger: ".thumb-rail",
    start: "top bottom",
    end: "bottom top",
    scrub: 1,
  },
});

gsap.utils.toArray("[data-reveal]").forEach((element) => {
  gsap.from(element, {
    y: 80,
    autoAlpha: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: element,
      start: "top 82%",
    },
  });
});

gsap.utils.toArray("[data-depth]").forEach((card) => {
  const depth = Number(card.dataset.depth || 0.15);

  gsap.to(card, {
    yPercent: depth * -100,
    ease: "none",
    scrollTrigger: {
      trigger: card,
      start: "top bottom",
      end: "bottom top",
      scrub: 1.2,
    },
  });
});

const immersiveTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".immersive",
    start: "top top",
    end: "+=140%",
    scrub: 1.1,
    pin: ".immersive__pin",
    anticipatePin: 1,
  },
});

immersiveTimeline
  .fromTo(
    ".immersive__image",
    {
      scale: 1.22,
      filter: "brightness(0.72)",
    },
    {
      scale: 1,
      filter: "brightness(1)",
    },
    0,
  )
  .fromTo(
    ".immersive__copy",
    {
      yPercent: 18,
      autoAlpha: 0.2,
    },
    {
      yPercent: -12,
      autoAlpha: 1,
    },
    0,
  );

window.addEventListener("beforeunload", () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  lenis.destroy();
});
