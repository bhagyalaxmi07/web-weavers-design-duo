# How to integrate

1) Drop **attractive.css** into your project and link it in `<head>`:

```html
<link rel="stylesheet" href="attractive.css">
```

2) Add **enhancements.js** before `</body>`:

```html
<script src="enhancements.js" defer></script>
```

3) Navbar HTML example:

```html
<header class="navbar">
  <div class="container inner">
    <a class="brand" href="#">
      <span class="logo"></span>
      <span>IEEE Student Branch</span>
    </a>
    <nav aria-label="Primary">
      <a href="#about">About</a>
      <a href="#events">Events</a>
      <a href="#team">Team</a>
      <a href="#contact">Contact</a>
    </nav>
    <button class="btn outline menu-toggle" data-menu-toggle aria-expanded="false">Menu</button>
  </div>
  <div class="mobile-menu" data-mobile-menu hidden>
    <a href="#about">About</a>
    <a href="#events">Events</a>
    <a href="#team">Team</a>
    <a href="#contact">Contact</a>
  </div>
</header>
```

4) Theme toggle button (optional):

```html
<button class="btn outline" data-theme-toggle>Toggle theme</button>
```

5) Common sections:

- Hero:
```html
<section class="section">
  <div class="container hero">
    <div>
      <span class="badge">IEEE @ NITK</span>
      <h1>Innovate • Inspire • Engineer</h1>
      <p>Workshops, hackathons, and research-driven initiatives run by students for students.</p>
      <div class="cta">
        <a class="btn" href="#events">Explore Events</a>
        <a class="btn outline" href="#about">Learn More</a>
      </div>
      <div class="stats" style="margin-top:18px">
        <div class="stat"><div class="num">30+</div><div class="lbl">Annual Events</div></div>
        <div class="stat"><div class="num">1k+</div><div class="lbl">Members</div></div>
        <div class="stat"><div class="num">50+</div><div class="lbl">Mentors</div></div>
      </div>
    </div>
  </div>
</section>
```

- Features grid:
```html
<section id="about" class="section">
  <div class="container">
    <div class="section-head">
      <h2>What we do</h2>
      <p>Hands-on, industry-connected learning.</p>
    </div>
    <div class="grid grid-3">
      <div class="card feature reveal">
        <div class="icon">🔧</div>
        <h3>Workshops</h3>
        <p>Beginner to advanced sessions on ML, IoT, and more.</p>
      </div>
      <div class="card feature reveal">
        <div class="icon">🚀</div>
        <h3>Hackathons</h3>
        <p>Build fast with peers and mentors in 24–48 hours.</p>
      </div>
      <div class="card feature reveal">
        <div class="icon">🧪</div>
        <h3>Research</h3>
        <p>Collaborate on real projects and publish.</p>
      </div>
    </div>
  </div>
</section>
```

- Events timeline:
```html
<section id="events" class="section">
  <div class="container">
    <div class="section-head">
      <h2>Upcoming Events</h2>
      <a class="btn ghost" href="#">View all →</a>
    </div>
    <div class="timeline">
      <article class="event reveal">
        <h3>Oct 15 — Intro to Edge AI</h3>
        <p class="muted">Hands-on with TinyML and embedded deployments.</p>
      </article>
      <article class="event reveal">
        <h3>Nov 09 — Web3 for Engineers</h3>
        <p class="muted">Wallets, contracts, and real-world use cases.</p>
      </article>
    </div>
  </div>
</section>
```

- Team grid:
```html
<section id="team" class="section">
  <div class="container">
    <div class="section-head">
      <h2>Our Team</h2>
      <p>Leaders & mentors powering the chapter.</p>
    </div>
    <div class="team">
      <div class="member reveal">
        <img src="https://picsum.photos/600/400?1" alt="Member">
        <div class="meta">
          <h3>Alex Kumar</h3>
          <div class="role">Chair</div>
        </div>
      </div>
      <div class="member reveal">
        <img src="https://picsum.photos/600/400?2" alt="Member">
        <div class="meta">
          <h3>Sana Rao</h3>
          <div class="role">Vice Chair</div>
        </div>
      </div>
    </div>
  </div>
</section>
```

- Footer:
```html
<footer class="footer">
  <div class="container">
    <div class="cols">
      <div>
        <div class="brand"><span class="logo"></span><span>IEEE Student Branch</span></div>
        <p class="muted">NITK Surathkal • Karnataka</p>
      </div>
      <div>
        <strong>Explore</strong><br>
        <a href="#events">Events</a><br>
        <a href="#team">Team</a>
      </div>
      <div>
        <strong>Connect</strong><br>
        <a href="#">Instagram</a><br>
        <a href="#">LinkedIn</a>
      </div>
      <div>
        <strong>Contact</strong><br>
        <a href="mailto:info@example.com">info@example.com</a><br>
        <small>© 2025 IEEE SB</small>
      </div>
    </div>
  </div>
</footer>
```
