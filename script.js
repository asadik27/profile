const projects = ["cloudconsultancy.com"]; // Add real projects here; cards can be rendered from this central data array.
const technologies = ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "AI APIs", "OpenAI", "Claude", "Three.js", "React Three Fiber", "Framer Motion", "GSAP"];
const services = [
    ["01", "High-Converting Websites", "Modern, responsive websites with clear messaging, purposeful interaction and journeys designed to move visitors toward action."],
    ["02", "AI Customer Assistants", "Helpful AI interfaces that can answer questions, guide visitors and support customer conversations."],
    ["03", "AI-Powered Web Experiences", "Interactive digital experiences that combine strong frontend engineering with practical AI capabilities."],
    ["04", "Website Redesign & Optimization", "Sharper structure, clearer messaging and better interaction for an existing website that needs a stronger experience."]
];

const nav = document.getElementById("nav"),
    progress = document.querySelector(".progress");
window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", scrollY > 30);
    progress.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + "%"
}, { passive: true });

document.querySelectorAll(".reveal").forEach(el => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible") }), { threshold: .12 }).observe(el));

const techGrid = document.getElementById("techGrid");
technologies.forEach(t => {
    const d = document.createElement("div");
    d.className = "tech-item";
    d.textContent = t;
    techGrid.appendChild(d)
});
const growth = ["Visitor", "Attention", "Engagement", "Conversation", "Lead", "Customer"],
    gf = document.getElementById("growthFlow");
growth.forEach(x => {
    const d = document.createElement("div");
    d.className = "growth-node";
    d.textContent = x;
    gf.appendChild(d)
});

const serviceBtns = document.querySelectorAll(".service"),
    copy = document.querySelector(".service-copy");
serviceBtns.forEach((b, i) => b.addEventListener("click", () => {
    serviceBtns.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    copy.innerHTML = `<div class="service-num">${services[i][0]}</div><h3>${services[i][1]}</h3><p>${services[i][2]}</p><span>DISCOVER · DESIGN · BUILD</span>`
}));

// AI demo
const messages = document.getElementById("messages"),
    input = document.getElementById("chatInput");

function addMessage(text, cls) {
    const d = document.createElement("div");
    d.className = "msg " + cls;
    d.textContent = text;
    messages.appendChild(d);
    messages.scrollTop = messages.scrollHeight
}

function reply(q) {
    const s = q.toLowerCase();
    if (s.includes("service")) return "I can help with high-converting websites, AI customer assistants, AI-powered web experiences, and redesigns.";
    if (s.includes("process") || s.includes("work")) return "The process is Discover → Understand → Design → Build → Integrate AI → Launch → Improve.";
    if (s.includes("start") || s.includes("project")) return "Great. Use the project inquiry form below and share the goal, context, and your contact details.";
    return "This is a demo assistant. Try asking about services, the process, or starting a project.";
}

function ask(q) {
    if (!q) return;
    addMessage(q, "user-msg");
    const typing = document.createElement("div");
    typing.className = "msg ai-msg typing";
    typing.innerHTML = "<i></i><i></i><i></i>";
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
    setTimeout(() => {
        typing.remove();
        addMessage(reply(q), "ai-msg")
    }, 650)
}
document.getElementById("chatForm").addEventListener("submit", e => {
    e.preventDefault();
    ask(input.value.trim());
    input.value = ""
});
document.querySelectorAll(".quick button").forEach(b => b.addEventListener("click", () => ask(b.dataset.q)));

// Inquiry
let formStep = 0;
const steps = document.querySelectorAll(".form-step"),
    bar = document.querySelector(".form-progress span");
document.querySelectorAll(".choice-grid button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".choice-grid button").forEach(x => x.classList.remove("selected"));
    b.classList.add("selected")
}));
document.querySelectorAll(".next").forEach(b => b.addEventListener("click", () => {
    if (formStep < steps.length - 1) {
        steps[formStep].classList.remove("active");
        formStep++;
        steps[formStep].classList.add("active");
        bar.style.width = ((formStep + 1) / steps.length * 100) + "%"
    }
}));
document.getElementById("inquiryForm").addEventListener("submit", e => {
    e.preventDefault();
    const need = document.querySelector(".choice-grid button.selected") ? document.querySelector(".choice-grid button.selected").textContent : "Project inquiry";
    const body = `Hi Asad,%0D%0A%0D%0AI'd like to discuss a ${encodeURIComponent(need)}.%0D%0A%0D%0AGoal: ${encodeURIComponent(document.getElementById("goal").value)}%0D%0AName: ${encodeURIComponent(document.getElementById("name").value)}%0D%0AEmail: ${encodeURIComponent(document.getElementById("email").value)}%0D%0ACompany: ${encodeURIComponent(document.getElementById("company").value)}%0D%0AExisting website: ${encodeURIComponent(document.getElementById("site").value)}%0D%0AMessage: ${encodeURIComponent(document.getElementById("message").value)}`;
    location.href = `mailto:asadkhanik27@gmail.com?subject=New project inquiry&body=${body}`;
});

