/* ==========================================================================
   MAXZEN IT SOLUTIONS - Main Interactive Script
   1) 1-Second Logo Intro -> Zoom-In -> Land on Website
   2) Python /api/catalog hydration + local fallback
   3) Python /api/contact form submission
   ========================================================================== */

const SERVICE_ICONS = {
  cctv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  intranet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
  intercom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  cabling: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="8" cy="7" r="1.5" fill="currentColor"/><circle cx="16" cy="12" r="1.5" fill="currentColor"/><circle cx="10" cy="17" r="1.5" fill="currentColor"/></svg>`,
  biometric: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 0 0 8 11a4 4 0 1 1 8 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0 0 15.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 0 0 8 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/></svg>`,
  pa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  "system-sales": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="15" height="12" rx="1"/><path d="M7 21h5m-2-6v6m9-12 3 2v8h-6v-8l3-2zm0 0V8"/></svg>`
};

const FALLBACK_CATALOG = {
  services: [
    {
      id: "cctv",
      title: "CCTV & Security Solutions",
      accent: "#22543D",
      description:
        "High-definition IP surveillance, motion-tracking cameras, NVR storage, and remote monitoring for commercial and industrial sites."
    },
    {
      id: "wifi",
      title: "WiFi Solutions",
      accent: "#2F6E4F",
      description:
        "High-density enterprise & campus WiFi deployments with seamless roaming, captive portals, and outdoor point-to-point wireless links."
    },
    {
      id: "intranet",
      title: "Intranet Solutions",
      accent: "#3B825E",
      description:
        "Secure internal networks, VLAN segmentation, managed switching, and centralized data center connectivity for multi-branch teams."
    },
    {
      id: "intercom",
      title: "Intercom Solutions",
      accent: "#1E4D38",
      description:
        "IP-PBX and open-source unified communication systems connecting desks, gates, and extensions with reliable voice routing."
    },
    {
      id: "cabling",
      title: "Structural Cabling Solutions",
      accent: "#9C7B49",
      description:
        "Precision-dressed Cat6/Cat6A, fiber optic backbones, patch panels, and enterprise server racks built for long-term reliability."
    },
    {
      id: "biometric",
      title: "Biometric Solutions",
      accent: "#4A7C62",
      description:
        "Fingerprint and face-recognition attendance terminals, RFID access control, and electromagnetic (EM) door lock integrations."
    },
    {
      id: "pa",
      title: "Public Addressing Solutions",
      accent: "#8B6A3E",
      description:
        "Zone-based PA audio systems, emergency paging, and campus-wide announcement setups for institutions, factories, and offices."
    },
    {
      id: "system-sales",
      title: "System Sales & Service",
      accent: "#00665D",
      description:
        "Computer and IT system sales, setup, repair, upgrades, and ongoing technical support for homes and businesses."
    }
  ],
  major_projects: [
    {
      name: "HD & IP Cameras",
      tag: "Surveillance",
      detail: "Crystal-clear 4K & night-vision perimeter monitoring"
    },
    {
      name: "Structural Networking",
      tag: "Data Center",
      detail: "Full rack dressing, patch panels & certified cabling"
    },
    {
      name: "Motion Tracking Cameras",
      tag: "Smart AI",
      detail: "Automated PTZ tracking & instant intrusion alerts"
    },
    {
      name: "Intranet",
      tag: "Enterprise LAN",
      detail: "High-speed internal resource & server architecture"
    },
    {
      name: "Wireless Camera",
      tag: "Zero-Wire",
      detail: "Long-range solar & WiFi surveillance nodes"
    },
    {
      name: "Campus WiFi",
      tag: "Seamless Roaming",
      detail: "Multi-building high-capacity wireless coverage"
    },
    {
      name: "Biometric & EM Lock",
      tag: "Access Control",
      detail: "Smart attendance & automated magnetic door security"
    }
  ],
  partners: [
    { id: "hikvision", name: "HIKVISION", subtitle: "", color: "#C8102E" },
    { id: "cpplus", name: "CP PLUS", subtitle: "Intelligent Security Systems", color: "#C8102E" },
    { id: "honeywell", name: "Honeywell", subtitle: "", color: "#EE3124" },
    { id: "dlink", name: "D-Link", subtitle: "Building Networks for People", color: "#1B4955" },
    {
      id: "wd",
      name: "Western Digital®",
      subtitle: "Storage Products [Surveillance & Enterprise Storage Solutions]",
      color: "#1D3E6E"
    },
    { id: "legrand", name: "legrand®", subtitle: "", color: "#E30613" },
    { id: "matrix", name: "MATRIX", subtitle: "TELECOM | SECURITY", color: "#2E8B7A" },
    { id: "mimosa", name: "mimosa", subtitle: "", color: "#E05248" },
    {
      id: "asttecs",
      name: "*astTECS®",
      subtitle: "Unified Communication with Open Source",
      color: "#374151"
    },
    { id: "essl", name: "eSSL", subtitle: "Security at Fingertips", color: "#2B3A67" },
    { id: "hpe", name: "Hewlett Packard Enterprise", subtitle: "", color: "#01A982" },
    { id: "aruba", name: "aruba", subtitle: "", color: "#F58220" }
  ]
};

const INTRO_LOGO_HOLD_MS = 1000;
const INTRO_ZOOM_MS = 1500;

function playLogoIntro() {
  const splash = document.getElementById("intro-splash");
  if (!splash) return;

  const finishIntro = () => {
    splash.hidden = true;
    document.body.classList.add("site-landed");
    document.body.classList.remove("intro-active");
  };

  window.setTimeout(() => {
    splash.classList.add("zoom-out");
    document.body.classList.add("site-landed");
    window.setTimeout(finishIntro, INTRO_ZOOM_MS);
  }, INTRO_LOGO_HOLD_MS);
}

function renderSolutions(services) {
  const grid = document.getElementById("solutions-grid");
  if (!grid) return;

  grid.innerHTML = services
    .map((service, idx) => {
      const icon = SERVICE_ICONS[service.id] || SERVICE_ICONS.intranet;
      const accent = service.accent || "#22543D";
      const num = String(idx + 1).padStart(2, "0");
      const isOpen = idx === 0;
      return `
        <article class="solution-row ${isOpen ? "open" : ""}" style="--row-accent: ${accent};">
          <button
            type="button"
            class="solution-trigger"
            aria-expanded="${isOpen ? "true" : "false"}"
          >
            <span class="solution-num">${num}</span>
            <span class="solution-icon">${icon}</span>
            <span class="solution-title">${service.title}</span>
            <span class="solution-chevron" aria-hidden="true"></span>
          </button>
          <div class="solution-body">
            <p>${service.description}</p>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".solution-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = btn.closest(".solution-row");
      if (!row) return;
      const expanded = row.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(expanded));
    });
  });
}

