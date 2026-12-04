"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const dict = {
  skip: ["Aller au contenu", "Skip to content"],
  about: ["À propos", "About"],
  career: ["Parcours", "Career"],
  projects: ["Projets", "Projects"],
  skills: ["Compétences", "Skills"],
  contact: ["Contact", "Contact"],
  heroLabel: [
    "PORTFOLIO / INGÉNIERIE & DÉVELOPPEMENT",
    "PORTFOLIO / ENGINEERING & DEVELOPMENT",
  ],
  role: [
    "Ingénieur en Télécommunications et Réseaux, développeur full-stack",
    "Telecommunications and Network Engineer, full-stack developer",
  ],
  intro: [
    "Je conçois et déploie des systèmes numériques utilisés sur le terrain : de l’analyse du besoin à la mise en production.",
    "I design and deploy digital systems for real-world use, from requirements analysis to production.",
  ],
  see: ["Voir mes réalisations →", "View my projects →"],
  cv: ["Télécharger mon CV", "Download my CV"],
  aboutTitle: ["Du logiciel aux systèmes.", "From software to systems."],
  bio1: [
    "Ma formation en télécommunications, réseaux et électronique complète mon expérience en développement logiciel. Je travaille sur des applications métier, l’automatisation et les systèmes informatiques.",
    "My background in telecommunications, networks and electronics complements my software development experience. I work on business applications, automation and computer systems.",
  ],
  bio2: [
    "Curieux et dynamique, je m’appuie sur mon esprit d’analyse pour comprendre les besoins, y compris ceux des interlocuteurs non techniques. Mes expériences m’ont amené à coordonner des équipes et à accompagner des projets de bout en bout.",
    "Curious and energetic, I use analytical thinking to understand requirements, including those of non-technical stakeholders. My experience includes team coordination and end-to-end project work.",
  ],
  projectTitle: ["Mes réalisations.", "Selected projects."],
  projectIntro: [
    "Applications métier, développement web, réseaux et électronique.",
    "Business applications, web development, networks and electronics.",
  ],
  careerTitle: ["Expériences & formation.", "Experience & education."],
  skillTitle: ["Mon environnement technique.", "My technical toolkit."],
  contactTitle: ["Échangeons sur votre projet.", "Let’s discuss your project."],
  name: ["Nom", "Name"],
  email: ["Email", "Email"],
  message: ["Message", "Message"],
  send: ["Ouvrir mon logiciel de messagerie", "Open my email application"],
  back: ["Retour en haut ↑", "Back to top ↑"],
  case: ["FICHE PROJET", "PROJECT DETAILS"],
  all: ["Tous", "All"],
  pro: ["Professionnel", "Professional"],
  academic: ["Académique", "Academic"],
  web: ["Web", "Web"],
  systems: ["Réseaux & Systèmes", "Networks & Systems"],
  iot: ["IoT & Électronique", "IoT & Electronics"],
  problem: ["Problème", "Problem"],
  roleDetail: ["Mon rôle", "My role"],
  solution: ["Solution", "Solution"],
  stack: ["Technologies", "Technology stack"],
  result: ["Résultat", "Outcome"],
  capture: ["Capture à ajouter", "Screenshot to be added"],
  details: ["Voir le projet", "View project"],
  demo: ["Démo", "Demo"],
  code: ["Code", "Code"],
};
const storage = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
};
let lang = storage.get("ali-lang") === "en" ? 1 : 0,
  filter = "all",
  activeProject = null,
  opener = null;
const tr = (k) => dict[k][lang],
  pair = (a) => a[lang];
