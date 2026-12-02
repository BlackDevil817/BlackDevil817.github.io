const header = document.querySelector(".site-header");
const themeToggle = document.querySelector("[data-theme-toggle]");
const menuButton = document.querySelector(".menu-button");
const mobileNav = document.querySelector(".mobile-nav");
const scrollProgress = document.querySelector(".scroll-progress");
const copyEmailButton = document.querySelector(".copy-email");
const chatPanel = document.querySelector("#portfolio-chat");
const chatLauncher = document.querySelector(".chat-launcher");
const chatCloseButton = document.querySelector(".chat-close");
const chatForm = document.querySelector(".chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector(".chat-messages");
const chatSuggestions = document.querySelector(".chat-suggestions");
let chatOpener;

const savedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = savedTheme === "dark" ? "dark" : "light";
document.documentElement.dataset.theme = initialTheme;

function updateThemeToggle(theme) {
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    `Switch to ${isDark ? "light" : "dark"} mode`
  );
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☼" : "☾";
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Light" : "Dark";
}

updateThemeToggle(initialTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeToggle(nextTheme);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
});

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

document.querySelector("#year").textContent = new Date().getFullYear();

function addChatMessage(text, sender, link) {
  const message = document.createElement("p");
  message.className = `chat-bubble ${sender}-bubble`;
  message.textContent = text;

  if (link) {
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.textContent = link.label;
    anchor.className = "chat-inline-link";
    message.append(" ", anchor);
  }

  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getPortfolioAnswer(question) {
  const normalized = question.toLowerCase();
  const includesAny = (...terms) => terms.some((term) => normalized.includes(term));

  if (includesAny("trace", "phishing", "ioc", "eml", "email threat")) {
    return {
      text:
        "TRACE is a team-built phishing threat-intelligence dashboard. Atharva contributed to the frontend: client-side email parsing, IOC displays, Canvas visualizations, and Leaflet.js maps. The machine-learning and backend work was handled by the team.",
    };
  }

  if (
    includesAny(
      "data vista",
      "ideathon",
      "medical",
      "health",
      "chatbot",
      "diagnos",
      "doctor",
      "hospital",
      "symptom",
      "emergency"
    )
  ) {
    return {
      text:
        "Atharva’s team placed runner-up (2nd place) at the Data Vista Ideathon, organized by the CSE department. They built a health-guidance website with a custom-trained chatbot that asks follow-up questions about symptoms, suggests possible causes, and helps users find nearby doctors, hospitals, and emergency services. It was designed as guidance, not a confirmed medical diagnosis.",
    };
  }

  if (
    includesAny(
      "education",
      "study",
      "college",
      "degree",
      "university",
      "school",
      "third year",
      "3rd year",
      "vidyaniketan",
      "amrita"
    )
  ) {
    return {
      text:
        "Atharva is a 3rd-year Computer Science Engineering student at JSS Academy of Technical Education, Bengaluru, with an 8.95 CGPA. He completed classes 11–12 at Vidyaniketan PU Science College in Hubballi and schooling at Amrita Vidyalayam in Pune.",
    };
  }

  if (
    includesAny(
      "achievement",
      "award",
      "hackathon",
      "runner-up",
      "runner up",
      "sih",
      "antariksh",
      "cgpa",
      "gpa"
    )
  ) {
    return {
      text:
        "Atharva’s team was runner-up at the Data Vista Ideathon. He was selected by his college for the Smart India Hackathon, received a certificate for the Bharatiya Antariksh Hackathon, and has an 8.95 CGPA.",
    };
  }

  if (includesAny("skill", "technology", "technologies", "language", "stack", "tool")) {
    return {
      text:
        "The portfolio lists C, C++, JavaScript, HTML, CSS, DOM APIs, REST APIs, Canvas, Leaflet.js, Git, GitHub, VS Code, and Postman. Atharva’s strongest project experience is frontend development and data visualization.",
    };
  }

  if (includesAny("contact", "email", "reach", "hire", "resume", "résumé", "cv")) {
    return {
      text: "You can email Atharva at atharvajoshi20060708@gmail.com.",
      link: {
        href: "mailto:atharvajoshi20060708@gmail.com",
        label: "Email Atharva",
      },
    };
  }

  if (includesAny("about", "who", "atharva", "yourself")) {
    return {
      text:
        "Atharva Joshi is a 3rd-year Computer Science Engineering student in Bengaluru, interested in building clear frontend experiences for data-heavy and cybersecurity problems.",
    };
  }

  if (
    includesAny(
      "how are you",
      "how are u",
      "how r u",
      "how're you",
      "how is it going",
      "how's it going",
      "what's up"
    )
  ) {
    return {
      text:
        "I’m doing well, thanks for asking! I’m Atharva’s portfolio assistant. How are you?",
    };
  }

  if (includesAny("i'm good", "im good", "i am good", "doing good", "doing well", "pretty good")) {
    return {
      text:
        "Glad to hear it! Want to chat about one of Atharva’s projects, or is there anything else you’re curious about?",
    };
  }

  if (includesAny("thank", "thanks", "thx")) {
    return {
      text: "You’re welcome! Anything else you’d like to know?",
    };
  }

  if (includesAny("bye", "goodbye", "see you", "talk later")) {
    return {
      text: "See you! Thanks for stopping by, and have a great day.",
    };
  }

  if (/^(hi|hello|hey|heya|hiya|yo|good morning|good afternoon|good evening)\b/.test(normalized)) {
    return {
      text:
        "Hey! Nice to meet you. I’m Atharva’s portfolio assistant—how’s your day going?",
    };
  }

  if (includesAny("what can you do", "what can i ask", "help")) {
    return {
      text:
        "Happy to help! I can tell you about Atharva’s projects, studies, skills, hackathons, or how to get in touch. You can also just say hi.",
    };
  }

  return {
    text:
      "I’m not sure about that one, but I’m happy to chat! I know about Atharva’s projects, studies, skills, and hackathons. What are you curious about?",
  };
}

function sendChatQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;

  addChatMessage(cleanQuestion, "user");
  const answer = getPortfolioAnswer(cleanQuestion);
  addChatMessage(answer.text, "assistant", answer.link);
  if (chatInput) {
    chatInput.value = "";
    chatInput.focus();
  }
  chatSuggestions?.remove();
}