function renderProjects(projects) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (proj, idx) => `
        <article class="project-strip">
          <div class="project-top-meta">
            <span class="project-num">${String(idx + 1).padStart(2, "0")}</span>
            <span class="project-tag">${proj.tag}</span>
          </div>
          <h3>${proj.name}</h3>
          <p>${proj.detail}</p>
        </article>
      `
    )
    .join("");
}

function renderPartnerWordmark(partner) {
  const id = partner.id || partner.name.toLowerCase().replace(/[^a-z]/g, "");

  switch (id) {
    case "hikvision":
      return `<div class="brand-wordmark brand-hikvision">HIKVISION</div>`;
    case "cpplus":
      return `
        <div class="brand-wordmark brand-cpplus">
          <div class="cp-row">
            <span class="cp-mark" aria-hidden="true">&#10005;</span>
            <span class="cp-text">CP PLUS</span>
          </div>
          <div class="brand-sub">Intelligent Security Systems</div>
        </div>
      `;
    case "honeywell":
      return `<div class="brand-wordmark brand-honeywell">Honeywell</div>`;
    case "dlink":
      return `
        <div class="brand-wordmark brand-dlink">
          <div class="dl-text">D-Link</div>
          <div class="brand-sub">Building Networks for People</div>
        </div>
      `;
    case "wd":
      return `
        <div class="brand-wordmark brand-wd">
          <div class="wd-top">
            <span class="wd-box">WD</span>
            <span class="wd-title">Western<br />Digital<sup>&reg;</sup></span>
          </div>
          <div class="wd-prod">Storage Products</div>
          <div class="wd-desc">[Surveillance &amp; Enterprise<br />Storage Solutions]</div>
        </div>
      `;
    case "legrand":
      return `
        <div class="brand-wordmark brand-legrand">
          <span class="lg-mark" aria-hidden="true"></span>
          <span class="lg-text">legrand<sup>&reg;</sup></span>
        </div>
      `;
    case "matrix":
      return `
        <div class="brand-wordmark brand-matrix">
          <div class="mx-top">
            <span class="mx-grid" aria-hidden="true"></span>
            <span class="mx-text">MATRIX</span>
          </div>
          <div class="mx-sub">TELECOM &nbsp;|&nbsp; SECURITY</div>
        </div>
      `;
    case "mimosa":
      return `<div class="brand-wordmark brand-mimosa">mimosa</div>`;
    case "asttecs":
      return `
        <div class="brand-wordmark brand-asttecs">
          <div class="ast-title"><span class="ast-star">*</span>astTECS<sup>&reg;</sup></div>
          <div class="brand-sub">Unified Communication with Open Source</div>
        </div>
      `;
    case "essl":
      return `
        <div class="brand-wordmark brand-essl">
          <div class="essl-title">eSSL<sup>&reg;</sup></div>
          <div class="brand-sub">Security at Fingertips</div>
        </div>
      `;
    case "hpe":
      return `
        <div class="brand-wordmark brand-hpe">
          <span class="hpe-bar" aria-hidden="true"></span>
          <div class="hpe-title">Hewlett Packard<br />Enterprise</div>
        </div>
      `;
    case "aruba":
      return `<div class="brand-wordmark brand-aruba">aruba</div>`;
    default:
      return `
        <div class="brand-wordmark">
          <div class="partner-name" style="color: ${partner.color}">${partner.name}</div>
          ${partner.subtitle ? `<div class="brand-sub">${partner.subtitle}</div>` : ""}
        </div>
      `;
  }
}

function renderPartners(partners) {
  const grid = document.getElementById("partners-grid");
  if (!grid) return;

  grid.innerHTML = partners
    .map(
      (partner) => `
        <article class="partner-cell">
          ${renderPartnerWordmark(partner)}
        </article>
      `
    )
    .join("");
}

async function loadCatalogData() {
  let catalog = FALLBACK_CATALOG;
  try {
    const response = await fetch("/api/catalog", { headers: { Accept: "application/json" } });
    if (response.ok) {
      const remote = await response.json();
      if (remote && Array.isArray(remote.services) && remote.services.length > 0) {
        catalog = remote;
      }
    }
  } catch {
    // Fallback renders cleanly when opened statically
  }

  renderSolutions(catalog.services || FALLBACK_CATALOG.services);
  renderProjects(catalog.major_projects || FALLBACK_CATALOG.major_projects);
  renderPartners(catalog.partners || FALLBACK_CATALOG.partners);
}

function setupNavigationAndReveal() {
  const navbar = document.getElementById("navbar");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.addEventListener("scroll", () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 18);
  });

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (event) => {
      if (navbar && !navbar.contains(event.target) && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  playLogoIntro();
  loadCatalogData();
  setupNavigationAndReveal();
});
