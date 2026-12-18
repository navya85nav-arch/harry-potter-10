
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = document.getElementById("site-loader");
  const percent = document.getElementById("loader-percent");
  const bar = document.getElementById("loader-bar");
  let progress = 0;
  const finishLoader = () => {
    if (loader) {
      if (percent) percent.textContent = "100%";
      if (bar) bar.style.width = "100%";
      window.setTimeout(() => loader.classList.add("is-done"), reduceMotion ? 0 : 180);
    }
  };
  if (loader && !reduceMotion) {
    const tick = () => {
      progress = Math.min(92, progress + Math.max(2, (92 - progress) * 0.19));
      if (percent) percent.textContent = `${Math.round(progress)}%`;
      if (bar) bar.style.width = `${progress}%`;
      if (progress < 92) requestAnimationFrame(tick);
      else if (document.readyState === "complete") finishLoader();
    };
    requestAnimationFrame(tick);
    window.addEventListener("load", finishLoader, { once: true });
    window.setTimeout(finishLoader, 2200);
  } else finishLoader();

  document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("is-visible"));

  // Responsive navigation.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  // Page-specific transition wash; navigation still works if animation is interrupted.
  document.querySelectorAll('a[href$=".html"]:not([target="_blank"])').forEach(link => {
    link.addEventListener("click", event => {
      const target = link.getAttribute("href");
      if (!target || target.startsWith("#") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (reduceMotion) return;
      const wash = document.querySelector(".page-wash");
      if (!wash) return;
      event.preventDefault();
      wash.classList.add("active");
      window.setTimeout(() => { window.location.href = target; }, 260);
    });
  });

  // Scroll progress and a gentle sunset colour shift through the page.
  let scrollQueued = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    document.documentElement.style.setProperty("--scroll-ratio", ratio.toFixed(3));
    const progressBar = document.querySelector(".scroll-progress");
    if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
    document.body.style.setProperty("--sunset-strength", String(Math.min(1, ratio * 1.25)));
    scrollQueued = false;
  };
  window.addEventListener("scroll", () => {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  // Optional ambient flashlight: fixed spotlight at the centre of the screen.
  // It does not alter or track the mouse cursor.
  const flashlightButton = document.querySelector(".flashlight-toggle");
  flashlightButton?.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("flashlight-on");
    flashlightButton.setAttribute("aria-pressed", String(enabled));
    flashlightButton.innerHTML = enabled ? "◉ <span>Light on</span>" : "◉ <span>Light</span>";
  });

  // Pond-like ripple on intentional clicks/taps only. No cursor replacement or trail.
  const rippleLayer = document.querySelector(".ripple-layer");
  document.addEventListener("click", event => {
    if (reduceMotion || !rippleLayer || event.target.closest("button, a, input, textarea")) return;
    const ripple = document.createElement("span");
    ripple.className = "pond-ripple";
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    rippleLayer.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });

  // Gallery lightbox with previous/next controls.
  const galleryButtons = [...document.querySelectorAll(".gallery-open")];
  const dialog = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  let activeImage = 0;
  const showImage = index => {
    if (!galleryButtons.length || !lightboxImage) return;
    activeImage = (index + galleryButtons.length) % galleryButtons.length;
    const item = galleryButtons[activeImage];
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img")?.alt || "Gallery image";
    if (caption) caption.textContent = item.dataset.caption || "";
  };
  galleryButtons.forEach((button, index) => button.addEventListener("click", () => {
    showImage(index);
    dialog?.showModal();
  }));
  document.querySelector(".lightbox-close")?.addEventListener("click", () => dialog?.close());
  document.querySelector(".lightbox-prev")?.addEventListener("click", () => showImage(activeImage - 1));
  document.querySelector(".lightbox-next")?.addEventListener("click", () => showImage(activeImage + 1));
  dialog?.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener("keydown", event => {
    if (!dialog?.open) return;
    if (event.key === "ArrowLeft") showImage(activeImage - 1);
    if (event.key === "ArrowRight") showImage(activeImage + 1);
  });

  // Front-end-only form validation. No message is transmitted or stored.
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = document.getElementById("form-feedback");
    if (!form.reportValidity()) return;
    if (feedback) feedback.textContent = "Your entries look complete. This demo does not send messages yet — connect a form service or backend to receive them.";
  });
})();