document.querySelectorAll("[data-open-chat]").forEach((button) => {
  button.addEventListener("click", () => {
    chatOpener = button;
    chatPanel?.classList.add("open");
    chatPanel?.setAttribute("aria-hidden", "false");
    chatLauncher?.setAttribute("aria-expanded", "true");
    document.querySelector(".chat-invitation")?.classList.add("dismissed");
    chatInput?.focus();
  });
});

chatCloseButton?.addEventListener("click", () => {
  chatPanel?.classList.remove("open");
  chatPanel?.setAttribute("aria-hidden", "true");
  chatLauncher?.setAttribute("aria-expanded", "false");
  chatOpener?.focus();
});

document.querySelector(".chat-invitation-dismiss")?.addEventListener("click", () => {
  document.querySelector(".chat-invitation")?.classList.add("dismissed");
});

chatForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (chatInput) sendChatQuestion(chatInput.value);
});

chatSuggestions?.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    sendChatQuestion(button.dataset.question);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && chatPanel.classList.contains("open")) {
    chatCloseButton.click();
  }
  if (event.key === "Escape" && certModal?.classList.contains("open")) {
    closeCertModal();
  }
});

const certModal = document.querySelector("#cert-modal");
const certModalClose = document.querySelector("[data-close-cert-modal]");
const certModalImage = certModal?.querySelector(".cert-modal-image");
const certModalPdf = certModal?.querySelector(".cert-modal-pdf");
let certModalOpener;