const el = (tag, txt, cls) => {
  const n = document.createElement(tag);
  if (txt !== undefined) n.textContent = txt;
  if (cls) n.className = cls;
  return n;
};
function link(label, url) {
  const a = el("a", label);
  a.href = url;
  return a;
}
function tags(items) {
  const d = el("div", undefined, "tags");
  items.forEach((x) => d.append(el("span", x)));
  return d;
}
function links(p, root) {
  for (const k of ["code", "demo"])
    if (p[k]) root.append(link(tr(k), p[k]), document.createTextNode("  "));
}
function renderCards() {
  const root = $("#cards");
  root.replaceChildren();
  const list = projects.filter(
    (p) =>
      filter === "all" || p.type === filter || p.categories.includes(filter),
  );
  $("#count").textContent =
    `${list.length} ${lang ? "projects" : "réalisations"}`;
  list.forEach((p) => {
    const a = el("article", undefined, "project");
    a.append(
      el("p", `${tr(p.type)} / ${p.year}`, "eyebrow"),
      el("h3", pair(p.title)),
      el("p", p.org, "mono"),
      el("p", pair(p.description)),
      tags(p.tags),
    );
    const b = el("button", tr("details") + " →");
    b.type = "button";
    b.setAttribute("aria-haspopup", "dialog");
    b.setAttribute("aria-label", tr("details") + " : " + pair(p.title));
    b.onclick = () => openProject(p, b);
    a.append(b);
    links(p, a);
    root.append(a);
  });
  $$("#filters button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.filter === filter)),
  );
}
function renderFilters() {
  const root = $("#filters");
  root.replaceChildren();
  for (const k of ["all", "pro", "academic", "web", "systems", "iot"]) {
    const b = el("button", tr(k));
    b.dataset.filter = k;
    b.type = "button";
    b.onclick = () => {
      filter = k;
      renderCards();
    };
    root.append(b);
  }
}
function renderDetail() {
  const p = activeProject,
    root = $("#detailBody");
  root.replaceChildren();
  const h = el("h2", pair(p.title));
  h.id = "detailTitle";
  root.append(h, el("p", `${p.org} · ${p.year}`, "muted"));
  for (const k of ["problem", "role", "solution", "stack", "result"])
    root.append(
      el("h3", tr(k === "role" ? "roleDetail" : k)),
      el("p", pair(p[k])),
    );
  if (p.images.length) {
    p.images.forEach((im) => {
      const f = el("figure"),
        i = el("img");
      i.src = im.src;
      i.alt = pair(im.alt);
      i.loading = "lazy";
      f.append(i, el("figcaption", pair(im.alt)));
      root.append(f);
    });
  } else root.append(el("div", tr("capture"), "capture"));
  links(p, root);
}
const dialog = $("#detail");
function openProject(p, b) {
  activeProject = p;
  opener = b;
  renderDetail();
  dialog.showModal();
  $("#close").focus();
  document.body.style.overflow = "hidden";
}
$("#close").onclick = () => dialog.close();
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  activeProject = null;
  opener?.focus();
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
dialog.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const f = [...dialog.querySelectorAll('button,a[href],input,[tabindex="0"]')];
  if (e.shiftKey && document.activeElement === f[0]) {
    e.preventDefault();
    f.at(-1).focus();
  } else if (!e.shiftKey && document.activeElement === f.at(-1)) {
    e.preventDefault();
    f[0].focus();
  }
});
const education = [
  [
    "2026",
    [
      "Ingénieur en Télécommunications et Réseaux",
      "Engineering degree in Telecommunications and Networks",
    ],
    "ESP Antsiranana",
  ],
  [
    "2023",
    [
      "Licence en Électronique Informatique et Technologie",
      "Bachelor’s degree in Electronics, Computing and Technology",
    ],
    "ESP Antsiranana",
  ],
  [
    "2019",
    ["Baccalauréat Série C", "Science baccalaureate (Series C)"],
    "Lycée Mixte Zafy Albert, Antsiranana",
  ],
];
function renderCareer() {
  const r = $("#timeline");
  r.replaceChildren();
  const entries = [
    { year: "2026", title: education[0][1], org: education[0][2] },
    ...projects
      .slice(0, 2)
      .map((p, i) => ({
        year: p.year,
        title:
          i === 0
            ? ["Développeur full-stack", "Full-stack developer"]
            : [
                "Développeur — digitalisation des services étudiants",
                "Developer — student services digitisation",
              ],
        org: p.org,
        bullets: [p.role, p.solution, p.result],
      })),
    ...education.slice(1).map((e) => ({ year: e[0], title: e[1], org: e[2] })),
  ];
  entries.forEach((e) => {
    const a = el("article", undefined, "event");
    a.append(
      el("p", e.year, "date"),
      el("h3", pair(e.title)),
      el("p", e.org, "muted"),
    );
    if (e.bullets) {
      const ul = el("ul");
      e.bullets.forEach((b) => ul.append(el("li", pair(b))));
      a.append(ul);
    }
    r.append(a);
  });
}
function renderSkills() {
  const groups = [
    [
      ["Langages et frameworks", "Languages and frameworks"],
      [
        "Java / Spring Boot",
        "Python",
        "C",
        "JavaScript / TypeScript",
        "React / Next.js",
      ],
    ],
    [
      ["Outils et DevOps", "Tools and DevOps"],
      [
        "Git / GitHub",
        "Docker",
        "Postman",
        "MySQL / PostgreSQL",
        "Linux / Bash",
      ],
    ],
    [
      ["Électronique et simulation", "Electronics and simulation"],
      [
        "Proteus",
        "NgSpice",
        "Arduino",
        lang ? "Circuit design" : "Conception de circuits",
      ],
    ],
    [
      ["Généralités", "General skills"],
      lang
        ? ["Web development", "REST APIs", "Automation", "Project management"]
        : [
            "Développement web",
            "API REST",
            "Automatisation",
            "Gestion de projet",
          ],
    ],
  ];
  const r = $("#skillgrid");
  r.replaceChildren();
  groups.forEach(([title, items]) => {
    const a = el("article", undefined, "skill");
    a.append(el("h3", pair(title)), tags(items));
    r.append(a);
  });
  $("#extras").replaceChildren(
    el("h3", lang ? "Languages" : "Langues"),
    el(
      "p",
      lang
        ? "French: fluent  · English: intermediate, improving"
        : "Français : courant  · Anglais : intermédiaire, en progression",
    ),
    el("h3", lang ? "Interests" : "Centres d’intérêt"),
    el(
      "p",
      lang
        ? "Basketball, video editing, ballroom dancing"
        : "Basketball, montage vidéo, danse de salon",
    ),
  );
}
function renderSocial() {
  const icons = {
    github:
      '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a4 4 0 0 0-1-3c3 0 6-2 6-6a5 5 0 0 0-1-3l0-3-4 2a12 12 0 0 0-6 0L5 3v3a5 5 0 0 0-1 3c0 4 3 6 6 6a4 4 0 0 0-1 3v4"/>',
    linkedin:
      '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/>',
  };
  $$("[data-social]").forEach((r) => {
    r.replaceChildren();
    for (const k of ["github", "linkedin"]) {
      const label = k === "github" ? "GitHub" : "LinkedIn";
      const a = siteConfig[k]
        ? link(label, siteConfig[k])
        : el(
            "span",
            label + " (" + (lang ? "link to add" : "lien à ajouter") + ")",
            "muted",
          );
      a.insertAdjacentHTML(
        "afterbegin",
        `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg> `,
      );
      r.append(a, document.createTextNode("  ·  "));
    }
    r.append(link("Email", "mailto:alialisuharto@gmail.com"));
  });
}
function translate() {
  document.documentElement.lang = lang ? "en" : "fr";
  document.title = lang
    ? "Ali Rueff Suharto — Engineer & full-stack developer"
    : "Ali Rueff Suharto — Ingénieur & développeur full-stack";
  $$("[data-t]").forEach((n) => (n.textContent = tr(n.dataset.t)));
  $("#language").textContent = lang ? "FR" : "EN";
  $("#language").setAttribute(
    "aria-label",
    lang ? "Passer en français" : "Switch to English",
  );
  $("#close").setAttribute("aria-label", lang ? "Close" : "Fermer");
  $("#theme").setAttribute(
    "aria-label",
    lang ? "Toggle theme" : "Changer de thème",
  );
  $("#filters").setAttribute(
    "aria-label",
    lang ? "Project filters" : "Filtres de projets",
  );
  $("#nav").setAttribute(
    "aria-label",
    lang ? "Main navigation" : "Navigation principale",
  );
  const stats = $("#stats");
  stats.replaceChildren();
  [
    ["02", ["Expériences professionnelles", "Professional experiences"]],
    ["03", ["Projets académiques", "Academic projects"]],
    ["03", ["Diplômes", "Qualifications"]],
    ["02", ["Langues", "Languages"]],
  ].forEach(([n, t]) => {
    const d = el("div", undefined, "stat");
    d.append(el("strong", n), el("span", pair(t)));
    stats.append(d);
  });
  renderFilters();
  renderCards();
  renderCareer();
  renderSkills();
  renderSocial();
  $("#status").textContent = "";
  if (activeProject) renderDetail();
  if (siteConfig.formEndpoint)
    $("#form button").textContent = lang
      ? "Send message"
      : "Envoyer le message";
}
$("#language").onclick = () => {
  lang = 1 - lang;
  storage.set("ali-lang", lang ? "en" : "fr");
  translate();
};
function theme(t) {
  document.documentElement.dataset.theme = t;
  $("#theme").setAttribute("aria-pressed", String(t === "dark"));
  storage.set("ali-theme", t);
}
theme(storage.get("ali-theme") === "dark" ? "dark" : "light");
$("#theme").onclick = () =>
  theme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
