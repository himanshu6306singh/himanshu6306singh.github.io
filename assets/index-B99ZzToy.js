(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))e(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&e(r)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function e(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();const l=document.querySelector("#app");l.innerHTML=`
  <header class="nav">
    <div class="nav__inner">
      <a class="nav__brand" href="#top">Himanshu Singh</a>
      <button class="nav__menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="menu">
        <span class="is-open">Menu</span>
        <span class="is-close">Close</span>
      </button>
    </div>
  </header>

  <div class="menu" id="menu" hidden>
    <nav class="menu__links" aria-label="Primary">
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#experience">Experience</a>
      <a href="#contact">Contact</a>
      <a href="./Himanshu_Resume.pdf" download>Résumé</a>
    </nav>
    <div class="menu__foot">
      <a href="https://github.com/himanshu6306singh" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/himanshu-singh-699575251/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="mailto:himanshu6306singh@gmail.com">Email</a>
      <a href="tel:+916306661616">+91 63066 61616</a>
    </div>
  </div>

  <main id="top">
    <section class="hero shell">
      <div class="hero__copy">
        <p class="hero__eyebrow reveal">Backend Software Engineer</p>
        <h1 class="hero__title reveal reveal-delay-1">
          Engineer working at the intersection of
          <em>APIs</em>, payments, and distributed systems.
        </h1>
        <a class="hero__cta reveal reveal-delay-2" href="#about">
          More about me <span aria-hidden="true">→</span>
        </a>
      </div>
      <div class="hero__meta reveal reveal-delay-3">
        <div class="hero__meta-item">
          <span>Stack</span>
          <strong>Node.js · TypeScript · AWS</strong>
        </div>
        <div class="hero__meta-item">
          <span>Open for</span>
          <strong>Backend / SDE roles</strong>
        </div>
        <div class="hero__meta-item">
          <span>Noida</span>
          <strong id="local-time">--:--</strong>
        </div>
      </div>
    </section>

    <section class="work" id="work">
      <div class="shell">
        <div class="work__intro reveal">
          <p>Selected work</p>
          <h2 class="work__title">Projects I’ve shipped</h2>
          <p class="work__lede">
            Production backends across payments, travel, live traffic, and open source —
            focused on correctness under concurrency and keeping APIs fast.
          </p>
        </div>

        <div class="case-list">
          <article class="case reveal">
            <header class="case__head">
              <div>
                <p class="case__index">01</p>
                <h3 class="case__name">YKA Connect</h3>
                <p class="case__meta">Vehicle inspection · Payments · Node.js / PostgreSQL · 2025–Present</p>
              </div>
              <a class="case__link" href="https://play.google.com/store/apps/details?id=com.yka" target="_blank" rel="noopener noreferrer">Live ↗</a>
            </header>
            <div class="case__body">
              <div class="case__row">
                <h4>Role</h4>
                <p>Software Engineer — owned payment capture, webhooks, async receipts, device ingestion, and platform hardening.</p>
              </div>
              <div class="case__row">
                <h4>Problem</h4>
                <p>Concurrent webhook / poll / admin / recon callers could mark the same batch paid twice. Receipt PDFs and SMS/email blocked the payment API. Device inspection files needed manual upload.</p>
              </div>
              <div class="case__row">
                <h4>What I did</h4>
                <ul class="case__bullets">
                  <li>Idempotent payment state machine with atomic conditional PostgreSQL updates — one side-effect path for receipts and notifications.</li>
                  <li>Fail-closed HMAC-SHA256 webhook verification on raw request bodies.</li>
                  <li>Moved PDF, Excel export, and email/SMS/WhatsApp (SES) onto RabbitMQ with confirms, retries, and DLQ.</li>
                  <li>AWS Lambda + S3 pipeline for device-generated inspection files — no manual uploads.</li>
                  <li>Redis session/RBAC cache (~40% fewer repeated DB lookups); rate limiting, health checks, graceful shutdown, zero-downtime migrations.</li>
                </ul>
              </div>
            </div>
          </article>

          <article class="case reveal">
            <header class="case__head">
              <div>
                <p class="case__index">02</p>
                <h3 class="case__name">TOKI</h3>
                <p class="case__meta">FinTech wallet &amp; payments · Node.js / gRPC / Kafka / MongoDB · 2025</p>
              </div>
              <a class="case__link" href="#experience">Experience ↓</a>
            </header>
            <div class="case__body">
              <div class="case__row">
                <h4>Role</h4>
                <p>Software Trainee — wallet, payment, and notification microservices.</p>
              </div>
              <div class="case__row">
                <h4>Problem</h4>
                <p>Hot payment queries timed out; notifications on the sync path slowed capture; gRPC deadline failures were hard to debug in production.</p>
              </div>
              <div class="case__row">
                <h4>What I did</h4>
                <ul class="case__bullets">
                  <li>Built wallet / payment / notification services with Node.js, Express, MongoDB, gRPC, and Kafka.</li>
                  <li>Integrated third-party payment and verification APIs (Axios).</li>
                  <li>Optimized hot MongoDB payment queries; batched notifications via gRPC streaming and AWS SNS.</li>
                  <li>Debugged gRPC deadline and timeout failures with Grafana and structured logging.</li>
                </ul>
              </div>
            </div>
          </article>

          <article class="case reveal">
            <header class="case__head">
              <div>
                <p class="case__index">03</p>
                <h3 class="case__name">Roso Travel</h3>
                <p class="case__meta">Travel inventory · Booking / CRM sync · 2025–Present</p>
              </div>
              <a class="case__link" href="https://www.rosotravel.com/" target="_blank" rel="noopener noreferrer">Live ↗</a>
            </header>
            <div class="case__body">
              <div class="case__row">
                <h4>Role</h4>
                <p>Backend — inventory ingestion and CRM / booking reconciliation.</p>
              </div>
              <div class="case__row">
                <h4>Problem</h4>
                <p>Full re-imports and redundant API calls wasted time; booking and CRM status could overwrite terminal states.</p>
              </div>
              <div class="case__row">
                <h4>What I did</h4>
                <ul class="case__bullets">
                  <li>Incremental travel-inventory ingestion: bulk retrieval, hash-based change detection, versioned storage.</li>
                  <li>CRM and booking reconciliation with composite identities, MongoDB aggregation, and terminal-state filtering.</li>
                  <li>Avoided reprocessing unchanged records and redundant third-party calls.</li>
                </ul>
              </div>
            </div>
          </article>

          <article class="case reveal">
            <header class="case__head">
              <div>
                <p class="case__index">04</p>
                <h3 class="case__name">Wickets AI</h3>
                <p class="case__meta">Fantasy cricket · Live-match traffic · gRPC / PostgreSQL / Redis · 2025–Present</p>
              </div>
              <a class="case__link" href="https://wickets.ai/" target="_blank" rel="noopener noreferrer">Live ↗</a>
            </header>
            <div class="case__body">
              <div class="case__row">
                <h4>Role</h4>
                <p>Backend — contest and gameplay microservices under peak match load.</p>
              </div>
              <div class="case__row">
                <h4>Problem</h4>
                <p>Live-match concurrency spiked reads/writes; APIs needed to stay under a tight p95 without sacrificing correctness.</p>
              </div>
              <div class="case__row">
                <h4>What I did</h4>
                <ul class="case__bullets">
                  <li>Built contest and gameplay services with gRPC, PostgreSQL, and Redis.</li>
                  <li>Tuned indexes and cache keys for hot contest/player paths.</li>
                  <li>Held p95 latency under ~250 ms at peak live-match concurrency.</li>
                </ul>
              </div>
            </div>
          </article>

          <article class="case reveal">
            <header class="case__head">
              <div>
                <p class="case__index">05</p>
                <h3 class="case__name">Ekamdor</h3>
                <p class="case__meta">Decentralized social · AT Protocol · NestJS / gRPC / Redis / SQS · K8s</p>
              </div>
              <div class="case__links">
                <a class="case__link" href="https://pds.ekamdor.social" target="_blank" rel="noopener noreferrer">Live ↗</a>
                <a class="case__link" href="https://github.com/EkamDor/backendService" target="_blank" rel="noopener noreferrer">Code ↗</a>
              </div>
            </header>
            <div class="case__body">
              <div class="case__row">
                <h4>Role</h4>
                <p>Contributor — NestJS microservices for PDS, auth, posts, and feed; ranking, fan-out, trust, and admin security.</p>
              </div>
              <div class="case__row">
                <h4>Problem</h4>
                <p>Chronological feeds don’t scale or feel relevant. Media/sync work can’t block publish. Bots and spam need progressive controls without killing real users.</p>
              </div>
              <div class="case__row">
                <h4>What I did</h4>
                <ul class="case__bullets">
                  <li>NestJS services (PDS, auth, posts, feed) with gRPC/Protobuf, Redis caching, PostgreSQL indexing, Kubernetes deploy.</li>
                  <li>Self-hosted PDS with PLC/DID identity; AWS SQS workers for media, feed distribution, and sync (duplicate-post prevention).</li>
                  <li>Category feeds via Redis sorted-set fan-out + multi-signal ranking (freshness, engagement, embedding affinity); Bloom filters for seen posts and username checks.</li>
                  <li>Social graph, follow relationships, and account suggestions.</li>
                  <li>Trust scoring with progressive policy + Redis velocity limits; admin APIs secured with TOTP MFA.</li>
                </ul>
              </div>
            </div>
          </article>

          <article class="case reveal">
            <header class="case__head">
              <div>
                <p class="case__index">06</p>
                <h3 class="case__name">guardian-risk</h3>
                <p class="case__meta">Open-source risk decision engine · TypeScript · npm</p>
              </div>
              <div class="case__links">
                <a class="case__link" href="https://www.npmjs.com/package/guardian-risk" target="_blank" rel="noopener noreferrer">npm ↗</a>
                <a class="case__link" href="https://github.com/himanshu6306singh/guardian-risk" target="_blank" rel="noopener noreferrer">Code ↗</a>
              </div>
            </header>
            <div class="case__body">
              <div class="case__row">
                <h4>Role</h4>
                <p>Author and maintainer — published the core engine and companion packages.</p>
              </div>
              <div class="case__row">
                <h4>Problem</h4>
                <p>Apps need a small, configurable way to score risk signals and decide ALLOW / CHALLENGE / BLOCK without pulling a heavy framework.</p>
              </div>
              <div class="case__row">
                <h4>What I did</h4>
                <ul class="case__bullets">
                  <li>Zero-dependency TypeScript engine: configurable signals, rules, and scoring.</li>
                  <li>Five companion packages (browser, Express, logger, Redis, VPN).</li>
                  <li>Reached 1,000+ downloads in the first month on npm.</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="about" id="about">
      <div class="shell about__grid">
        <div class="about__portrait reveal">
          <img
            src="./images/himanshu-portrait.jpg"
            alt="Portrait of Himanshu Singh"
            loading="lazy"
          />
        </div>
        <div class="about__copy reveal reveal-delay-1">
          <p class="about__kicker">About</p>
          <h2 class="about__title">Hey, I'm Himanshu</h2>
          <p>
            Backend Software Engineer with <strong>1.5+ years</strong> building production
            payment, FinTech, and high-traffic consumer backends on
            <strong>Node.js / TypeScript</strong> and <strong>AWS</strong>.
          </p>
          <p>
            At <strong>Appinventiv Technologies</strong> I design idempotent payment flows,
            event-driven pipelines (RabbitMQ, Kafka, SQS), and Redis-cached APIs that held
            <strong>p95 under ~250 ms</strong> at peak live-match traffic.
          </p>
          <p>
            Outside work I’m the creator of <strong>guardian-risk</strong> on npm
            (1,000+ downloads) and a contributor to <strong>Ekamdor</strong> on the AT Protocol.
            B.Tech IT, KIET ·
            <a href="https://ieeexplore.ieee.org/document/10581056" target="_blank" rel="noopener noreferrer">IEEE paper ↗</a>
            · 400+ DSA solved.
          </p>
          <ul class="about__badges">
            <li>Appinventiv · Noida</li>
            <li>B.Tech IT · KIET · CGPA 7.8</li>
            <li>
              <a href="https://ieeexplore.ieee.org/document/10581056" target="_blank" rel="noopener noreferrer">
                IEEE Xplore — Emotion Recognition ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="experience shell" id="experience">
      <div class="experience__head reveal">
        <h2>Experience</h2>
      </div>
      <div class="exp-list">
        <article class="exp-item reveal">
          <p class="exp-item__when">Sept 2025 – Present</p>
          <div>
            <h3 class="exp-item__role">Software Engineer — Node.js Backend</h3>
            <p class="exp-item__company">Appinventiv Technologies · Noida</p>
            <ul class="exp-item__points">
              <li>
                Designed an idempotent payment state machine with atomic conditional
                PostgreSQL updates to prevent duplicate receipts and notifications across
                concurrent webhooks, polling, and reconciliation; added fail-closed
                HMAC-SHA256 webhook verification.
              </li>
              <li>
                Moved receipt/PDF generation, Excel exports, and email/SMS/WhatsApp (AWS SES)
                off payment APIs into RabbitMQ consumers with publisher confirms, bounded
                retries, and dead-letter queues.
              </li>
              <li>
                Implemented Redis-backed session and RBAC caching so permission changes apply
                without re-login, cutting repeated DB lookups by ~40%.
              </li>
              <li>
                Built an AWS Lambda + S3 pipeline to ingest device-generated inspection files,
                automating result sync and removing manual uploads.
              </li>
              <li>
                Engineered incremental travel-inventory ingestion (bulk retrieval, hash-based
                change detection, versioned storage) and optimized CRM/booking reconciliation
                (composite identities, MongoDB aggregation, terminal-state filtering).
              </li>
              <li>
                Developed live-match contest and gameplay microservices (gRPC, PostgreSQL,
                Redis); tuned indexes and cache keys to keep p95 latency under ~250 ms at peak.
              </li>
              <li>
                Hardened services with rate limiting, pagination, API versioning, health checks,
                graceful shutdown, retry with backoff, and zero-downtime schema migrations;
                owned modules end to end and reviewed PRs.
              </li>
            </ul>
          </div>
        </article>
        <article class="exp-item reveal reveal-delay-1">
          <p class="exp-item__when">Mar 2025 – Sept 2025</p>
          <div>
            <h3 class="exp-item__role">Software Trainee — Node.js Backend</h3>
            <p class="exp-item__company">Appinventiv Technologies · Noida</p>
            <ul class="exp-item__points">
              <li>
                Contributed to TOKI FinTech microservices (wallet, payment, notification)
                using Node.js, Express, MongoDB, gRPC, and Kafka; integrated third-party
                payment and verification APIs via Axios.
              </li>
              <li>
                Optimized hot MongoDB payment queries, batched notifications with gRPC
                streaming and AWS SNS, and debugged gRPC deadline/timeout failures with Grafana.
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section class="stack shell" id="stack">
      <h2 class="stack__title reveal">In short, what I do</h2>
      <div class="stack__grid reveal">
        <div class="stack__block">
          <h3>Backend</h3>
          <ul>
            <li>APIs &amp; microservices</li>
            <li>Idempotent payments</li>
            <li>Event-driven systems</li>
            <li>gRPC · REST · queues</li>
          </ul>
        </div>
        <div class="stack__block">
          <h3>Data &amp; infra</h3>
          <ul>
            <li>PostgreSQL · MongoDB · Redis</li>
            <li>Kafka · RabbitMQ · SQS</li>
            <li>AWS · Docker · CI/CD</li>
            <li>Grafana · Datadog</li>
          </ul>
        </div>
        <div class="stack__block">
          <h3>Open source</h3>
          <ul>
            <li>guardian-risk engine</li>
            <li>TypeScript packages</li>
            <li>Risk signals &amp; scoring</li>
            <li>Express / Redis adapters</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="shell">
        <div class="contact__panel reveal">
          <p class="contact__kicker">Contact</p>
          <h2 class="contact__title">Taking on new roles</h2>
          <p class="contact__lede">
            Freelance collaborations or a full-time backend / SDE seat. Tell me what you’re
            building — I’ll tell you how I’d ship it.
          </p>
          <div class="contact__channels">
            <a class="contact__email" href="mailto:himanshu6306singh@gmail.com">
              himanshu6306singh@gmail.com
            </a>
            <a class="contact__phone" href="tel:+916306661616">
              +91 63066 61616
            </a>
          </div>
          <div class="contact__links">
            <a href="https://github.com/himanshu6306singh" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/himanshu-singh-699575251/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.npmjs.com/~himanshuusinghh" target="_blank" rel="noopener noreferrer">npm</a>
            <a href="https://gitlab.appinvent.in/himanshu.singh2" target="_blank" rel="noopener noreferrer">GitLab</a>
            <a href="./Himanshu_Resume.pdf" download>Résumé</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="shell footer">
    <p>© ${new Date().getFullYear()} Himanshu Singh</p>
    <a href="#top">Back to top ↑</a>
  </footer>
`;function c(){const a=document.getElementById("menu-btn"),t=document.getElementById("menu");if(!a||!t)return;const s=e=>{document.body.classList.toggle("is-menu-open",e),a.setAttribute("aria-expanded",String(e)),t.hidden=!e,t.classList.toggle("is-open",e)};a.addEventListener("click",()=>{s(!document.body.classList.contains("is-menu-open"))}),t.querySelectorAll("a").forEach(e=>{e.addEventListener("click",()=>s(!1))}),window.addEventListener("keydown",e=>{e.key==="Escape"&&s(!1)})}function d(){const a=document.getElementById("local-time");if(!a)return;const t=()=>{a.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date)};t(),window.setInterval(t,3e4)}function p(){const a=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)){a.forEach(s=>s.classList.add("is-in"));return}a.forEach(s=>{const e=s.getBoundingClientRect();e.top<window.innerHeight*.92&&e.bottom>0&&s.classList.add("is-in")});const t=new IntersectionObserver(s=>{s.forEach(e=>{e.isIntersecting&&(e.target.classList.add("is-in"),t.unobserve(e.target))})},{threshold:.1,rootMargin:"0px 0px -6% 0px"});a.forEach(s=>{s.classList.contains("is-in")||t.observe(s)})}function h(){const a=document.getElementById("cursor");if(!a||window.matchMedia("(hover: none)").matches)return;let t=0,s=0,e=0,i=0,n=0;const r=()=>{e+=(t-e)*.22,i+=(s-i)*.22,a.style.transform=`translate3d(${e-a.offsetWidth/2}px, ${i-a.offsetHeight/2}px, 0)`,n=requestAnimationFrame(r)};window.addEventListener("pointermove",o=>{t=o.clientX,s=o.clientY,a.classList.add("is-on"),n||(n=requestAnimationFrame(r))},{passive:!0}),document.querySelectorAll('[data-cursor="view"]').forEach(o=>{o.addEventListener("pointerenter",()=>a.classList.add("is-view")),o.addEventListener("pointerleave",()=>a.classList.remove("is-view"))})}c();d();p();h();