function openCertModal(opener) {
  if (!certModal) return;
  certModalOpener = opener;
  const src = opener?.dataset.certSrc;
  const alt = opener?.dataset.certAlt || "Certificate";
  const isPdf = opener?.dataset.certType === "pdf";

  if (isPdf && certModalPdf && src) {
    if (certModalImage) certModalImage.hidden = true;
    certModalPdf.hidden = false;
    certModalPdf.src = `${src}#toolbar=0&navpanes=0`;
    certModalPdf.title = alt;
  } else if (certModalImage) {
    if (certModalPdf) {
      certModalPdf.hidden = true;
      certModalPdf.src = "";
    }
    certModalImage.hidden = false;
    if (src) certModalImage.src = src;
    certModalImage.alt = alt;
  }

  certModal.classList.add("open");
  certModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  certModalClose?.focus();
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  certModalOpener?.focus();
}

document.querySelectorAll("[data-open-cert-modal]").forEach((button) => {
  button.addEventListener("click", () => openCertModal(button));
});

certModalClose?.addEventListener("click", closeCertModal);

certModal?.addEventListener("click", (event) => {
  if (event.target === certModal) {
    closeCertModal();
  }
});

copyEmailButton?.addEventListener("click", async () => {
  const email = copyEmailButton.dataset.email;
  const label = copyEmailButton.querySelector("span");

  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = email;
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    document.execCommand("copy");
    temporaryInput.remove();
  }

  label.textContent = "Email copied";
  window.setTimeout(() => {
    label.textContent = "Copy email";
  }, 1800);
});

const aboutCanvas = document.getElementById("about-3d-canvas");

