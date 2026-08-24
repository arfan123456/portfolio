// =========================================================
// ARFAN PORTFOLIO JAVASCRIPT
// Edit the project array below to add your own projects.
// =========================================================

const projects = [
  {
    title: "MERN School Management System",
    description:
      "A full-stack school management system with authentication, dashboard features and database integration.",
    image: "assets/school.png",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/arfan123456/SchoolResultManagementSystem",
    live: "https://example.com"
  },
  {
    title: "DFS and BFS Visualization",
    description:
      "A simple interactive web application for visualizing Breadth-First Search (BFS) and Depth-First Search (DFS) algorithms.",
    image: "assets/bfs_dfs.png",
    tags: ["Python"],
    github: "https://github.com/arfan123456/bfs_dfs_visualization",
    live: "#"
  },
  {
    title: "PhoneBay",
    description:
      "PhoneBay is a modern and user-friendly online mobile phone shopping website. The project is designed to provide users with an attractive interface for browsing and exploring different smartphones and related products.",
    image: "assets/phonebay.png",
    tags: ["HTML", "JavaScript", "CSS"],
    github: "https://github.com/arfan123456/PhoneBay",
    live: "#"
  },
  {
    title: "Computer Network Project",
    description:
      "A Cisco Packet Tracer network implementation using VLAN, ROAS, DHCP, OSPF, SSH and wireless networking.",
    image: "assets/cn.png",
    tags: ["Cisco", "VLAN", "OSPF", "DHCP"],
    github: "https://github.com/arfan123456/HotelManagementNetworking",
    live: "#"
  },
 {
  title: "Mini Compiler Front-End",
  description:
    "A C++ based compiler front-end implementing lexical analysis, symbol tables, infix-to-postfix conversion, three-address code generation, pattern recognition, and parse tree representation.",
  image: "assets/miniCompiler.png",
  tags: ["C++", "Compiler Design", "Lexical Analysis", "Data Structures"],
  github: "https://github.com/arfan123456/Mini-Compiler-Front-End",
  live: "#"
},
{
  title: "OS Memory Management Visualizer",
  description:
    "An interactive web-based Operating System simulator that visualizes paging, page replacement algorithms, and contiguous memory allocation with real-time memory states and performance analysis.",
  image: "assets/osMemory.png",
  tags: ["HTML", "CSS", "JavaScript", "GSAP"],
  github: "https://github.com/arfan123456/OS-Memory-Management-Visualizer",
  live: "https://arfan123456.github.io/OS-Memory-Management-Visualizer/"
},
{
  title: "ClinicSync",
  description:
    "A full-stack Doctor's Appointment Management System that streamlines clinic operations with dedicated portals for admins, doctors, and patients, including appointment booking, management, authentication, and patient interactions.",
  image: "assets/doctor.png",
  tags: ["React", "Node.js", "Express", "MongoDB"],
  github: "https://github.com/arfan123456/Clinic_Sync",
  live: "https://clinic-sync-q82n.vercel.app/"
},
{
  title: "Student Food Ordering System",
  description:
    "A C-based console application designed for students to order food, manage accounts, and receive BMI-based food suggestions, with additional fitness testing and admin order management features.",
  image: "assets/animation.png",
  tags: ["C", "Data Structures", "File Handling", "Console Application"],
  github: "https://github.com/arfan123456/student-food-ordering-system",
  live: "#"
}
];

const projectGrid = document.getElementById("projectGrid");
let revealObserver;

function renderProjects() {
  projectGrid.innerHTML = projects.map(project => `
    <article class="project-card reveal">
      <div class="project-image-box">
        <img
          src="${project.image}"
          alt="${project.title} screenshot"
          class="project-image"
          loading="lazy"
        />
      </div>

      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>

        <div class="tags">
          ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
        </div>

        <div class="project-links">
          <a href="${project.github}" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="${project.live}" target="_blank" rel="noreferrer">
            Live Demo ↗
          </a>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("#projectGrid .project-card").forEach((card, index) => {
    card.dataset.revealGroup = "projects";
    card.style.setProperty("--reveal-delay", `${index * 120}ms`);
  });

  observeRevealElements();
}

renderProjects();

// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ================= ACTIVE NAV =================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(item => item.classList.remove("active"));

        const active = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );

        if (active) active.classList.add("active");
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach(section => sectionObserver.observe(section));

// ================= SCROLL REVEAL =================

function observeRevealElements() {
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(el => {
    const group = el.dataset.revealGroup;
    const groupItems = group
      ? [...document.querySelectorAll(`[data-reveal-group="${group}"]`)]
      : [];

    if (group && !el.style.getPropertyValue("--reveal-delay")) {
      el.style.setProperty("--reveal-delay", `${groupItems.indexOf(el) * 120}ms`);
    }

    if (el.dataset.revealDelay) {
      el.style.setProperty("--reveal-delay", `${el.dataset.revealDelay}ms`);
    }

    revealObserver.observe(el);
  });
}

observeRevealElements();

// ================= NAVBAR SHADOW =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// ================= THEME =================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  themeBtn.textContent =
    document.body.classList.contains("light") ? "☀" : "☾";
});

// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const subject = document.getElementById("contactSubject").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  const emailBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message
  ].join("\n");

  formMessage.textContent = "Opening your email app...";
  window.location.href = `mailto:alihossenali26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

});

// ================= CURSOR GLOW =================

const cursorGlow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", event => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

// ================= YEAR =================

document.getElementById("year").textContent = new Date().getFullYear();