// Mobile menu
const menu = document.querySelector(".mobile-menu");
document.querySelector(".menu-btn").onclick = () => menu.classList.add("open");
document.querySelector(".close-menu").onclick = () => menu.classList.remove("open");
menu.querySelectorAll("a").forEach(a => a.onclick = () => menu.classList.remove("open"));

// Premium cursor + magnetic interaction
const dot = document.querySelector(".cursor-dot"),
    ring = document.querySelector(".cursor-ring");
let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;
addEventListener("mousemove", e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px"
});

function cursorLoop() {
    rx += (mx - rx) * .16;
    ry += (my - ry) * .16;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";
    requestAnimationFrame(cursorLoop)
}
cursorLoop();
document.querySelectorAll("a,button").forEach(el => {
    el.addEventListener("mouseenter", () => {
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.borderColor = "#86bcff99"
    });
    el.addEventListener("mouseleave", () => {
        ring.style.width = "35px";
        ring.style.height = "35px";
        ring.style.borderColor = "#82b8ff66"
    })
});
document.querySelectorAll(".magnetic").forEach(el => el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX-(r.left+r.width/2))*.12}px,${(e.clientY-(r.top+r.height/2))*.12}px)`
}));
document.querySelectorAll(".magnetic").forEach(el => el.addEventListener("mouseleave", () => el.style.transform = ""));

// Canvas 3D-like hero: lightweight, dependency-free particle field with pointer parallax.
const canvas = document.getElementById("scene"),
    ctx = canvas.getContext("2d");
let W, H, dpr, pts = [],
    px = 0,
    py = 0;

function resize() {
    dpr = Math.min(devicePixelRatio, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: 90 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .3 + Math.random() * .9, r: .5 + Math.random() * 1.6, v: (Math.random() - .5) * .15 }))
}
resize();
addEventListener("resize", resize);
addEventListener("mousemove", e => {
    px = (e.clientX / innerWidth - .5);
    py = (e.clientY / innerHeight - .5)
});

function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
        p.y += p.v;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        const x = p.x + px * 35 * p.z,
            y = p.y + py * 22 * p.z;
        ctx.beginPath();
        ctx.arc(x, y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125,184,255,${.18+.42*p.z})`;
        ctx.fill()
    }
    ctx.strokeStyle = "rgba(104,168,255,.055)";
    for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i],
                b = pts[j],
                ax = a.x + px * 35 * a.z,
                ay = a.y + py * 22 * a.z,
                bx = b.x + px * 35 * b.z,
                by = b.y + py * 22 * b.z,
                dx = ax - bx,
                dy = ay - by;
            if (dx * dx + dy * dy < 11500) {
                ctx.beginPath();
                ctx.moveTo(ax, ay);
                ctx.lineTo(bx, by);
                ctx.stroke()
            }
        }
    }
    requestAnimationFrame(draw)
}
draw();