function menu(open) {
  $("#nav").classList.toggle("open", open);
  $("#burger").setAttribute("aria-expanded", String(open));
}
$("#burger").onclick = () => menu(!$("#nav").classList.contains("open"));
$$("nav a").forEach((a) => (a.onclick = () => menu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#nav").classList.contains("open")) {
    menu(false);
    $("#burger").focus();
  }
});
function scrollNav() {
  let current = "";
  $$("main section").forEach((s) => {
    if (s.getBoundingClientRect().top <= 150) current = s.id;
  });
  $$("nav a").forEach((a) => {
    const active = a.hash === "#" + current;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", scrollNav, { passive: true });
$("#cv").onclick = (e) => {
  if (!siteConfig.cvAvailable) {
    e.preventDefault();
    alert(
      lang
        ? "CV file has not been added yet."
        : "Le fichier CV.pdf reste à ajouter.",
    );
  }
};

$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const fields = [$("#name"), $("#email"), $("#message")];
  const status = $("#status");
  const submitButton = form.querySelector('button[type="submit"]');

  let first = null;

  // Validation des champs
  fields.forEach((f) => {
    const valid = f.value.trim() && f.checkValidity();

    f.setAttribute("aria-invalid", String(!valid));

    if (!valid && !first) first = f;
  });

  if (first) {
    status.textContent = lang
      ? "Please complete all fields with a valid email."
      : "Veuillez renseigner tous les champs avec une adresse email valide.";

    status.style.color = "#DC2626";

    first.focus();
    return;
  }

  const [name, email, message] = fields.map((f) =>
    f.value.trim()
  );

  // Envoi avec Formspree
  if (siteConfig.formEndpoint) {

    submitButton.disabled = true;

    submitButton.textContent = lang
      ? "Sending..."
      : "Envoi en cours...";

    status.textContent = lang
      ? "Sending your message..."
      : "Envoi de votre message...";

    status.style.color = "";

    try {

      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: new FormData(form),
      });

      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }

      // Succès
      status.textContent = lang
        ? "Your message has been sent successfully!"
        : "Votre message a été envoyé avec succès !";

      status.style.color = "#16A34A";

      form.reset();

    } catch (error) {

      // Erreur
      console.error("Formspree:", error);

      status.textContent = lang
        ? "Sending failed. Please try again or use the email link."
        : "Échec de l’envoi. Réessayez ou utilisez le lien email.";

      status.style.color = "#DC2626";

    } finally {

      // Réactivation du bouton
      submitButton.disabled = false;

      submitButton.textContent = lang
        ? "Send message"
        : "Envoyer le message";

    }

  } else {

    // Solution de secours : mailto
    status.textContent = lang
      ? "Your email app will open."
      : "Votre logiciel de messagerie va s’ouvrir.";

    status.style.color = "";

    location.href =
      "mailto:alialisuharto@gmail.com?subject=" +
      encodeURIComponent("Portfolio — " + name) +
      "&body=" +
      encodeURIComponent(
        name + "\n" + email + "\n\n" + message
      );
  }
});

$$("#form input,#form textarea").forEach((f) =>
  f.addEventListener("input", () => f.removeAttribute("aria-invalid")),
);
translate();
scrollNav();
$("#year").textContent = new Date().getFullYear();
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.05 },
  );
  $$("main section:not(.hero)").forEach((s) => {
    s.classList.add("reveal");
    observer.observe(s);
  });
}
