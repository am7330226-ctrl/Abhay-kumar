// ABHAY KUMAR Portfolio Core Interactive Engine

document.addEventListener("DOMContentLoaded", () => {
  initCounters();
  initMobileMenu();
  initModals();
  initProjectFilters();
  initThreeJsHero();
  initBgShader();
});

/* ==========================================
   1. COUNTER ANIMATION FOR STATS METRICS
   ========================================== */
function initCounters() {
  const counters = document.querySelectorAll(".counter-num");
  
  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute("data-target"), 10) || 0;
        let count = 0;
        const duration = 1500; // ms
        const increment = Math.max(1, Math.ceil(target / (duration / 16)));

        const updateCount = () => {
          count += increment;
          if (count >= target) {
            counter.innerText = target;
          } else {
            counter.innerText = count;
            requestAnimationFrame(updateCount);
          }
        };

        updateCount();
        observerInstance.unobserve(counter);
      }
    });
  }, observerOptions);

  counters.forEach(c => observer.observe(c));
}

/* ==========================================
   2. MOBILE NAVIGATION MENU TOGGLE
   ========================================== */
function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");

  if (btn && menu) {
    btn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });

    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.add("hidden");
      });
    });
  }
}

/* ==========================================
   3. MODAL CONTROLS (Project & Contact)
   ========================================== */
const projectData = {
  chat_app: {
    title: "REAL-TIME CHAT APPLICATION",
    category: "REALTIME // WEBSOCKETS",
    tech: "React / Node.js / Socket.io / Tailwind",
    timeline: "2024",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    desc: "A full-duplex WebSocket messaging engine with live 'seen' & 'delivered' status indicators, room-based broadcasting, and transparent user engagement telemetry."
  },
  micromind: {
    title: "MICROMIND TASK ENGINE",
    category: "PRODUCTIVITY // WEB APP",
    tech: "JavaScript ES6 / Web Storage / Custom CSS",
    timeline: "2024",
    img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200&auto=format&fit=crop",
    desc: "Minimalist mental decluttering & micro-task management inbox. Engineered for high focus with keyboard-first shortcuts and local persistence."
  },
  ai_jarvis: {
    title: "AI-JARVIS WORKFLOW AUTOMATOR",
    category: "PYTHON // AI & AUTOMATION",
    tech: "Python / SpeechRecognition / OpenAI API",
    timeline: "2024",
    img: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=1200&auto=format&fit=crop",
    desc: "Intelligent desktop automation agent capable of executing system control, browser automation, and voice-assisted workflow operations."
  },
  fitmirror: {
    title: "FITMIRROR AI WORKOUT TRACKER",
    category: "REALTIME // AI VISION",
    tech: "React / TensorFlow.js / PoseNet / Canvas",
    timeline: "2024",
    img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
    desc: "Real-time pose estimation application using computer vision to give instant posture feedback and repetition counts during workouts."
  }
};

