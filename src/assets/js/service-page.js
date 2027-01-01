/**
 * Service pages (/services/<slug>/)
 * Header scroll state, mobile drawer, postcode checker and the 5-step quote modal.
 * The quote modal posts JSON to the submit-lead Netlify Function (same as /get-a-quote/)
 * and, on success, goes to /thank-you/ where the Ads + Meta conversions fire.
 */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Header + floating quote button ---------- */
  var hd = document.querySelector(".hd");
  function onScroll() {
    hd.classList.toggle("scrolled", window.scrollY > 24);
    document.documentElement.classList.toggle("cbon", window.scrollY > 140);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  var mb = $("mb"), drawer = $("drawer"), scrim = $("scrim"), qm = $("qmodal");
  function setMenu(o) {
    drawer.classList.toggle("open", o);
    scrim.classList.toggle("on", o);
    drawer.inert = !o;
    mb.setAttribute("aria-expanded", String(o));
    document.documentElement.style.overflow = (o || !qm.hidden) ? "hidden" : "";
    if (o) setTimeout(function () { $("nclose").focus(); }, 50);
    else if (drawer.contains(document.activeElement)) mb.focus();
  }
  function closeMenu() { setMenu(false); }
  $("nclose").addEventListener("click", closeMenu);
  scrim.addEventListener("click", closeMenu);
  drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("open")) closeMenu();
  });
  setMenu(false);
  mb.addEventListener("click", function () { setMenu(!drawer.classList.contains("open")); });

  /* ---------- Postcode checker ---------- */
  var NF = { NR: null, PE: [30, 31, 32, 33, 34, 35, 36, 37, 38], IP: [20, 21, 22, 24, 25, 26] };
  function covered(pc) {
    var s = pc.toUpperCase().trim().replace(/\s+/g, " ");
    var out = s.indexOf(" ") > -1 ? s.split(" ")[0] : (s.length >= 5 && /\d[A-Z]{2}$/.test(s) ? s.slice(0, -3) : s);
    var m = out.match(/^([A-Z]{1,2})(\d{1,2})[A-Z]?$/);
    if (!m) return null;
    var a = m[1], d = +m[2];
    var ok = (a in NF) && (NF[a] === null || NF[a].indexOf(d) > -1);
    return { out: a + d, ok: ok };
  }
  $("pcf").addEventListener("submit", function (e) {
    e.preventDefault();
    var r = covered($("pci").value), o = $("pcr");
    if (!r) { o.className = "bad"; o.textContent = "Enter a full or partial postcode, like NR8 6AB."; return; }
    var qc = $("qc");
    if (qc && !qc.value) qc.value = $("pci").value.trim().toUpperCase();
    if (r.ok) {
      o.className = "ok";
      o.innerHTML = '<span><strong>Yes, we cover ' + esc(r.out) + '.</strong> <a href="#quote">Get a free quote</a></span>';
    } else {
      o.className = "no";
      o.innerHTML = "<span>" + esc(r.out) + ' is outside our usual area, but <a href="#quote">get in touch</a> and we\'ll see what we can do.</span>';
    }
    $("pcf").classList.add("done");
    $("pcx").hidden = false;
  });
  $("pcx").addEventListener("click", function () {
    var o = $("pcr"), i = $("pci");
    o.className = ""; o.innerHTML = "";
    $("pcf").classList.remove("done");
    $("pcx").hidden = true;
    i.value = ""; i.focus();
  });

  /* ---------- Quote modal ---------- */
  var qf = $("qf"), steps = [].slice.call(qf.querySelectorAll(".stp"));
  var QN = ["What it's for", "Surface", "How soon", "About the job", "Your details"];
  var cur = 0, sent = false, lastFocus = null, MAXP = 4;
  var PHONE = qf.dataset.phone, EMAIL = qf.dataset.email;

  $("qph").addEventListener("change", function () {
    var fs = [].slice.call($("qph").files), t = $("qthumbs");
    t.innerHTML = "";
    fs.slice(0, MAXP).forEach(function (f) {
      var im = document.createElement("img");
      im.alt = ""; im.src = URL.createObjectURL(f); t.appendChild(im);
    });
    if (fs.length) {
      var s = document.createElement("span");
      s.textContent = fs.length === 1 ? "1 photo attached" : (Math.min(fs.length, MAXP) + " photos attached" + (fs.length > MAXP ? " (max " + MAXP + ")" : ""));
      t.appendChild(s);
    }
  });

  function setStep(n) {
    cur = n;
    steps.forEach(function (s, i) { s.hidden = i !== n; });
    $("qstep").textContent = "Step " + (n + 1) + " of " + steps.length;
    $("qname").textContent = QN[n];
    $("qbar").style.width = ((n + 1) / steps.length * 100) + "%";
    $("qback").hidden = n === 0;
    $("qnext").hidden = n === steps.length - 1;
    $("qsend").hidden = n !== steps.length - 1;
    $("qerr").textContent = "";
  }
  function problem(n) {
    if (n === 0 && !qf.querySelector("input[name=application]:checked")) return "Choose what it's for to carry on.";
    if (n === 1 && !qf.querySelector("input[name=service]:checked")) return "Choose a surface to carry on.";
    if (n === 2 && !qf.querySelector("input[name=timeline]:checked")) return "Choose one to carry on.";
    if (n === 3 && !$("qc").value.trim()) return "Add your postcode so we know where the job is.";
    if (n === 4 && (!$("qn").value.trim() || !$("qp").value.trim())) return "Add your name and a phone number so we can get back to you.";
    if (n === 4 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("qe").value.trim())) return "Add a valid email so we can send your confirmation.";
    return "";
  }
  function next() {
    var p = problem(cur);
    if (p) { $("qerr").textContent = p; return; }
    setStep(cur + 1);
    var f = steps[cur].querySelector("input:not([type=file]):not([type=radio]),textarea");
    if (f && !matchMedia("(pointer:coarse)").matches) f.focus();
    else qm.querySelector(".qm-p").focus();
  }
  $("qnext").addEventListener("click", next);
  $("qback").addEventListener("click", function () { setStep(cur - 1); });

  var tapAt = 0, advT = 0;
  qf.addEventListener("pointerdown", function (e) { if (e.target.closest(".opt")) tapAt = Date.now(); });
  qf.addEventListener("change", function (e) {
    var t = e.target;
    if (t.type !== "radio") return;
    qf.querySelectorAll('input[name="' + t.name + '"]').forEach(function (r) {
      r.closest("label").classList.toggle("on", r.checked);
    });
    if (e.isTrusted && Date.now() - tapAt < 1500 && steps[cur].contains(t) && cur < steps.length - 1) {
      clearTimeout(advT);
      var at = cur;
      advT = setTimeout(function () { if (cur === at) next(); }, 260);
    }
  });

  // Photos: resized in the browser to JPEG and sent as base64 (submit-lead allows
  // up to 4 photos, ~4MB of base64 in total).
  function photoToB64(file, maxSide, quality) {
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var k = Math.min(1, maxSide / Math.max(im.naturalWidth, im.naturalHeight));
        var c = document.createElement("canvas");
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", quality).split(",")[1] || "");
      };
      im.onerror = function () { URL.revokeObjectURL(url); resolve(""); };
      im.src = url;
    });
  }
  function readPhotos() {
    var files = [].slice.call($("qph").files, 0, MAXP);
    return Promise.all(files.map(function (f, i) {
      return photoToB64(f, 1400, 0.72).then(function (b64) {
        return b64 ? { filename: (f.name || ("photo-" + (i + 1))).replace(/\.[^.]+$/, "") + ".jpg", content: b64 } : null;
      });
    })).then(function (list) {
      var out = [], used = 0;
      list.forEach(function (p) { if (p && used + p.content.length < 3.8 * 1024 * 1024) { used += p.content.length; out.push(p); } });
      return out;
    });
  }
  function payload(photos) {
    return {
      application: (qf.querySelector("input[name=application]:checked") || {}).value || "",
      service: (qf.querySelector("input[name=service]:checked") || {}).value || "",
      timeline: (qf.querySelector("input[name=timeline]:checked") || {}).value || "",
      postcode: $("qc").value.trim(),
      notes: $("qm").value.trim(),
      name: $("qn").value.trim(),
      phone: $("qp").value.trim(),
      email: $("qe").value.trim(),
      photos: photos,
      source: "Resin page quote (" + location.pathname + ")",
      company: qf.querySelector("[name=company]").value
    };
  }
  qf.addEventListener("submit", function (e) {
    e.preventDefault();
    var p = problem(steps.length - 1);
    if (p) { $("qerr").textContent = p; return; }
    var btn = $("qsend");
    btn.disabled = true; btn.textContent = "Sending...";
    readPhotos()
      .then(function (photos) {
        return fetch("/.netlify/functions/submit-lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload(photos))
        });
      })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        sent = true;
        // Own URL for the success state, so Google Ads / Meta count the conversion
        window.location.href = "/thank-you/";
      })
      .catch(function () {
        btn.disabled = false; btn.textContent = "Send enquiry";
        $("qerr").textContent = "Sorry, something went wrong sending that. Please call " + PHONE + " or email " + EMAIL + " and we'll sort it straight away.";
      });
  });
  setStep(0);

  function openQuote() {
    if (!qm.hidden) return;
    closeMenu();
    lastFocus = document.activeElement;
    qm.hidden = false;
    document.documentElement.style.overflow = "hidden";
    setTimeout(function () { qm.querySelector(".qm-p").focus(); }, 40);
  }
  function closeQuote() {
    if (qm.hidden) return;
    qm.hidden = true;
    document.documentElement.style.overflow = "";
    if (location.hash === "#quote") history.replaceState(null, "", location.pathname + location.search);
    if (sent) {
      sent = false;
      qf.reset();
      $("qthumbs").innerHTML = "";
      qf.querySelectorAll(".on").forEach(function (l) { l.classList.remove("on"); });
      $("qprog").hidden = false;
      qf.querySelector(".qnav").hidden = false;
      $("qmsg").hidden = true;
      $("qsend").disabled = false; $("qsend").textContent = "Send enquiry";
      setStep(0);
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href="#quote"]');
    if (a) { e.preventDefault(); openQuote(); }
  }, true);
  qm.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeQuote(); });
  document.addEventListener("keydown", function (e) {
    if (qm.hidden) return;
    if (e.key === "Escape") { closeQuote(); return; }
    if (e.key === "Tab") {
      var f = [].slice.call(qm.querySelectorAll("button,input,select,textarea,a[href]")).filter(function (x) {
        return !x.closest("[hidden]") && x.offsetParent !== null;
      });
      if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  // "What's it for?" shortcut buttons pre-select the answer and jump to step 2 (surface)
  document.addEventListener("click", function (e) {
    var q = e.target.closest(".qo");
    if (!q) return;
    var r = qf.querySelector('input[name="application"][value="' + q.dataset.app + '"]');
    if (r) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    setStep(r ? 1 : 0);
  });
  // Links from elsewhere to /services/resin/#quote open the modal straight away
  function fromHash() { if (location.hash === "#quote") openQuote(); }
  window.addEventListener("hashchange", fromHash);
  fromHash();
  // The /get-a-quote/ page opens the form as soon as it loads
  if (document.body.classList.contains("gq-page")) openQuote();
})();
