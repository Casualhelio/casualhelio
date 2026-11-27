/* Nest Group New Year Party invitation: behaviour. Event details are in details.js. */
(() => {
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const enc = encodeURIComponent;
  const SVG = "http://www.w3.org/2000/svg";

  /* ---------- content ---------- */
  const params = new URLSearchParams(location.search);
  const named = (params.get("to") || params.get("guest") || "").trim().slice(0, 60);
  const guest = named || INVITE.defaultGuest;
  const start = new Date(INVITE.start);
  const fields = {
    ...INVITE,
    date: start.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    time: "Doors open at " + start.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  };
  $$("[data-f]").forEach(el => { if (fields[el.dataset.f] != null) el.textContent = fields[el.dataset.f]; });
  $("#guest").textContent = guest;
  $("#envFor").textContent = named ? "For " + named : "For you";
  if (named) document.title = `${INVITE.host} ${INVITE.title} · Invitation for ${named}`;

  const list = $("#program");
  INVITE.program.forEach(([time, name, note]) => {
    const li = document.createElement("li");
    li.dataset.r = "";
    const t = document.createElement("time"); t.textContent = time;
    const dot = document.createElement("i");
    const body = document.createElement("div");
    const strong = document.createElement("strong"); strong.className = "caps"; strong.textContent = name;
    body.append(strong);
    if (note) { const span = document.createElement("span"); span.textContent = note; body.append(span); }
    li.append(t, dot, body);
    list.append(li);
  });

  $("#maps").href = INVITE.mapsUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    enc([INVITE.venueName, INVITE.venuePlace, INVITE.venueAddress].filter(Boolean).join(", "));

  const eventName = `${INVITE.host} ${INVITE.title}`;
  const reply = answer => INVITE.rsvpUrl ||
    `mailto:${INVITE.rsvpEmail}?subject=${enc("RSVP · " + eventName)}&body=${enc(`${guest} ${answer} the ${eventName} on ${fields.date}.`)}`;
  // The RSVP section only appears once there is somewhere for replies to go.
  if (INVITE.rsvpUrl || INVITE.rsvpEmail) {
    $("#rsvp").hidden = false;
    $("#rsvpByLine").hidden = !INVITE.rsvpBy;
    $("#yes").href = reply("will attend");
    $("#no").href = reply("is unable to attend");
  }

  /* ---------- ornaments: rays on the envelope flaps ---------- */
  const line = (x1, y1, x2, y2) => {
    const l = document.createElementNS(SVG, "line");
    l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2);
    return l;
  };
  $$(".flap .rays").forEach(g => {
    const side = g.dataset.to;
    for (let k = 0; k <= 10; k++) {
      const p = 10 + k * 8;
      const [tx, ty] = side === "top" ? [p, 0] : side === "bottom" ? [p, 100] : side === "left" ? [0, p] : [100, p];
      const a = 0.36, b = k % 2 ? 0.7 : 0.88;
      g.append(line(50 + (tx - 50) * a, 50 + (ty - 50) * a, 50 + (tx - 50) * b, 50 + (ty - 50) * b));
    }
  });

  /* ---------- long names ---------- */
  // A long name is made a little smaller so it stays on one line, instead of being cut
  // in the middle of a word. Only if it still cannot fit does it wrap (at a space).
  function fitName(el, smallest = 0.6) {
    el.style.fontSize = "";
    el.style.whiteSpace = "nowrap";
    const base = parseFloat(getComputedStyle(el).fontSize);
    let size = base;
    while (el.scrollWidth > el.clientWidth + 1 && size > base * smallest) {
      size -= 1;
      el.style.fontSize = size + "px";
    }
    if (el.scrollWidth > el.clientWidth + 1) { el.style.fontSize = ""; el.style.whiteSpace = ""; }
  }
  const fitNames = () => fitName($("#guest"));
  fitNames();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);
  addEventListener("resize", fitNames);

  /* ---------- stagger indexes ---------- */
  $$("[data-o]").forEach((el, i) => el.style.setProperty("--i", i));
  $$(".sec, .end").forEach(sec => $$("[data-r]", sec).forEach((el, i) => el.style.setProperty("--i", i)));

  /* ---------- sky: gold dust and fireworks ---------- */
  const cv = $("#sky"), ctx = cv.getContext("2d");
  const GOLDS = ["#fdf3cb", "#e9cf88", "#d8b566", "#ffffff", "#f3d27a"];
  let W = 0, H = 0, sparks = [], last = 0;
  const dust = Array.from({ length: 48 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.5 + Math.random() * 1.2,
    v: 0.00012 + Math.random() * 0.00028, p: Math.random() * 6.283, s: 0.4 + Math.random()
  }));
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduce) drawDust(0, 0);
  };
  function drawDust(t, k) {
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#e9cf88";
    for (const d of dust) {
      d.y -= d.v * k;
      if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); }
      ctx.globalAlpha = 0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.001 * d.s + d.p));
      ctx.beginPath();
      ctx.arc(d.x * W + Math.sin(t * 0.0003 + d.p) * 8, d.y * H, d.r, 0, 6.283);
      ctx.fill();
    }
  }
  function burst(x, y, count, power) {
    for (let n = 0; n < count; n++) {
      const a = Math.random() * 6.283;
      const sp = power * (Math.random() < 0.7 ? 0.82 + Math.random() * 0.18 : Math.random() * 0.8);
      sparks.push({
        x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 0, max: 55 + Math.random() * 50, w: 0.8 + Math.random() * 1.3,
        c: GOLDS[(Math.random() * GOLDS.length) | 0]
      });
    }
  }
  function frame(t) {
    const k = Math.min((t - last) / 16.67 || 1, 3);
    last = t;
    if (!document.hidden) {
      ctx.clearRect(0, 0, W, H);
      drawDust(t, k);
      if (sparks.length) {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (const s of sparks) {
          s.px = s.x; s.py = s.y;
          s.vx *= Math.pow(0.968, k); s.vy = s.vy * Math.pow(0.968, k) + 0.05 * k;
          s.x += s.vx * k; s.y += s.vy * k; s.life += k;
          const f = 1 - s.life / s.max;
          if (f <= 0) continue;
          ctx.globalAlpha = Math.pow(f, 1.4) * (f < 0.35 ? 0.5 + Math.random() * 0.5 : 1);
          ctx.strokeStyle = s.c; ctx.lineWidth = s.w;
          ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();
        }
        sparks = sparks.filter(s => s.life < s.max);
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  resize();
  addEventListener("resize", resize);
  if (!reduce) requestAnimationFrame(frame);

  /* ---------- music ---------- */
  // Browsers only allow sound after a tap, so the track starts from the tap on the seal.
  const soundBtn = $("#sound");
  let music = null, wantMusic = false, fading = 0;
  const syncSound = () => {
    const on = !!music && !music.paused;
    soundBtn.dataset.on = on;
    soundBtn.setAttribute("aria-label", on ? "Mute music" : "Play music");
  };
  function fadeTo(target, ms, then) {
    cancelAnimationFrame(fading);
    const from = music.volume, t0 = performance.now();
    const step = now => {
      const k = Math.min((now - t0) / ms, 1);
      music.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k < 1) fading = requestAnimationFrame(step); else if (then) then();
    };
    fading = requestAnimationFrame(step);
  }
  function playMusic() {
    if (!music) return;
    wantMusic = true;
    music.volume = 0;
    const started = music.play();
    if (started) started.then(() => fadeTo(INVITE.musicVolume, 1400)).catch(syncSound);
  }
  function stopMusic() {
    if (!music) return;
    wantMusic = false;
    fadeTo(0, 350, () => music.pause());
  }
  if (INVITE.music) {
    music = new Audio(INVITE.music);
    music.loop = true;
    music.preload = "auto";
    music.addEventListener("play", syncSound);
    music.addEventListener("pause", syncSound);
    soundBtn.hidden = false;
    soundBtn.addEventListener("click", () => (music.paused ? playMusic() : stopMusic()));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) music.pause();
      else if (wantMusic) music.play().catch(() => {});
    });
  }

  /* ---------- the opening ---------- */
  const opener = $("#opener");
  let opened = false;
  function open() {
    if (opened) return;
    opened = true;
    if (music) {
      const seek = () => { try { music.currentTime = INVITE.musicStart || 0; } catch (e) {} };
      if (music.readyState >= 1) seek(); else music.addEventListener("loadedmetadata", seek, { once: true });
      playMusic();
    }
    opener.classList.add("is-open");
    root.classList.add("opened");
    if (!reduce) {
      setTimeout(() => burst(W * 0.24, H * 0.24, 90, 7.2), 1200);
      setTimeout(() => burst(W * 0.78, H * 0.19, 100, 7.8), 1600);
      setTimeout(() => burst(W * 0.5, H * 0.34, 120, 8.4), 2050);
    }
    setTimeout(() => { opener.remove(); root.classList.remove("locked"); scrollTo(0, 0); }, reduce ? 450 : 2600);
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  opener.addEventListener("click", open);

  /* ---------- countdown ---------- */
  const clock = $("#clock");
  const cells = { d: $('[data-c="d"]'), h: $('[data-c="h"]'), m: $('[data-c="m"]'), s: $('[data-c="s"]') };
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    const left = start - Date.now();
    if (left <= 0) {
      const done = document.createElement("p");
      done.className = "clock-done";
      done.textContent = "The night is here";
      clock.replaceChildren(done);
      clearInterval(timer);
      return;
    }
    const s = Math.floor(left / 1000);
    cells.d.textContent = pad(Math.floor(s / 86400));
    cells.h.textContent = pad(Math.floor(s % 86400 / 3600));
    cells.m.textContent = pad(Math.floor(s % 3600 / 60));
    cells.s.textContent = pad(s % 60);
  }
  const timer = setInterval(tick, 1000);
  tick();

  /* ---------- add to calendar ---------- */
  const stamp = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  $("#ics").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + INVITE.host + "//Invitation//EN", "BEGIN:VEVENT",
      "UID:" + Date.now() + "@invitation", "DTSTAMP:" + stamp(new Date()),
      "DTSTART:" + stamp(start), "DTEND:" + stamp(new Date(INVITE.end)),
      "SUMMARY:" + eventName, "LOCATION:" + [INVITE.venueName, INVITE.venuePlace, INVITE.venueAddress].filter(Boolean).join(", ").replace(/,/g, "\\,"),
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = eventName.toLowerCase().replace(/\s+/g, "-") + ".ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  /* ---------- section reveals ---------- */
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: 0.22 });
  $$(".sec:not(.hero), .end").forEach(sec => io.observe(sec));
})();