if (aboutCanvas) {
  const ctx = aboutCanvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build geodesic icosahedron (1 subdivision -> 42 vertices, 120 edges)
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];

  const normalize = ([x, y, z]) => {
    const len = Math.hypot(x, y, z) || 1;
    return [x / len, y / len, z / len];
  };

  const baseVerts = rawVerts.map(normalize);
  const baseFaces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const geoVerts = [...baseVerts];
  const midpointCache = new Map();
  const getMidpoint = (a, b) => {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    if (midpointCache.has(key)) return midpointCache.get(key);
    const va = geoVerts[a];
    const vb = geoVerts[b];
    const mid = normalize([
      (va[0] + vb[0]) * 0.5,
      (va[1] + vb[1]) * 0.5,
      (va[2] + vb[2]) * 0.5,
    ]);
    const idx = geoVerts.push(mid) - 1;
    midpointCache.set(key, idx);
    return idx;
  };

  const geoFaces = [];
  for (const [a, b, c] of baseFaces) {
    const ab = getMidpoint(a, b);
    const bc = getMidpoint(b, c);
    const ca = getMidpoint(c, a);
    geoFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
  }

  const edgeSet = new Set();
  const geoEdges = [];
  for (const [a, b, c] of geoFaces) {
    for (const [u, v] of [[a, b], [b, c], [c, a]]) {
      const key = u < v ? `${u}_${v}` : `${v}_${u}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        geoEdges.push([u, v]);
      }
    }
  }

  // Inner solid faceted octahedron core
  const coreVerts = [
    [0, 1, 0], [1, 0, 0], [0, 0, 1],
    [-1, 0, 0], [0, 0, -1], [0, -1, 0],
  ];
  const coreFaces = [
    [0, 2, 1], [0, 1, 4], [0, 4, 3], [0, 3, 2],
    [5, 1, 2], [5, 4, 1], [5, 3, 4], [5, 2, 3],
  ];

  // Orbiting data nodes on 2 tilted rings
  const ringNodes = Array.from({ length: 14 }, (_, i) => ({
    angle: (i / 14) * Math.PI * 2,
    tiltX: i % 2 === 0 ? 0.52 : -0.68,
    tiltZ: i % 2 === 0 ? -0.35 : 0.42,
    radius: i % 2 === 0 ? 1.24 : 1.16,
    speed: i % 2 === 0 ? 0.45 : -0.38,
    size: i % 3 === 0 ? 3.2 : 2.1,
  }));

  let width = 320;
  let height = 320;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resizeCanvas = () => {
    const rect = aboutCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    aboutCanvas.width = Math.round(width * dpr);
    aboutCanvas.height = Math.round(height * dpr);
  };

  resizeCanvas();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resizeCanvas).observe(aboutCanvas);
  } else {
    window.addEventListener("resize", resizeCanvas);
  }

  let rotX = 0.38;
  let rotY = -0.45;
  let velX = 0;
  let velY = 0;
  let hoverTargetX = 0;
  let hoverTargetY = 0;
  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let isVisible = true;
  let time = 0;

  aboutCanvas.addEventListener("pointerdown", (event) => {
    isDragging = true;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    aboutCanvas.setPointerCapture(event.pointerId);
  });

  aboutCanvas.addEventListener("pointermove", (event) => {
    const rect = aboutCanvas.getBoundingClientRect();
    if (isDragging) {
      const dx = event.clientX - lastPointerX;
      const dy = event.clientY - lastPointerY;
      velY = dx * 0.0085;
      velX = dy * 0.0085;
      rotY += velY;
      rotX += velX;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
    } else if (rect.width && rect.height) {
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      hoverTargetY = nx * 0.35;
      hoverTargetX = -ny * 0.35;
    }
  });

  const endDrag = () => {
    isDragging = false;
  };
  aboutCanvas.addEventListener("pointerup", endDrag);
  aboutCanvas.addEventListener("pointercancel", endDrag);
  aboutCanvas.addEventListener("pointerleave", () => {
    isDragging = false;
    hoverTargetX = 0;
    hoverTargetY = 0;
  });

  const rotatePoint = ([x, y, z], ax, ay, az = 0) => {
    // Rotate around X
    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y1 = y * cosX - z * sinX;
    const z1 = y * sinX + z * cosX;

    // Rotate around Y
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x2 = x * cosY + z1 * sinY;
    const z2 = -x * sinY + z1 * cosY;

    if (!az) return [x2, y1, z2];
    const cosZ = Math.cos(az);
    const sinZ = Math.sin(az);
    return [x2 * cosZ - y1 * sinZ, x2 * sinZ + y1 * cosZ, z2];
  };

  const project = ([x, y, z], scale, cx, cy) => {
    const fov = 3.4;
    const depth = fov / (fov - z);
    return {
      x: cx + x * scale * depth,
      y: cy - y * scale * depth,
      z,
      depth,
    };
  };

  const drawFrame = () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.48;
    const scale = Math.min(width, height) * 0.29;

    const curRotX = rotX + hoverTargetX;
    const curRotY = rotY + hoverTargetY;

    // 1. Project outer geodesic sphere
    const projGeo = geoVerts.map((v) =>
      project(rotatePoint(v, curRotX, curRotY), scale, cx, cy)
    );

    // Draw geodesic edges sorted back-to-front
    const sortedEdges = geoEdges
      .map(([a, b]) => ({
        a: projGeo[a],
        b: projGeo[b],
        z: (projGeo[a].z + projGeo[b].z) * 0.5,
      }))
      .sort((e1, e2) => e1.z - e2.z);

    for (const edge of sortedEdges) {
      const t = Math.max(0, Math.min(1, (edge.z + 1) * 0.5));
      const alpha = 0.1 + t * 0.45;
      ctx.strokeStyle = isDark
        ? `rgba(167, 139, 250, ${alpha.toFixed(3)})`
        : `rgba(124, 58, 237, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 0.7 + t * 0.9;
      ctx.beginPath();
      ctx.moveTo(edge.a.x, edge.a.y);
      ctx.lineTo(edge.b.x, edge.b.y);
      ctx.stroke();
    }

    // 2. Inner faceted 3D core (counter-rotating)
    const coreScale = scale * 0.44;
    const coreRotated = coreVerts.map((v) =>
      rotatePoint(v, -curRotX * 1.3 + time * 0.35, -curRotY * 1.4 - time * 0.55, 0.25)
    );
    const coreProjected = coreRotated.map((v) => project(v, coreScale, cx, cy));
    const lightDir = normalize([0.55, 0.7, 0.85]);

    const sortedCoreFaces = coreFaces
      .map((face) => {
        const [i0, i1, i2] = face;
        const v0 = coreRotated[i0];
        const v1 = coreRotated[i1];
        const v2 = coreRotated[i2];
        const e1 = [v1[0] - v0[0], v1[1] - v0[1], v1[2] - v0[2]];
        const e2 = [v2[0] - v0[0], v2[1] - v0[1], v2[2] - v0[2]];
        const normal = normalize([
          e1[1] * e2[2] - e1[2] * e2[1],
          e1[2] * e2[0] - e1[0] * e2[2],
          e1[0] * e2[1] - e1[1] * e2[0],
        ]);
        const avgZ = (v0[2] + v1[2] + v2[2]) / 3;
        const diffuse = Math.max(0.15, normal[0] * lightDir[0] + normal[1] * lightDir[1] + normal[2] * lightDir[2]);
        return { face, avgZ, diffuse, normalZ: normal[2] };
      })
      .filter((f) => f.normalZ > -0.15)
      .sort((a, b) => a.avgZ - b.avgZ);

    for (const { face, diffuse } of sortedCoreFaces) {
      const p0 = coreProjected[face[0]];
      const p1 = coreProjected[face[1]];
      const p2 = coreProjected[face[2]];

      if (isDark) {
        const r = Math.round(110 + diffuse * 135);
        const g = Math.round(80 + diffuse * 95);
        const b = Math.round(210 + diffuse * 45);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.78)`;
        ctx.strokeStyle = `rgba(245, 158, 11, ${(0.25 + diffuse * 0.45).toFixed(2)})`;
      } else {
        const r = Math.round(88 + diffuse * 85);
        const g = Math.round(45 + diffuse * 55);
        const b = Math.round(195 + diffuse * 60);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.82)`;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.35 + diffuse * 0.45).toFixed(2)})`;
      }

      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 3. Geodesic glowing vertices
    const sortedVerts = [...projGeo].sort((a, b) => a.z - b.z);
    for (const v of sortedVerts) {
      const t = Math.max(0, Math.min(1, (v.z + 1) * 0.5));
      const radius = 1.3 + t * 2.2;
      ctx.fillStyle = isDark
        ? t > 0.65
          ? `rgba(245, 158, 11, ${(0.45 + t * 0.55).toFixed(2)})`
          : `rgba(241, 245, 249, ${(0.25 + t * 0.65).toFixed(2)})`
        : t > 0.65
          ? `rgba(124, 58, 237, ${(0.5 + t * 0.5).toFixed(2)})`
          : `rgba(11, 29, 58, ${(0.25 + t * 0.6).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(v.x, v.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Orbiting 3D ring particles
    for (const node of ringNodes) {
      const a = node.angle + time * node.speed;
      const local = [Math.cos(a) * node.radius, 0, Math.sin(a) * node.radius];
      const tilted = rotatePoint(local, node.tiltX + curRotX * 0.4, curRotY * 0.4, node.tiltZ);
      const p = project(tilted, scale, cx, cy);
      const t = Math.max(0, Math.min(1, (p.z + 1.2) * 0.42));
      ctx.fillStyle = isDark
        ? `rgba(245, 158, 11, ${(0.25 + t * 0.75).toFixed(2)})`
        : `rgba(124, 58, 237, ${(0.25 + t * 0.7).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, node.size * (0.65 + t * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let rafId = 0;
  const tick = () => {
    if (!isVisible) {
      rafId = 0;
      return;
    }

    if (!isDragging) {
      rotX += velX;
      rotY += velY;
      velX *= 0.94;
      velY *= 0.94;
      if (!prefersReducedMotion) {
        rotY += 0.0055;
        rotX += Math.sin(time * 0.6) * 0.0012;
        time += 0.016;
      }
    }

    drawFrame();
    rafId = window.requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!rafId && isVisible) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(aboutCanvas);
  }

  drawFrame();
  startLoop();
}

