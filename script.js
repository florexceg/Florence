
(() => {
    "use strict";

    const $ = s => document.querySelector(s);
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const clamp = (v, min, max) =>
        Math.max(min, Math.min(max, v));

    $("#yr").textContent = new Date().getFullYear();

    /* =====================================
       BACKGROUND STARS AND PARTICLES
    ===================================== */

    const sc = $("#stars");
    const fc = $("#fx");

    const sx = sc.getContext("2d");
    const fx = fc.getContext("2d");

    const colors = [
        "#8B7BFF",
        "#38D9FF",
        "#FFC76B",
        "#FF7AD9",
        "#ffffff"
    ];

    const parts = [];

    let W = 0;
    let H = 0;

    let mx = 0;
    let my = 0;

    let targetX = 0;
    let targetY = 0;

    let motionActive = false;

    const stars = Array.from({ length: 260 }, () => ({
        x: Math.random(),
        y: Math.random(),
        z: Math.random() * 0.9 + 0.1,
        p: Math.random() * 6
    }));

    function fit() {

        W = window.innerWidth;
        H = window.innerHeight;

        sc.width = fc.width = W;
        sc.height = fc.height = H;

    }

    window.addEventListener("resize", fit);

    fit();

    /* Desktop mouse movement */

    window.addEventListener("pointermove", e => {

        if (
            !motionActive &&
            !RM &&
            e.pointerType === "mouse"
        ) {

            targetX = e.clientX / W - 0.5;
            targetY = e.clientY / H - 0.5;

        }

    });

    function spark(x, y, n = 16, color) {

        if (RM) return;

        for (let i = 0; i < Math.ceil(n * 0.35); i++) {

            const a = Math.random() * Math.PI * 2;
            const v = 0.4 + Math.random() * 1.8;

            parts.push({
                x,
                y,
                vx: Math.cos(a) * v,
                vy: Math.sin(a) * v,
                l: 1,
                c: color || colors[
                    Math.floor(Math.random() * colors.length)
                ]
            });

        }

    }

    window.addEventListener("pointerdown", e => {

        spark(e.clientX, e.clientY);

    });

    function drawSky(t) {

        mx += (targetX - mx) * 0.08;
        my += (targetY - my) * 0.08;

        sx.clearRect(0, 0, W, H);

        stars.forEach(s => {

            const strength = 110;

            const x =
                ((s.x * W - mx * strength * s.z) % W + W) % W;

            const y =
                ((s.y * H - my * strength * s.z) % H + H) % H;

            sx.globalAlpha = RM
                ? 0.75
                : 0.35 + 0.65 * Math.abs(
                    Math.sin(t * 0.001 * s.z + s.p)
                );

            sx.fillStyle =
                s.z > 0.8 ? "#BFD4FF" : "#ffffff";

            sx.beginPath();

            sx.arc(
                x,
                y,
                s.z * 1.3,
                0,
                Math.PI * 2
            );

            sx.fill();

        });

        fx.clearRect(0, 0, W, H);

        fx.globalCompositeOperation = "lighter";

        for (let i = parts.length - 1; i >= 0; i--) {

            const q = parts[i];

            q.x += q.vx;
            q.y += q.vy;

            if (!q.f) {

                q.vy += 0.08;
                q.vx *= 0.98;

            }

            q.l -= q.f ? 0.02 : 0.03;

            if (q.l <= 0) {

                parts.splice(i, 1);
                continue;

            }

            fx.globalAlpha = Math.min(0.75, q.l * 0.75);

            fx.fillStyle = q.c;

            fx.beginPath();

            fx.arc(
                q.x,
                q.y,
                1.6 * Math.min(1, q.l) + 0.4,
                0,
                Math.PI * 2
            );

            fx.fill();

        }

        requestAnimationFrame(drawSky);

    }

    requestAnimationFrame(drawSky);

    /* =====================================
       PROJECT DATABASE
    ===================================== */

    const state = (v, w, e) => {

        if (v >= e) {
            return ["EMERGENCY", "#FF4FA3"];
        }

        if (v >= w) {
            return ["WARNING", "#8B7BFF"];
        }

        return ["SAFE", "#38D9FF"];

    };

    const projects = [

        {
            n: "SmartRoom",

            s: "IoT monitoring and security",

            t: "ESP32 prototype",

            d: "An ESP32 room monitor that combines environmental sensing, cloud messaging and a live web dashboard.",

            f: [
                "MQ-2 smoke monitoring",
                "IR intrusion detection",
                "LDR light monitoring",
                "Normal, Meeting and Vacation modes",
                "Time-dependent automation",
                "Remote mode control",
                "Real-time MQTT telemetry",
                "Visual and audible browser alerts",
                "Sensor activity visualisation",
                "Device connectivity monitoring"
            ],

            k: [
                "ESP32",
                "MQTT",
                "EMQX Cloud",
                "HTML",
                "CSS",
                "JavaScript",
                "MQTT.js"
            ],

            g: "https://github.com/florexceg/SmartRoom"
        },

        {
            n: "ZoneGuard",

            s: "BLE zone monitoring",

            t: "ESP32 prototype",

            d: "A multi-zone monitoring prototype that uses Bluetooth Low Energy and MQTT to report zone events and occupancy status.",

            f: [
                "ESP32 monitoring nodes",
                "BLE communication",
                "MQTT event transmission",
                "Node-RED event processing",
                "SAFE, WARNING and EMERGENCY states"
            ],

            k: [
                "ESP32",
                "BLE",
                "MQTT",
                "Node-RED"
            ],

            g: "https://github.com/florexceg/ZoneGuard-Iot",

            demo: {

                h: "Try the rule-based classifier",

                c: [
                    ["Zone event level", 0, 100, 10]
                ],

                fn: v => state(v[0], 40, 75)

            }
        },

        {
            n: "Transformer Monitor",

            s: "Fire hazard detection",

            t: "Educational prototype",

            d: "An embedded prototype that looks for early signs of abnormal electrical and environmental conditions relevant to transformer safety.",

            f: [
                "INA219 current monitoring",
                "MQ-2 smoke detection",
                "10K NTC temperature sensing",
                "Multi-sensor data acquisition",
                "Rule-based hazard identification",
                "Low-voltage experimental load"
            ],

            k: [
                "ESP32",
                "Embedded C",
                "INA219",
                "MQ-2",
                "NTC",
                "I2C"
            ],

            g: "https://github.com/florexceg/Transformer-Monitoring-IoT",

            demo: {

                h: "Try a multi-sensor rule",

                c: [
                    ["Temperature", 20, 120, 35, "°C"],
                    ["Smoke level", 0, 100, 5, "%"]
                ],

                fn: v => state(
                    Math.max(v[0] - 20, v[1]),
                    55,
                    80
                )

            }
        },

        {
            n: "Azure VM and NSG",

            s: "Cloud infrastructure",

            t: "Cloud project",

            d: "Deploying virtual machines on Microsoft Azure and controlling who can reach them with network security rules.",

            f: [
                "Azure virtual machine deployment",
                "Network Security Group configuration",
                "Inbound and outbound traffic management",
                "Cloud infrastructure management"
            ],

            k: [
                "Microsoft Azure",
                "Virtual Machines",
                "NSG",
                "Cloud networking"
            ]
        },

        {
            n: "Digital Nose",

            s: "Scent classification",

            t: "Planned",

            plan: true,

            d: "Electronic sensing plus machine learning to recognise and classify scent patterns. Currently in planning and early development.",

            f: [
                "Air quality monitoring",
                "Food aroma classification",
                "Scent matching",
                "Digital scent library",
                "Data collection mode",
                "ML-based classification",
                "App-based interaction"
            ],

            k: [
                "ESP32",
                "BME688",
                "SGP41",
                "ENS160",
                "SHT45",
                "Python",
                "Machine learning"
            ]
        }

    ];

    /* =====================================
       RENDER PROJECT CONTENT
    ===================================== */

    function demoHTML(p) {

        if (!p.demo) return "";

        return `
            <div class="demo">

                <h4>${p.demo.h} (illustrative)</h4>

                ${p.demo.c.map(c => `
                    <label>
                        ${c[0]}
                        <span class="vv"></span>
                    </label>

                    <input
                        type="range"
                        min="${c[1]}"
                        max="${c[2]}"
                        value="${c[3]}"
                        aria-label="${c[0]}"
                    >
                `).join("")}

                <span class="state"></span>

            </div>
        `;

    }

    function renderProject(p, root) {

        root.innerHTML = `

            <span class="tag ${p.plan ? "plan" : ""}">
                ${p.t}
            </span>

            <h3>${p.n}</h3>

            <p>${p.d}</p>

            <ul>
                ${p.f.map(x => `<li>${x}</li>`).join("")}
            </ul>

            <div class="chips">
                ${p.k.map(x => `<span>${x}</span>`).join("")}
            </div>

            ${p.g ? `
                <a
                    class="link"
                    href="${p.g}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View on GitHub
                </a>
            ` : ""}

            ${demoHTML(p)}

        `;

        if (p.demo) {

            const inputs = [
                ...root.querySelectorAll("input")
            ];

            const values = root.querySelectorAll(".vv");

            const result = root.querySelector(".state");

            function update() {

                const [label, color] = p.demo.fn(
                    inputs.map(x => Number(x.value))
                );

                inputs.forEach((input, i) => {

                    values[i].textContent =
                        input.value + (p.demo.c[i][4] || "");

                });

                result.textContent = label;
                result.style.background = color;

            }

            inputs.forEach(input => {

                input.addEventListener("input", update);

            });

            update();

        }

    }

    /* =====================================
       PROJECT TABS
    ===================================== */

    const tabs = $("#tabs");
    const panel = $("#panel");

    tabs.innerHTML = "";

    projects.forEach((project, index) => {

        const button = document.createElement("button");

        button.className = "tab";
        button.type = "button";
        button.setAttribute("role", "tab");

        button.innerHTML = `

            ${project.n}

            <small>${project.s}</small>

        `;

        button.onclick = () => {

            tabs.querySelectorAll(".tab").forEach((b, i) => {

                b.setAttribute(
                    "aria-selected",
                    String(i === index)
                );

            });

            renderProject(project, panel);

            panel.style.animation = "none";

            void panel.offsetWidth;

            panel.style.animation = "";

        };

        tabs.appendChild(button);

    });

    if (tabs.firstElementChild) {

        tabs.firstElementChild.click();

    }

    /* =====================================
       PLANETARY SYSTEM
    ===================================== */

    const space = $("#space");
    const core = $("#core");

    const windows = {};

    let zIndex = 10;

    space.querySelectorAll(".planet, .ring").forEach(el => {

        el.remove();

    });

    /* =====================================
       DRAGGABLE PROJECT WINDOWS
    ===================================== */

    function bringToFront(element) {

        element.style.zIndex = ++zIndex;

    }

    function openWindow(key, title, content, x, y) {

        if (windows[key]) {

            bringToFront(windows[key]);
            return;

        }

        const win = document.createElement("div");

        win.className = "win";

        win.innerHTML = `

            <div class="bar">

                <b></b>

                <span>UPLINK · ${title}</span>

                <button
                    type="button"
                    aria-label="Close ${title}"
                >
                    Close
                </button>

            </div>

            <div class="body"></div>

        `;

        space.appendChild(win);

        content(win.querySelector(".body"));

        const maxX = Math.max(
            8,
            space.clientWidth - win.offsetWidth - 8
        );

        const maxY = Math.max(
            8,
            space.clientHeight - win.offsetHeight - 8
        );

        win.style.left = clamp(x, 8, maxX) + "px";
        win.style.top = clamp(y, 8, maxY) + "px";

        bringToFront(win);

        windows[key] = win;

        win.querySelector("button").onclick = e => {

            e.stopPropagation();

            const rect = win.getBoundingClientRect();

            spark(
                rect.left + rect.width / 2,
                rect.top + 20,
                24
            );

            win.remove();

            delete windows[key];

        };

        const bar = win.querySelector(".bar");

        bar.addEventListener("pointerdown", e => {

            bringToFront(win);

            if (e.target.closest("button")) return;

            const rect = win.getBoundingClientRect();
            const bounds = space.getBoundingClientRect();

            const offsetX = e.clientX - rect.left;
            const offsetY = e.clientY - rect.top;

            bar.setPointerCapture(e.pointerId);

            bar.onpointermove = m => {

                win.style.left = clamp(
                    m.clientX - bounds.left - offsetX,
                    0,
                    Math.max(
                        0,
                        space.clientWidth - win.offsetWidth
                    )
                ) + "px";

                win.style.top = clamp(
                    m.clientY - bounds.top - offsetY,
                    0,
                    Math.max(
                        0,
                        space.clientHeight - win.offsetHeight
                    )
                ) + "px";

            };

            bar.onpointerup = () => {

                bar.onpointermove = null;

            };

            bar.onpointercancel = () => {

                bar.onpointermove = null;

            };

        });

    }

    /* =====================================
       CENTRAL PLANET PROFILE
    ===================================== */

    function renderProfile(root) {

        root.innerHTML = `

            <span class="tag">
                ECE undergraduate · Chennai
            </span>

            <h3>Florence Bridget George</h3>

            <p>Hardware, software and intelligence.</p>

            <dl class="facts">

                <div>
                    <dt>Studying</dt>
                    <dd>
                        B.E. ECE, S.A. Engineering College
                    </dd>
                </div>

                <div>
                    <dt>Graduating</dt>
                    <dd>2028 · CGPA 8.31</dd>
                </div>

                <div>
                    <dt>Open to</dt>
                    <dd>
                        IoT, ML and data internships
                    </dd>
                </div>

            </dl>

            <a
                class="link"
                href="https://github.com/florexceg"
                target="_blank"
                rel="noopener"
            >
                GitHub
            </a>

            ·

            <a
                class="link"
                href="https://www.linkedin.com/in/florence-george-223737333/"
                target="_blank"
                rel="noopener"
            >
                LinkedIn
            </a>

            <br>

            <a
                class="link"
                href="./resume.pdf"
                download
            >
                Download Resume
            </a>

        `;

    }

    core.onclick = () => {

        const rect = core.getBoundingClientRect();

        spark(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            40
        );

        openWindow(
            "profile",
            "PROFILE",
            renderProfile,
            16,
            16
        );

    };

    /* =====================================
       FIVE PROJECT SATELLITES
    ===================================== */

    const satelliteData = [

        [0, "MQ-2", "#8B7BFF", 0.55, 0.4, 0.004],

        [1, "BLE", "#38D9FF", 0.70, 2.2, 0.003],

        [2, "NTC", "#FFC76B", 0.85, 4.1, 0.0026],

        [3, "NSG", "#4C8DFF", 1.00, 5.4, 0.002],

        [4, "BME", "#FF7AD9", 0.62, 3.3, 0.0034]

    ];

    const satellites = satelliteData.map(data => {

        const [index, label, color, radius, angle, speed] = data;

        const element = document.createElement("button");

        element.className = "planet";
        element.type = "button";

        element.style.setProperty("--c", color);

        element.setAttribute(
            "aria-label",
            `Open ${projects[index].n}`
        );

        element.innerHTML = `

            <svg
                viewBox="0 0 72 44"
                width="72"
                height="44"
                aria-hidden="true"
            >

                <rect
                    x="29"
                    y="12"
                    width="14"
                    height="22"
                    rx="3"
                    fill="currentColor"
                />

                <rect
                    x="2"
                    y="14"
                    width="23"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                />

                <rect
                    x="47"
                    y="14"
                    width="23"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                />

                <path
                    d="M10 14v18M18 14v18M55 14v18M62 14v18M25 23h4M43 23h4M36 12V5"
                    stroke="currentColor"
                    stroke-width="1.5"
                />

                <circle
                    cx="36"
                    cy="4"
                    r="3"
                    fill="currentColor"
                />

            </svg>

            <span>

                ${projects[index].n}

                <em>${label}</em>

            </span>

        `;

        space.appendChild(element);

        const satellite = {

            index,
            element,
            radius,
            angle,
            speed,
            color,

            x: 0,
            y: 0,

            hovering: false

        };

        element.addEventListener("pointerenter", e => {

            if (e.pointerType === "mouse") {
                satellite.hovering = true;
            }

        });

        element.addEventListener("pointerleave", () => {

            satellite.hovering = false;

        });

        element.onclick = () => {

            const rect = element.getBoundingClientRect();

            spark(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2,
                30,
                color
            );

            openWindow(
                "project-" + index,
                projects[index].n,
                root => renderProject(projects[index], root),
                satellite.x - 130,
                satellite.y + 70
            );

        };

        return satellite;

    });

    /* =====================================
       ORBITAL RINGS
    ===================================== */

    const rings = satellites.map(satellite => {

        const ring = document.createElement("div");

        ring.className = "ring";

        ring.dataset.radius = satellite.radius;

        space.prepend(ring);

        return ring;

    });

    /* =====================================
       ORIGINAL AUTOMATIC ORBIT

       No gyroscope data is used here.
       Phone tilt cannot move the planets.
    ===================================== */

    let previousTime = 0;
    let lastParticle = 0;

    function orbit(t) {

        const w = space.clientWidth;
        const h = space.clientHeight;

        const mobile = window.innerWidth <= 768;

        const rx = Math.max(
            0,
            w / 2 - (mobile ? 45 : 70)
        );

        const ry = Math.max(
            0,
            h / 2 - (mobile ? 70 : 85)
        );

        const dt = previousTime
            ? Math.min((t - previousTime) / 16.67, 3)
            : 1;

        previousTime = t;

        rings.forEach(ring => {

            const factor = Number(ring.dataset.radius);

            ring.style.width = rx * 2 * factor + "px";
            ring.style.height = ry * 2 * factor + "px";

        });

        satellites.forEach(s => {

            if (!s.hovering && !RM) {

                s.angle += s.speed * 0.25 * dt;

            }

            const elementWidth = s.element.offsetWidth;
            const elementHeight = s.element.offsetHeight;

            s.x =
                w / 2 +
                Math.cos(s.angle) * rx * s.radius -
                elementWidth / 2;

            s.y =
                h / 2 +
                Math.sin(s.angle) * ry * s.radius -
                elementHeight / 2;

            s.element.style.transform =
                `translate(${s.x}px, ${s.y}px)`;

        });

        /* Decorative satellite transmission particles */

        if (
            t - lastParticle > 1300 &&
            !RM &&
            !document.hidden
        ) {

            lastParticle = t;

            const s = satellites[
                Math.floor(Math.random() * satellites.length)
            ];

            const rect = space.getBoundingClientRect();

            const x = rect.left + s.x + 36;
            const y = rect.top + s.y + 22;

            const cx = rect.left + w / 2;
            const cy = rect.top + h / 2;

            for (let i = 0; i < 4; i++) {

                parts.push({

                    x: x + Math.random() * 8,

                    y: y + Math.random() * 8,

                    vx: (cx - x) / 55,

                    vy: (cy - y) / 55,

                    l: 1.3 - i * 0.12,

                    f: true,

                    c: s.color

                });

            }

        }

        requestAnimationFrame(orbit);

    }

    requestAnimationFrame(orbit);

    /* =====================================
       ESCAPE TO CLOSE PROJECT WINDOWS
    ===================================== */

    window.addEventListener("keydown", e => {

        if (e.key !== "Escape") return;

        const keys = Object.keys(windows).sort((a, b) => {

            return Number(windows[b].style.zIndex) -
                   Number(windows[a].style.zIndex);

        });

        if (keys.length) {

            windows[keys[0]]
                .querySelector(".bar button")
                .click();

        }

    });

    /* =====================================
       PHONE GYROSCOPE

       BACKGROUND STARFIELD ONLY
    ===================================== */

    let baseBeta = null;
    let baseGamma = null;

    let sensorTimer = null;

    const angleDifference = (a, b) => {

        return ((a - b + 540) % 360) - 180;

    };

    let controls = $("#motionControls");

    if (!controls) {

        controls = document.createElement("div");

        controls.id = "motionControls";
        controls.className = "motion-controls";

        controls.innerHTML = `

            <button
                class="motion-btn"
                id="enableMotion"
                type="button"
            >
                ✦ Enable Sky Motion
            </button>

            <button
                class="motion-btn"
                id="disableMotion"
                type="button"
                hidden
            >
                Disable Motion
            </button>

            <span
                class="motion-status"
                id="motionStatus"
                aria-live="polite"
            >
                Tilt your phone to move the background sky.
            </span>

        `;

        $(".lead").after(controls);

    }

    const enableButton = $("#enableMotion");
    const disableButton = $("#disableMotion");
    const motionStatus = $("#motionStatus");

    controls.style.display = "none";

    if (
        navigator.maxTouchPoints > 0 &&
        "DeviceOrientationEvent" in window &&
        !RM
    ) {

        controls.classList.add("visible");

        controls.style.display = "flex";

    }

    function recenter() {

        baseBeta = null;
        baseGamma = null;

        targetX = 0;
        targetY = 0;

    }

    function readOrientation(e) {

        if (!motionActive) return;

        if (
            !Number.isFinite(e.beta) ||
            !Number.isFinite(e.gamma)
        ) {

            return;

        }

        clearTimeout(sensorTimer);

        if (baseBeta === null) {

            baseBeta = e.beta;
            baseGamma = e.gamma;

        }

        const x =
            angleDifference(e.gamma, baseGamma) / 30;

        const y =
            angleDifference(e.beta, baseBeta) / 30;

        const screenAngle =
            window.screen.orientation?.angle ??
            window.orientation ??
            0;

        const radians = screenAngle * Math.PI / 180;

        targetX = clamp(
            x * Math.cos(radians) +
            y * Math.sin(radians),
            -1,
            1
        );

        targetY = clamp(
            -x * Math.sin(radians) +
            y * Math.cos(radians),
            -1,
            1
        );

        motionStatus.textContent =
            "Sky motion active";

    }

    function stopMotion() {

        motionActive = false;

        clearTimeout(sensorTimer);

        window.removeEventListener(
            "deviceorientation",
            readOrientation
        );

        recenter();

        enableButton.textContent =
            "✦ Enable Sky Motion";

        disableButton.hidden = true;

        motionStatus.textContent =
            "Sky motion disabled";

    }

    enableButton.onclick = async () => {

        if (motionActive) {

            recenter();

            motionStatus.textContent = "Sky recentered";

            return;

        }

        if (!window.isSecureContext) {

            motionStatus.textContent =
                "HTTPS hosting required";

            return;

        }

        if (!("DeviceOrientationEvent" in window)) {

            motionStatus.textContent =
                "Motion sensor unavailable";

            return;

        }

        enableButton.disabled = true;

        try {

            if (
                typeof DeviceOrientationEvent.requestPermission
                === "function"
            ) {

                const permission =
                    await DeviceOrientationEvent.requestPermission();

                if (permission !== "granted") {

                    motionStatus.textContent =
                        "Motion permission denied";

                    return;

                }

            }

            motionActive = true;

            recenter();

            window.addEventListener(
                "deviceorientation",
                readOrientation,
                { passive: true }
            );

            enableButton.textContent =
                "✦ Recenter Sky";

            disableButton.hidden = false;

            motionStatus.textContent =
                "Waiting for motion sensor";

            sensorTimer = setTimeout(() => {

                stopMotion();

                motionStatus.textContent =
                    "No sensor data. Check browser permissions.";

            }, 5000);

        } catch (error) {

            stopMotion();

            motionStatus.textContent =
                "Unable to enable sky motion";

            console.error(error);

        } finally {

            enableButton.disabled = false;

        }

    };

    disableButton.onclick = stopMotion;

    window.addEventListener(
        "orientationchange",
        recenter
    );

    window.addEventListener(
        "pagehide",
        stopMotion
    );

})();
