/* Queenbox_view — static, no backend, no AI. All state lives in the browser.
   Sample scenes are hand-drawn inline SVG so the app works with no upload. */

(function () {
  "use strict";

  var NOTES_KEY = "queenbox-notes-v1";

  // --- Sample reels: hand-drawn SVG scenes (sepia, vintage) ---
  function svgScene(inner) {
    return '<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Scene illustration">' + inner + "</svg>";
  }

  var scenes = [
    {
      id: "garden",
      title: "The Old Garden",
      year: "Reel 1 · 1962",
      note: "Grandmother's garden, the summer the roses took over the fence.",
      svg: svgScene(
        '<rect width="800" height="500" fill="#c8a06a"/>' +
        '<rect y="320" width="800" height="180" fill="#7a6a3f"/>' +
        '<circle cx="650" cy="90" r="55" fill="#e8c87a"/>' +
        '<path d="M0 340 Q200 280 400 330 T800 320 V500 H0 Z" fill="#5d5230"/>' +
        '<g fill="#a33d2e"><circle cx="150" cy="300" r="26"/><circle cx="230" cy="330" r="20"/><circle cx="330" cy="295" r="24"/><circle cx="470" cy="320" r="18"/></g>' +
        '<g stroke="#3f5a2e" stroke-width="6"><path d="M150 320 V250 M230 345 V280 M330 315 V245 M470 335 V275" fill="none"/></g>' +
        '<rect x="330" y="180" width="140" height="150" fill="#8a5a3b"/>' +
        '<path d="M320 180 L400 120 L480 180 Z" fill="#6e4530"/>' +
        '<rect x="380" y="250" width="40" height="80" fill="#3c2418"/>'
      ),
    },
    {
      id: "kitchen",
      title: "Grandmother's Kitchen",
      year: "Reel 2 · 1974",
      note: "Sunday soup. The radio was always on, and the kettle always nearly boiled.",
      svg: svgScene(
        '<rect width="800" height="500" fill="#b98d5f"/>' +
        '<rect y="330" width="800" height="170" fill="#6e4a2f"/>' +
        '<rect x="90" y="120" width="180" height="210" fill="#7a4a30"/>' +
        '<rect x="110" y="140" width="140" height="90" fill="#3c2418"/>' +
        '<rect x="110" y="245" width="140" height="70" fill="#5d3a24"/>' +
        '<circle cx="520" cy="200" r="70" fill="#8a2f24"/>' +
        '<circle cx="520" cy="200" r="45" fill="#c8a06a"/>' +
        '<path d="M520 130 V90 M590 200 H640" stroke="#3c2418" stroke-width="8"/>' +
        '<rect x="430" y="330" width="220" height="26" fill="#3c2418"/>' +
        '<ellipse cx="540" cy="300" rx="90" ry="26" fill="#d8c9a8"/>' +
        '<path d="M500 280 q10 -40 30 0 q10 -40 30 0" stroke="#8a8a7a" stroke-width="5" fill="none"/>'
      ),
    },
    {
      id: "station",
      title: "Winter Station",
      year: "Reel 3 · 1958",
      note: "The last train home, snow on the platform, everyone holding their breath.",
      svg: svgScene(
        '<rect width="800" height="500" fill="#9aa8b5"/>' +
        '<rect y="360" width="800" height="140" fill="#e8e2d2"/>' +
        '<rect x="120" y="150" width="560" height="210" fill="#4a3a3a"/>' +
        '<g fill="#c9a227"><rect x="160" y="190" width="70" height="60"/><rect x="260" y="190" width="70" height="60"/><rect x="360" y="190" width="70" height="60"/><rect x="460" y="190" width="70" height="60"/><rect x="560" y="190" width="70" height="60"/></g>' +
        '<rect x="100" y="130" width="600" height="30" fill="#2b1d16"/>' +
        '<circle cx="180" cy="420" r="60" fill="#2b1d16"/><circle cx="180" cy="420" r="18" fill="#e8e2d2"/>' +
        '<circle cx="620" cy="430" r="48" fill="#2b1d16"/><circle cx="620" cy="430" r="14" fill="#e8e2d2"/>' +
        '<g fill="#ffffff"><circle cx="100" cy="60" r="5"/><circle cx="300" cy="40" r="4"/><circle cx="500" cy="80" r="5"/><circle cx="700" cy="50" r="4"/><circle cx="420" cy="30" r="3"/></g>'
      ),
    },
  ];

  var current = 0;
  var boxOpen = true;

  var $ = function (id) { return document.getElementById(id); };
  var box = $("box"), lid = $("lid"), stage = $("stage"),
      layerBack = $("layerBack"), layerMid = $("layerMid"),
      caption = $("sceneCaption"), strip = $("reelStrip"),
      noteInput = $("noteInput"), noteTitle = $("noteSceneTitle"),
      savedMsg = $("savedMsg"), shareMsg = $("shareMsg");

  // --- Notes (localStorage, one per scene) ---
  function loadNotes() {
    try { return JSON.parse(localStorage.getItem(NOTES_KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveNotes(notes) {
    try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); } catch (e) { /* storage unavailable: notes just won't persist */ }
  }
  var notes = loadNotes();
  scenes.forEach(function (s) { if (!(s.id in notes)) notes[s.id] = s.note; });

  // --- Rendering ---
  function sceneArt(scene) {
    return scene.photo ? '<img src="' + scene.photo + '" alt="">' : scene.svg;
  }

  function render() {
    var scene = scenes[current];
    layerBack.innerHTML = sceneArt(scene);
    layerMid.innerHTML = sceneArt(scene);
    caption.innerHTML = "<small>" + escapeHtml(scene.year) + "</small>" + escapeHtml(scene.title);
    noteTitle.textContent = scene.title + " — " + scene.year;
    noteInput.value = notes[scene.id] || "";
    savedMsg.textContent = "";
    shareMsg.textContent = "";
    Array.prototype.forEach.call(strip.children, function (el, i) {
      el.classList.toggle("active", i === current);
    });
    try { history.replaceState(null, "", "#scene-" + (current + 1)); } catch (e) { /* file:// may restrict history */ }
  }

  function renderStrip() {
    strip.innerHTML = "";
    scenes.forEach(function (scene, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "reel" + (i === current ? " active" : "");
      b.innerHTML = '<span class="thumb">' + sceneArt(scene) + "</span>" +
        '<span class="rtitle">' + escapeHtml(scene.title) + "</span>" +
        '<span class="ryear">' + escapeHtml(scene.year) + "</span>";
      b.addEventListener("click", function () { current = i; render(); });
      strip.appendChild(b);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function go(delta) {
    current = (current + delta + scenes.length) % scenes.length;
    render();
  }

  // --- Box lid ---
  function setBox(open) {
    boxOpen = open;
    box.classList.toggle("closed", !open);
    $("toggleBtn").textContent = open ? "Close the box" : "Open the box";
  }
  $("toggleBtn").addEventListener("click", function () { setBox(!boxOpen); });
  lid.addEventListener("click", function () { setBox(!boxOpen); });

  // --- Navigation ---
  $("prevBtn").addEventListener("click", function () { go(-1); });
  $("nextBtn").addEventListener("click", function () { go(1); });
  document.addEventListener("keydown", function (e) {
    if (e.target === noteInput) return;
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });

  // --- Parallax depth: layers move at different speeds ---
  stage.addEventListener("mousemove", function (e) {
    var r = stage.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    layerBack.style.transform = "translate(" + x * 10 + "px," + y * 8 + "px) scale(1.08)";
    layerMid.style.transform = "translate(" + x * -14 + "px," + y * -10 + "px)";
  });
  stage.addEventListener("mouseleave", function () {
    layerBack.style.transform = "";
    layerMid.style.transform = "";
  });

  // --- Notes ---
  var saveTimer = null;
  noteInput.addEventListener("input", function () {
    var scene = scenes[current];
    notes[scene.id] = noteInput.value;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      saveNotes(notes);
      savedMsg.textContent = "Saved in this browser ✓";
    }, 400);
  });

  // --- Share link (scene number only; uploaded photos stay local) ---
  $("shareBtn").addEventListener("click", function () {
    var url = location.href.split("#")[0] + "#scene-" + (current + 1);
    function done() { shareMsg.textContent = "Link copied: " + url; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () { shareMsg.textContent = "Copy this link: " + url; });
    } else {
      shareMsg.textContent = "Copy this link: " + url;
    }
  });

  // --- Upload (file input + drag & drop, local only) ---
  function addPhoto(file) {
    if (!file || file.type.indexOf("image/") !== 0) {
      shareMsg.textContent = "That file is not an image — try a photo file.";
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var id = "upload-" + Date.now();
      scenes.push({ id: id, title: file.name.replace(/\.[^.]+$/, ""), year: "Your reel · just now", photo: reader.result, note: "" });
      notes[id] = "";
      current = scenes.length - 1;
      renderStrip();
      render();
      setBox(true);
    };
    reader.readAsDataURL(file);
  }
  $("fileInput").addEventListener("change", function (e) {
    if (e.target.files[0]) addPhoto(e.target.files[0]);
    e.target.value = "";
  });
  ["dragenter", "dragover"].forEach(function (ev) {
    stage.addEventListener(ev, function (e) { e.preventDefault(); stage.classList.add("drag-over"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    stage.addEventListener(ev, function (e) { e.preventDefault(); stage.classList.remove("drag-over"); });
  });
  stage.addEventListener("drop", function (e) {
    if (e.dataTransfer.files[0]) addPhoto(e.dataTransfer.files[0]);
  });

  // --- Deep link: #scene-N ---
  var m = /#scene-(\d+)/.exec(location.hash || "");
  if (m) {
    var n = parseInt(m[1], 10) - 1;
    if (n >= 0 && n < scenes.length) current = n;
  }

  renderStrip();
  render();
})();