function initModals() {
  // Contact Modal
  const connectModal = document.getElementById("connect-modal");
  const openConnectBtns = [
    document.getElementById("open-connect-btn"),
    document.getElementById("hero-contact-btn")
  ];
  const closeConnectBtn = document.getElementById("close-connect-btn");
  const connectForm = document.getElementById("connect-form");
  const successState = document.getElementById("transmission-success");
  const errorState = document.getElementById("transmission-error");
  const transmitBtn = document.getElementById("transmit-btn");

  function openConnect() {
    if (connectModal) {
      connectModal.classList.remove("opacity-0", "pointer-events-none");
    }
  }

  function closeConnect() {
    if (connectModal) {
      connectModal.classList.add("opacity-0", "pointer-events-none");
    }
  }

  openConnectBtns.forEach(b => {
    if (b) b.addEventListener("click", openConnect);
  });

  if (closeConnectBtn) closeConnectBtn.addEventListener("click", closeConnect);
  if (connectModal) {
    connectModal.addEventListener("click", (e) => {
      if (e.target === connectModal) closeConnect();
    });
  }

  if (connectForm) {
    connectForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorState) errorState.classList.add("hidden");
      if (transmitBtn) {
        transmitBtn.disabled = true;
        transmitBtn.innerText = "SENDING...";
      }

      try {
        const response = await fetch(connectForm.action, {
          method: "POST",
          body: new FormData(connectForm),
          headers: { "Accept": "application/json" }
        });

        if (!response.ok) throw new Error("Form submission failed");

        connectForm.classList.add("hidden");
        if (successState) successState.classList.remove("hidden");
        setTimeout(() => {
          closeConnect();
          setTimeout(() => {
            connectForm.classList.remove("hidden");
            if (successState) successState.classList.add("hidden");
            connectForm.reset();
          }, 400);
        }, 2500);
      } catch (err) {
        if (errorState) errorState.classList.remove("hidden");
      } finally {
        if (transmitBtn) {
          transmitBtn.disabled = false;
          transmitBtn.innerText = "SEND MESSAGE";
        }
      }
    });
  }

  // Project Modal
  const projectModal = document.getElementById("project-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const closeModalBottomBtn = document.getElementById("modal-close-bottom-btn");

  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalTech = document.getElementById("modal-tech");
  const modalTimeline = document.getElementById("modal-timeline");
  const modalImg = document.getElementById("modal-img");
  const modalDesc = document.getElementById("modal-desc");

  function openProjectModal(projectId) {
    const data = projectData[projectId] || {
      title: "FEATURED PROJECT",
      category: "FULL STACK WEB DEVELOPMENT",
      tech: "HTML5 / CSS3 / JavaScript",
      timeline: "2024",
      img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      desc: "Full stack web application engineered with modern performance best practices and responsive interface aesthetics."
    };

    if (modalTitle) modalTitle.innerText = data.title;
    if (modalCategory) modalCategory.innerText = data.category;
    if (modalTech) modalTech.innerText = data.tech;
    if (modalTimeline) modalTimeline.innerText = data.timeline;
    if (modalImg) modalImg.src = data.img;
    if (modalDesc) modalDesc.innerText = data.desc;

    if (projectModal) {
      projectModal.classList.remove("opacity-0", "pointer-events-none");
    }
  }

  function closeProjectModal() {
    if (projectModal) {
      projectModal.classList.add("opacity-0", "pointer-events-none");
    }
  }

  document.querySelectorAll("[data-project-id]").forEach(item => {
    item.addEventListener("click", () => {
      const id = item.getAttribute("data-project-id");
      openProjectModal(id);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeProjectModal);
  if (closeModalBottomBtn) closeModalBottomBtn.addEventListener("click", closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }
}

/* ==========================================
   4. PROJECT FILTERING LOGIC
   ========================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach(b => {
        b.classList.remove("bg-tertiary", "text-tertiary-container", "border-tertiary");
        b.classList.add("border-outline-variant/30", "text-on-surface-variant");
      });

      btn.classList.add("bg-tertiary", "text-tertiary-container", "border-tertiary");
      btn.classList.remove("border-outline-variant/30", "text-on-surface-variant");

      projectItems.forEach(item => {
        const category = item.getAttribute("data-category") || "";
        if (filter === "all" || category.includes(filter)) {
          item.style.display = "flex";
          item.style.opacity = "1";
        } else {
          item.style.display = "none";
          item.style.opacity = "0";
        }
      });
    });
  });
}

/* ==========================================
   5. THREE.JS 3D HERO CANVAS (Floating Torus Knot)
   ========================================== */
function initThreeJsHero() {
  const container = document.getElementById("threejs-hero-container");
  if (!container || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 4.5;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Wireframe TorusKnot
  const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 128, 32);
  const material = new THREE.MeshBasicMaterial({
    color: 0xc9c6c5,
    wireframe: true,
    transparent: true,
    opacity: 0.4
  });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  // Outer Glowing Points Sphere
  const particlesGeo = new THREE.BufferGeometry();
  const count = 300;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 8;
  }
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({
    size: 0.03,
    color: 0xd0bcff,
    transparent: true,
    opacity: 0.7
  });
  const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particlesMesh);

  // Mouse Interactivity
  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    mesh.rotation.x += 0.003;
    mesh.rotation.y += 0.005;

    mesh.rotation.y += (mouseX - mesh.rotation.y) * 0.05;
    mesh.rotation.x += (mouseY - mesh.rotation.x) * 0.05;

    particlesMesh.rotation.y -= 0.001;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}

/* ==========================================
   6. BACKGROUND SUBTLE CANVAS SHADER
   ========================================== */
function initBgShader() {
  const canvas = document.getElementById("bg-shader-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height;
  let time = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  function draw() {
    time += 0.005;
    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createRadialGradient(
      width * 0.5 + Math.sin(time) * 100,
      height * 0.3 + Math.cos(time * 0.8) * 100,
      50,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.7
    );

    gradient.addColorStop(0, "rgba(208, 188, 255, 0.06)");
    gradient.addColorStop(0.5, "rgba(14, 0, 47, 0.03)");
    gradient.addColorStop(1, "rgba(20, 19, 19, 0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    requestAnimationFrame(draw);
  }
  draw();
}
