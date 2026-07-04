const films = [
  {
    title: "DRIP",
    category: "Short Film",
    year: "2026",
    minutes: "08",
    director: "AKIDA",
    route: "drip",
    cover: "public/assets/portfolio/drip.png",
    videos: [{ title: "DRIP", src: "public/assets/portfolio/videos-web/drip.mp4" }],
    focus: ["48%", "42%"],
    award: ["2026", "SHORT\nFILM"],
    reviews: [
      ["Narrative image study", "Portfolio note"],
      ["Atmospheric pacing", "Composition"],
      ["Selected work", "Archive"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Director / Editor",
      project: "DRIP",
      source: "Selected portfolio work",
      notes: "Short film study shaped by directing, digital cinematography, editing and visual design training."
    }
  },
  {
    title: "PHOTOGRAPHY",
    category: "Photography",
    year: "2026",
    minutes: "12",
    director: "AKIDA",
    route: "photography",
    cover: "public/assets/portfolio/photography.JPG",
    videos: [],
    photos: [
      { title: "PHOTO 01", src: "public/assets/portfolio/photography/08e95980f22644cd47509b939a3993.JPG" },
      { title: "PHOTO 02", src: "public/assets/portfolio/photography/1757171517947.JPG" },
      { title: "PHOTO 03", src: "public/assets/portfolio/photography/65b8d6108624e696bc889193510bb1.JPG" },
      { title: "PHOTO 04", src: "public/assets/portfolio/photography/DSC00737.JPG" },
      { title: "PHOTO 05", src: "public/assets/portfolio/photography/DSC00769.JPG" },
      { title: "PHOTO 06", src: "public/assets/portfolio/photography/DSC01037.JPG" },
      { title: "PHOTO 07", src: "public/assets/portfolio/photography/IMG_0949.JPG" },
      { title: "PHOTO 08", src: "public/assets/portfolio/photography/IMG_1291.JPG" },
      { title: "PHOTO 09", src: "public/assets/portfolio/photography/IMG_1407.jpg" },
      { title: "PHOTO 10", src: "public/assets/portfolio/photography/IMG_4423.jpg" },
      { title: "PHOTO 11", src: "public/assets/portfolio/photography/IMG_8213.JPG" },
      { title: "PHOTO 12", src: "public/assets/portfolio/photography/IMG_9770.JPG" }
    ],
    focus: ["58%", "38%"],
    award: ["2026", "PHOTO\nSERIES"],
    reviews: [
      ["Still image archive", "Portfolio note"],
      ["Light and framing", "Composition"],
      ["Selected work", "Archive"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Photography / Visual Design",
      project: "Photography Collection",
      source: "Selected portfolio work",
      notes: "A selected photography collection from the portfolio material folder, presented as a scrollable image archive."
    }
  },
  {
    title: "BREAK UP",
    category: "AIGC Film",
    year: "2026",
    minutes: "06",
    director: "AKIDA",
    route: "break-up",
    cover: "public/assets/portfolio/break-up.png",
    videos: [{ title: "BREAK UP", src: "public/assets/portfolio/videos-web/break-up.mp4" }],
    focus: ["42%", "52%"],
    award: ["2026", "AIGC\nFILM"],
    reviews: [
      ["Concept and edit", "Portfolio note"],
      ["AI image workflow", "Composition"],
      ["Selected work", "Archive"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "AIGC Film Workflow",
      project: "BREAK UP",
      source: "AI + Media practice",
      notes: "AIGC video experiment using script planning, image generation and post-production workflow."
    }
  },
  {
    title: "NATIONAL TREASURE DEBUT SHOW",
    category: "Motion Design",
    year: "2026",
    minutes: "10",
    director: "AKIDA",
    route: "national-treasure-debut-show",
    cover: "public/assets/portfolio/national-treasure-debut-show.png",
    videos: [
      {
        title: "陶俑",
        src: "public/assets/portfolio/videos-web/national-treasure-taoyong.mp4",
        poster: "public/assets/portfolio/video-posters/national-treasure-taoyong.png"
      },
      {
        title: "绿松石龙形器",
        src: "public/assets/portfolio/videos-web/national-treasure-dragon.mp4",
        poster: "public/assets/portfolio/video-posters/national-treasure-dragon-cover-20260701.png"
      }
    ],
    focus: ["64%", "48%"],
    award: ["2026", "CULTURAL\nMOTION"],
    reviews: [
      ["China Archaeology Channel", "Broadcast"],
      ["Historical scene design", "AIGC"],
      ["Creative planning and script", "Role"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Creative Planning / Script / AIGC Video",
      project: "中国考古频道课程作品",
      source: "上海广播电视台 / 中国考古频道",
      notes: "课程作业登上《中国考古频道》节目；负责创意策划、脚本撰写及 AIGC 视频制作，使用 Midjourney、可灵、即梦完成历史场景视觉设计。"
    }
  },
  {
    title: "JUMP UP",
    category: "Campus Series",
    year: "2026",
    minutes: "09",
    director: "AKIDA",
    route: "jump-up",
    cover: "public/assets/portfolio/jump-up.JPG",
    videos: [
      {
        title: "一跃而上",
        src: "public/assets/portfolio/videos-web/jump-up-main.mp4",
        poster: "public/assets/portfolio/video-posters/jump-up-main.png"
      },
      {
        title: "八零年代交大来信 第一集",
        src: "public/assets/portfolio/videos-web/jump-up-01.mp4",
        poster: "public/assets/portfolio/video-posters/jump-up-01.png"
      },
      {
        title: "八零年代交大来信 第二集",
        src: "public/assets/portfolio/videos-web/jump-up-02.mp4",
        poster: "public/assets/portfolio/video-posters/jump-up-02.png"
      },
      {
        title: "八零年代交大来信 第三集",
        src: "public/assets/portfolio/videos-web/jump-up-03.mp4",
        poster: "public/assets/portfolio/video-posters/jump-up-03.png"
      },
      {
        title: "八零年代交大来信 第四集",
        src: "public/assets/portfolio/videos-web/jump-up-04.mp4",
        poster: "public/assets/portfolio/video-posters/jump-up-04.png"
      },
      {
        title: "无名汇款",
        src: "public/assets/portfolio/videos-web/jump-up-remittance.mp4",
        poster: "public/assets/portfolio/video-posters/jump-up-remittance.png"
      }
    ],
    focus: ["50%", "55%"],
    award: ["2026", "SERIES\nFILM"],
    reviews: [
      ["Yuanquan Studio", "Studio"],
      ["DJI Robomaster platform", "Release"],
      ["Campus short series", "Role"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Director / Studio Founder",
      project: "《一跃而上》",
      source: "SJTU Nanyang News Agency Yuanquan Studio",
      notes: "在上海交大南洋通讯社源泉工作室担任导演并参与工作室创立；《一跃而上》于 DJI Robomaster 直播平台播出。"
    }
  },
  {
    title: "KIOSK",
    category: "Narrative Short",
    year: "2026",
    minutes: "11",
    director: "AKIDA",
    route: "kiosk",
    cover: "public/assets/portfolio/kiosk.png",
    videos: [{ title: "KIOSK", src: "public/assets/portfolio/videos-web/kiosk.mp4" }],
    focus: ["39%", "44%"],
    award: ["2026", "SHORT\nFILM"],
    reviews: [
      ["Narrative short", "Portfolio note"],
      ["Contained scene", "Composition"],
      ["Selected work", "Archive"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Director / Editor",
      project: "KIOSK",
      source: "Selected portfolio work",
      notes: "Narrative short film practice focused on directing, shooting, editing and contained-scene rhythm."
    }
  },
  {
    title: "GREEN LIGHT",
    category: "Documentary",
    year: "2026",
    minutes: "07",
    director: "AKIDA",
    route: "green-light",
    cover: "public/assets/portfolio/green-light.png",
    videos: [{ title: "GREEN LIGHT", src: "public/assets/portfolio/videos-web/green-light.mp4" }],
    focus: ["68%", "34%"],
    award: ["2026", "DOCUMENTARY"],
    reviews: [
      ["Documentary assignment", "Course work"],
      ["Shanghai Zoo", "Subject"],
      ["Observation project", "Practice"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Director / Editor",
      project: "纪录片《上海动物园》",
      source: "Documentary course assignment",
      notes: "课程纪录片作业，围绕上海动物园进行观察式影像创作，完成选题、拍摄、剪辑与纪录片节奏组织。"
    }
  },
  {
    title: "CHOOSE YOUR VIRSON",
    category: "Commercial",
    year: "2026",
    minutes: "13",
    director: "AKIDA",
    route: "choose-your-virson",
    cover: "public/assets/portfolio/choose-your-virson.png",
    videos: [{ title: "CHOOSE YOUR VIRSON", src: "public/assets/portfolio/videos-web/choose-your-virson.mp4" }],
    focus: ["54%", "60%"],
    award: ["2026", "COMMERCIAL"],
    reviews: [
      ["Brand video study", "Portfolio note"],
      ["Fashion object", "Composition"],
      ["Selected work", "Archive"]
    ],
    credits: {
      creator: "艾克旦木·奴拉合买提",
      role: "Creative Planning / Video Production",
      project: "Choose Your Virson",
      source: "Selected portfolio commercial",
      notes: "Brand video study combining content planning, shooting direction, editing and visual design."
    }
  }
];

const pages = {
  work: {
    count: "W01",
    kind: "WORK",
    eyebrow: "Selected index",
    title: "Work",
    type: "work"
  },
  about: {
    count: "A01",
    kind: "ABOUT",
    eyebrow: "Personal profile",
    title: "About",
    type: "about"
  },
  contact: {
    count: "C01",
    kind: "CONTACT",
    eyebrow: "Contact us",
    title: "Contact",
    type: "contact"
  },
  "art-design": {
    count: "D01",
    kind: "DESIGN",
    eyebrow: "Visual archive",
    title: "Art Design",
    type: "art"
  }
};

const qs = (selector) => document.querySelector(selector);
const swatches = ["#620000", "#790000", "#8b0500", "#a80a00", "#730707", "#941100", "#520000", "#b11408"];
const state = { index: 3, reelIndex: 4, menuOpen: false, mainOpen: false, pageOpen: false, loopResetting: false, activeArtDeck: 0 };
let loopResetTimer = null;

const els = {
  intro: qs("[data-intro]"),
  app: qs("[data-app]"),
  enterButtons: document.querySelectorAll("[data-enter]"),
  heroMedia: qs("[data-hero-media]"),
  workReel: qs("[data-work-reel]"),
  category: qs("[data-category]"),
  title: qs("[data-title]"),
  director: qs("[data-director]"),
  year: qs("[data-year]"),
  categoryLine: qs("[data-category-line]"),
  reviews: qs("[data-reviews]"),
  link: qs("[data-link]"),
  ticketThumb: qs("[data-ticket-thumb]"),
  ticketTitle: qs("[data-ticket-title]"),
  ticketCategory: qs("[data-ticket-category]"),
  ticketYear: qs("[data-ticket-year]"),
  ticketMin: qs("[data-ticket-min]"),
  awardYear: qs("[data-award-year]"),
  awardLines: qs("[data-award-lines]"),
  filmList: qs("[data-film-list]"),
  filmCount: qs("[data-film-count]"),
  filmMenu: qs("[data-film-menu]"),
  mainMenu: qs("[data-main-menu]"),
  menuToggle: qs("[data-menu-toggle]"),
  mainToggle: qs("[data-main-toggle]"),
  rail: qs("[data-rail]"),
  page: qs("[data-page]"),
  pageTicket: qs(".page-view__ticket"),
  pageClose: qs("[data-page-close]"),
  pageCount: qs("[data-page-count]"),
  pageKind: qs("[data-page-kind]"),
  pageEyebrow: qs("[data-page-eyebrow]"),
  pageTitle: qs("[data-page-title]"),
  pageGrid: qs("[data-page-grid]")
};

function createWorkPanel(film, index, clone = false) {
  const panel = document.createElement("article");
  panel.className = "work-panel";
  panel.dataset.route = film.route;
  panel.dataset.filmIndex = String(index);
  if (clone) panel.dataset.clone = "true";
  panel.innerHTML = `
    <div class="work-panel__video" aria-hidden="true">
      <img class="work-panel__cover" src="${film.cover}" alt="" loading="eager">
      <div class="work-panel__index">${String(index + 1).padStart(2, "0")}</div>
    </div>
    <aside class="card-award" aria-label="Project highlight">
      <strong>${film.award[0]}</strong>
      <span>${film.award[1]}</span>
      <small>AKIDA</small>
    </aside>
    <div class="card-meta">
      <p>${film.category}</p>
      <h2>${film.title}</h2>
      <dl>
        <div><dt>Director</dt><dd>${film.director}</dd></div>
        <div><dt>Year</dt><dd>${film.year}</dd></div>
        <div><dt>Category</dt><dd>${film.category}</dd></div>
      </dl>
    </div>
    <aside class="card-reviews" aria-label="Critical response">
      ${film.reviews.map(([quote, source]) => `
        <article>
          <div aria-hidden="true">★★★★★</div>
          <p>${source}</p>
          <strong>"${quote}"</strong>
        </article>
      `).join("")}
    </aside>
    <button class="card-explore" type="button" data-card-route="${film.route}">
      <span>Explore</span>
      <span aria-hidden="true">-&gt;</span>
    </button>
  `;
  return panel;
}

function renderLists() {
  els.filmList.innerHTML = "";
  els.rail.innerHTML = "";
  els.workReel.innerHTML = "";
  els.filmCount.textContent = `${films.length}/${films.length}`;
  els.workReel.append(createWorkPanel(films.at(-1), films.length - 1, true));

  films.forEach((film, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<span>${film.title}</span><small>${film.year}</small>`;
    button.addEventListener("click", () => {
      setFilm(index);
      toggleFilmMenu(false);
    });
    els.filmList.append(button);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.setAttribute("aria-label", film.title);
    thumb.innerHTML = `<img src="${film.cover}" alt=""><span>${String(index + 1).padStart(2, "0")}</span>`;
    thumb.addEventListener("click", () => setFilm(index));
    els.rail.append(thumb);

    els.workReel.append(createWorkPanel(film, index));
  });
  els.workReel.append(createWorkPanel(films[0], 0, true));

  els.workReel.querySelectorAll("[data-card-route]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openPage(button.dataset.cardRoute);
    });
  });
}

function updateReelPosition() {
  const panel = els.workReel.querySelector(".work-panel");
  if (!panel) return;
  const gap = parseFloat(getComputedStyle(els.workReel).rowGap) || 0;
  const panelHeight = panel.offsetHeight;
  const step = panelHeight + gap;
  const viewportOffset = (els.heroMedia.getBoundingClientRect().height - panelHeight) / 2;
  els.workReel.style.transform = `translate3d(0, ${viewportOffset - state.reelIndex * step}px, 0)`;
}

function jumpReelToRealCard() {
  window.clearTimeout(loopResetTimer);
  state.reelIndex = state.index + 1;
  els.workReel.classList.add("is-jump-reset");
  updateReelPosition();
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      els.workReel.classList.remove("is-jump-reset");
      state.loopResetting = false;
    });
  });
}

function setFilm(index) {
  if (state.loopResetting) return;
  const previousIndex = state.index;
  const requestedIndex = index;
  state.index = (index + films.length) % films.length;
  if (previousIndex === films.length - 1 && requestedIndex === films.length) {
    state.reelIndex = films.length + 1;
  } else if (previousIndex === 0 && requestedIndex === -1) {
    state.reelIndex = 0;
  } else {
    state.reelIndex = state.index + 1;
  }
  const film = films[state.index];

  els.heroMedia.style.setProperty("--focus-x", film.focus[0]);
  els.heroMedia.style.setProperty("--focus-y", film.focus[1]);
  updateReelPosition();

  els.category.textContent = film.category;
  els.title.textContent = film.title;
  els.director.textContent = film.director;
  els.year.textContent = film.year;
  els.categoryLine.textContent = film.category;
  els.link.dataset.route = film.route;
  els.awardYear.textContent = film.award[0];
  els.awardLines.textContent = film.award[1];

  els.ticketTitle.textContent = film.title;
  els.ticketCategory.textContent = film.category;
  els.ticketYear.textContent = film.year;
  els.ticketMin.textContent = `MIN.${film.minutes}`;
  els.ticketThumb.style.backgroundImage = `url("${film.cover}")`;

  els.reviews.innerHTML = film.reviews.map(([quote, source]) => `
    <article class="review">
      <div class="review__stars" aria-hidden="true">★★★★★★</div>
      <p class="review__source">${source}</p>
      <p class="review__quote">"${quote}"</p>
    </article>
  `).join("");

  [...els.filmList.children].forEach((button, i) => button.classList.toggle("is-active", i === state.index));
  [...els.rail.children].forEach((button, i) => button.classList.toggle("is-active", i === state.index));
  [...els.workReel.children].forEach((panel) => {
    panel.classList.toggle("is-active", Number(panel.dataset.filmIndex) === state.index);
  });

  window.clearTimeout(loopResetTimer);
  if (state.reelIndex === 0 || state.reelIndex === films.length + 1) {
    state.loopResetting = true;
    loopResetTimer = window.setTimeout(jumpReelToRealCard, 1500);
  }
}

function pageFromFilm(film) {
  return {
    count: String(state.index + 1).padStart(3, "0"),
    kind: "CASE FILE",
    eyebrow: film.category,
    title: film.title,
    film
  };
}

function renderCreditTile(label, value, modifier = "") {
  return `
    <article class="case-credit${modifier ? ` ${modifier}` : ""}">
      <small>${label}</small>
      <strong>${value}</strong>
    </article>
  `;
}

function renderSectionTicket(page) {
  return `
    <a class="page-view__brandmark" href="#home" aria-label="AKIDA portfolio">
      <span>AKIDA</span>
      <small>PORTFOLIO</small>
    </a>
    <div class="section-ticket">
      <small>${page.eyebrow}</small>
      <strong>${page.count}</strong>
      <span>${page.kind}</span>
    </div>
  `;
}

function makeSlideList(folder, count) {
  return Array.from({ length: count }, (_, index) => `public/assets/portfolio/art-design-slides/${folder}/slide-${index + 1}.png`);
}

function getArtDecks() {
  return [
    {
      title: "北京法源寺",
      subtitle: "历史的棋局",
      slides: makeSlideList("fayuansi", 13)
    },
    {
      title: "十二木卡姆",
      subtitle: "视觉设计作业",
      slides: makeSlideList("muqam", 20),
      videos: [
        {
          slideIndex: 18,
          title: "十二木卡姆视频片段",
          src: "public/assets/portfolio/art-design-slides/muqam/media-web/media1.mp4",
          poster: "public/assets/portfolio/art-design-slides/muqam/slide-19.png"
        }
      ]
    },
    {
      title: "春夏秋冬",
      subtitle: "季节主题设计",
      slides: makeSlideList("seasons", 1)
    },
    {
      title: "材料作业",
      subtitle: "材料与形式练习",
      slides: makeSlideList("material", 1)
    },
    {
      title: "线条作业",
      subtitle: "线条与构成练习",
      slides: makeSlideList("line", 1)
    }
  ];
}

function renderWorkPage() {
  return `
    <section class="index-page index-page--work">
      <div class="work-index">
        ${films.map((film, index) => `
          <button class="work-index__item" type="button" data-card-route="${film.route}">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <strong>${film.title}</strong>
            <small>${film.category} / ${film.year}</small>
          </button>
        `).join("")}
        <button class="work-index__item" type="button" data-card-route="art-design">
          <span>${String(films.length + 1).padStart(2, "0")}</span>
          <strong>ART DESIGN</strong>
          <small>Visual Design / Archive</small>
        </button>
      </div>
    </section>
  `;
}

function renderArtDesignPage() {
  const artDecks = getArtDecks();
  return `
    <section class="index-page index-page--art-detail">
      <div class="art-section art-section--detail" aria-label="Art design archive">
        <div class="art-section__head">
          <small>PPT archive</small>
          <strong>ART DESIGN</strong>
        </div>
        <div class="ppt-archive">
          ${artDecks.map((deck, deckIndex) => `
            <section class="ppt-deck${deckIndex === 0 ? " is-active" : ""}" data-ppt-deck="${deckIndex}" data-ppt-current="0">
              <header>
                <span>${String(deckIndex + 1).padStart(2, "0")}</span>
                <strong>${deck.title}</strong>
                <small>${deck.subtitle} / ${deck.slides.length} slides</small>
              </header>
              <div class="ppt-stage">
                ${deck.slides.map((slide, slideIndex) => {
                  const video = deck.videos?.find((item) => item.slideIndex === slideIndex);
                  return `
                  <figure class="ppt-slide${slideIndex === 0 ? " is-active" : ""}" data-ppt-slide="${slideIndex}">
                    ${video ? `
                      <video controls preload="metadata" poster="${video.poster}">
                        <source src="${video.src}" type="video/mp4">
                      </video>
                      <strong class="ppt-video-label">${video.title}</strong>
                    ` : `
                      <img src="${slide}" alt="${deck.title} slide ${slideIndex + 1}" loading="${deckIndex === 0 && slideIndex < 2 ? "eager" : "lazy"}">
                    `}
                    <figcaption>${String(slideIndex + 1).padStart(2, "0")} / ${String(deck.slides.length).padStart(2, "0")}</figcaption>
                  </figure>
                `;
                }).join("")}
              </div>
              <div class="ppt-controls" aria-label="${deck.title} slide controls">
                <button type="button" data-ppt-prev aria-label="Previous slide">←</button>
                <span data-ppt-count>01 / ${String(deck.slides.length).padStart(2, "0")}</span>
                <button class="ppt-controls__fullscreen" type="button" data-ppt-fullscreen aria-label="Fullscreen ${deck.title}">FULL</button>
                <button type="button" data-ppt-next aria-label="Next slide">→</button>
              </div>
            </section>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function pausePptVideos(deck) {
  deck.querySelectorAll("video").forEach((video) => video.pause());
}

function updatePptDeck(deck, nextIndex) {
  const slides = [...deck.querySelectorAll(".ppt-slide")];
  if (!slides.length) return;
  const currentIndex = (nextIndex + slides.length) % slides.length;
  pausePptVideos(deck);
  deck.dataset.pptCurrent = String(currentIndex);
  deck.classList.add("is-active");
  state.activeArtDeck = Number(deck.dataset.pptDeck) || 0;
  deck.parentElement?.querySelectorAll(".ppt-deck").forEach((item) => {
    item.classList.toggle("is-active", item === deck);
  });
  slides.forEach((slide, index) => {
    slide.classList.toggle("is-active", index === currentIndex);
  });
  const count = deck.querySelector("[data-ppt-count]");
  if (count) count.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

function requestPptFullscreen(deck) {
  const target = deck.querySelector(".ppt-stage") || deck;
  if (target.requestFullscreen) {
    target.requestFullscreen();
  } else if (target.webkitRequestFullscreen) {
    target.webkitRequestFullscreen();
  }
}

function setupArtDeckControls() {
  const decks = [...els.pageGrid.querySelectorAll(".ppt-deck")];
  state.activeArtDeck = 0;
  decks.forEach((deck) => {
    deck.addEventListener("click", () => {
      deck.parentElement?.querySelectorAll(".ppt-deck").forEach((item) => {
        item.classList.toggle("is-active", item === deck);
      });
      state.activeArtDeck = Number(deck.dataset.pptDeck) || 0;
    });
    deck.querySelector("[data-ppt-prev]")?.addEventListener("click", (event) => {
      event.stopPropagation();
      updatePptDeck(deck, Number(deck.dataset.pptCurrent || 0) - 1);
    });
    deck.querySelector("[data-ppt-next]")?.addEventListener("click", (event) => {
      event.stopPropagation();
      updatePptDeck(deck, Number(deck.dataset.pptCurrent || 0) + 1);
    });
    deck.querySelector("[data-ppt-fullscreen]")?.addEventListener("click", (event) => {
      event.stopPropagation();
      requestPptFullscreen(deck);
    });
  });
}

function renderAboutPage() {
  return `
    <section class="info-page info-page--about">
      <div class="about-hero">
        <small>艾克旦木·奴拉合买提</small>
        <strong>CONTENT PLANNING<br>FILMMAKING<br>AI VISUAL WORKFLOW</strong>
      </div>
      <div class="info-grid">
        <article>
          <small>Education</small>
          <strong>Shanghai Jiao Tong University</strong>
          <p>Broadcasting and Television Directing, B.A. candidate, 2023.09-2027.06. Coursework spans directing, creative planning, digital cinematography, editing and media reporting.</p>
        </article>
        <article>
          <small>Practice</small>
          <strong>Moving Image / Campus Media</strong>
          <p>Directed campus short drama work at Yuanquan Studio, produced AIGC historical visual projects, and created documentary course assignments and selected portfolio videos.</p>
        </article>
        <article>
          <small>Experience</small>
          <strong>SMG / China Archaeology Channel</strong>
          <p>Completed documentary short-video editing and visual packaging practice, and created a course project selected by China Archaeology Channel with planning, script and AIGC video production.</p>
        </article>
        <article>
          <small>Skills</small>
          <strong>PR / PS / AI Tools / Workflow</strong>
          <p>Uses Premiere, Photoshop, ChatGPT, Midjourney, Runway, Jimeng, Kling, Codex, Claude Code and Coze to support scripting, visual generation, editing and production workflow building.</p>
        </article>
      </div>
    </section>
  `;
}

function renderContactPage() {
  return `
    <section class="contact-page">
      <p class="contact-page__eyebrow">Contact us</p>
      <h3>CREATE<br>THE NEXT<br>ACT</h3>
      <div class="contact-page__cards">
        <a href="mailto:Ak-da7@sjtu.edu.cn">
          <small>Project inquiries</small>
          <strong>Ak-da7@sjtu.edu.cn</strong>
        </a>
        <a href="tel:+8617354842156">
          <small>Phone number</small>
          <strong>+86 173 5484 2156</strong>
        </a>
        <div>
          <small>Current base</small>
          <strong>Shanghai Minhang</strong>
        </div>
      </div>
    </section>
  `;
}

function openPage(route) {
  const film = films.find((item) => item.route === route);
  const page = film ? pageFromFilm(film) : pages[route];
  if (!page) return;

  state.pageOpen = true;
  els.app.classList.add("is-page-open");
  els.page.className = `page-view${page.type ? ` page-view--${page.type}` : ""}`;
  toggleFilmMenu(false);
  toggleMainMenu(false);

  els.pageEyebrow.textContent = page.eyebrow;
  els.pageTitle.textContent = page.title;
  if (page.film) {
    const film = page.film;
    const credits = film.credits || {};
    const creditFields = [
      ["Creator", credits.creator || "艾克旦木·奴拉合买提"],
      ["Role", credits.role || film.director],
      ["Project", credits.project || film.title],
      ["Category", film.category],
      ["Year", film.year],
      ["Runtime", `MIN.${film.minutes}`]
    ];
    const mediaItems = film.videos.length ? film.videos : [{ title: `${film.title} COVER`, poster: film.cover }];
    const photoItems = film.photos || [];
    els.pageTicket.innerHTML = `
      <a class="page-view__brandmark" href="#home" aria-label="AKIDA portfolio">
        <span>AKIDA</span>
        <small>PORTFOLIO</small>
      </a>
      <div class="case-credits" aria-label="${film.title} credits">
        <article class="case-credit case-credit--hero">
          <small>Portfolio</small>
          <strong>${film.director}</strong>
        </article>
        ${creditFields.map(([label, value], index) => renderCreditTile(label, value, index % 2 ? "case-credit--right" : "")).join("")}
        ${renderCreditTile("Source", credits.source || "Selected portfolio work", "case-credit--wide")}
        <article class="case-credit case-credit--wide">
          <small>Notes</small>
          <strong>${credits.notes || film.reviews.map(([quote]) => quote).join(" / ")}</strong>
        </article>
      </div>
    `;
    if (photoItems.length) {
      els.pageGrid.innerHTML = `
        <div class="case-photo-stack" aria-label="${film.title} photography collection">
          ${photoItems.map((item, index) => `
            <figure class="case-photo">
              <figcaption>
                <span>${String(index + 1).padStart(2, "0")}</span>
                <strong>${item.title}</strong>
              </figcaption>
              <img src="${item.src}" alt="${film.title} ${String(index + 1).padStart(2, "0")}" loading="${index < 2 ? "eager" : "lazy"}">
            </figure>
          `).join("")}
        </div>
      `;
    } else {
      els.pageGrid.innerHTML = `
        <div class="case-media-stack" aria-label="${film.title} video list">
          ${mediaItems.map((item, index) => `
            <article class="case-video">
              <div class="case-video__head">
                <span>${String(index + 1).padStart(2, "0")}</span>
                <strong>${item.title}</strong>
              </div>
              ${item.src ? `
                <div class="case-video__frame">
                  <span class="case-video__label">${item.title}</span>
                  <video controls preload="metadata" poster="${item.poster || film.cover}">
                    <source src="${item.src}">
                  </video>
                </div>
              ` : `
                <div class="case-video__frame">
                  <span class="case-video__label">${item.title}</span>
                  <img src="${item.poster}" alt="">
                </div>
              `}
            </article>
          `).join("")}
        </div>
      `;
    }
  } else {
    els.pageTicket.innerHTML = renderSectionTicket(page);
    if (page.type === "work") {
      els.pageGrid.innerHTML = renderWorkPage();
    } else if (page.type === "about") {
      els.pageGrid.innerHTML = renderAboutPage();
    } else if (page.type === "contact") {
      els.pageGrid.innerHTML = renderContactPage();
    } else if (page.type === "art") {
      els.pageGrid.innerHTML = renderArtDesignPage();
      setupArtDeckControls();
    }
    els.pageGrid.querySelectorAll("[data-card-route]").forEach((button) => {
      button.addEventListener("click", () => openPage(button.dataset.cardRoute));
    });
  }

  els.page.hidden = false;
}

function closePage() {
  state.pageOpen = false;
  els.app.classList.remove("is-page-open");
  els.page.className = "page-view";
  els.page.querySelectorAll("video").forEach((video) => video.pause());
  els.page.hidden = true;
}

function toggleFilmMenu(force) {
  state.menuOpen = typeof force === "boolean" ? force : !state.menuOpen;
  els.filmMenu.hidden = !state.menuOpen;
  els.menuToggle.setAttribute("aria-expanded", String(state.menuOpen));
  if (state.menuOpen) toggleMainMenu(false);
}

function toggleMainMenu(force) {
  state.mainOpen = typeof force === "boolean" ? force : !state.mainOpen;
  els.mainMenu.hidden = !state.mainOpen;
  if (state.mainOpen) toggleFilmMenu(false);
}

function enterSite() {
  els.intro.classList.add("is-hidden");
  els.app.classList.add("is-entered");
  window.requestAnimationFrame(updateReelPosition);
}

let wheelLock = 0;
function onWheel(event) {
  if (state.pageOpen) return;
  const now = Date.now();
  if (now - wheelLock < 1180) return;
  wheelLock = now;
  setFilm(state.index + (event.deltaY > 0 ? 1 : -1));
}

let startX = null;
let startY = null;
function onPointerDown(event) {
  startX = event.clientX;
  startY = event.clientY;
}

function onPointerUp(event) {
  if (state.pageOpen || startX == null || startY == null) return;
  const delta = event.clientX - startX;
  const deltaY = event.clientY - startY;
  startX = null;
  startY = null;
  const primaryDelta = Math.abs(deltaY) > Math.abs(delta) ? deltaY : delta;
  if (Math.abs(primaryDelta) > 45) setFilm(state.index + (primaryDelta < 0 ? 1 : -1));
}

renderLists();
setFilm(state.index);

els.enterButtons.forEach((button) => button.addEventListener("click", enterSite));
els.menuToggle.addEventListener("click", () => toggleFilmMenu());
els.mainToggle.addEventListener("click", () => toggleMainMenu());
els.link.addEventListener("click", () => openPage(els.link.dataset.route));
els.pageClose.addEventListener("click", closePage);
els.mainMenu.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => openPage(button.dataset.route));
});

window.addEventListener("wheel", onWheel, { passive: true });
window.addEventListener("load", updateReelPosition);
window.addEventListener("resize", updateReelPosition);
els.workReel.addEventListener("transitionend", (event) => {
  if (event.propertyName === "transform" && state.loopResetting) jumpReelToRealCard();
});
window.addEventListener("keydown", (event) => {
  if (state.pageOpen) {
    if (els.page.classList.contains("page-view--art") && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      const decks = [...els.pageGrid.querySelectorAll(".ppt-deck")];
      const deck = decks[state.activeArtDeck] || decks[0];
      if (deck) updatePptDeck(deck, Number(deck.dataset.pptCurrent || 0) + (event.key === "ArrowRight" ? 1 : -1));
      return;
    }
    if (event.key === "Escape") closePage();
    return;
  }
  if (event.key === "ArrowRight" || event.key === "ArrowDown") setFilm(state.index + 1);
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") setFilm(state.index - 1);
  if (event.key === "Escape") {
    closePage();
    toggleFilmMenu(false);
    toggleMainMenu(false);
  }
});
qs(".hero").addEventListener("pointerdown", onPointerDown);
qs(".hero").addEventListener("pointerup", onPointerUp);
