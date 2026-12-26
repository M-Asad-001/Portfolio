// Browser scrolling handles touch, trackpads, momentum and directional controls.
    // Only a held mouse pointer needs manual dragging, coalesced to one write per frame.
    function setupCarousel(track, cards) {
      const pager = document.querySelector(".project-pager");
      const [prev, next] = pager.querySelectorAll("button");
      const marker = pager.querySelector(".position i");
      const label = pager.querySelector(".range");
      const paused = () => document.documentElement.classList.contains("paused");
      const clamp = (number, max) => Math.max(0, Math.min(max, number));
      let columns = 1,
        last = 0,
        step = 0,
        width = -1;
      let index = 0,
        target = null,
        grid = false,
        restore = 0;
      let drag = null,
        glideRaf = 0,
        suppressClick = false,
        settleTimer = 0;

      function stopGlide(keepDrag = false) {
        if (glideRaf) {
          cancelAnimationFrame(glideRaf);
          glideRaf = 0;
        }
        if (!keepDrag && !drag?.active) track.classList.remove("is-dragging");
      }

      function update() {
        if (grid || !step) return;
        const position = clamp(track.scrollLeft / step, last);
        const first = Math.round(position);
        marker.style.transform = "translateX(" + (100 * position) / columns + "%)";
        if (first !== index || !label.textContent) {
          index = first;
          label.textContent = (columns > 1 ? first + 1 + "–" : "") + (first + columns) + " of " + cards.length;
          prev.setAttribute("aria-disabled", String(first === 0));
          next.setAttribute("aria-disabled", String(first === last));
        }
        if (target !== null && Math.abs(position - target) * step < 1.1) target = null;
      }

      function settle() {
        clearTimeout(settleTimer);
        if (grid || drag?.active || glideRaf) return;
        target = null;
        track.classList.remove("is-dragging");
        update();
      }

      function glideTo(targetX, dur = 380) {
        stopGlide(true);
        const left = clamp(targetX, last * step);
        const startX = track.scrollLeft;
        const dist = left - startX;
        if (paused() || Math.abs(dist) < 0.5) {
          track.scrollLeft = left;
          target = null;
          track.classList.remove("is-dragging");
          update();
          return;
        }
        const t0 = performance.now();
        track.classList.add("is-dragging");
        function frame(now) {
          const k = Math.min(1, (now - t0) / dur);
          const ease = 1 - (1 - k) ** 3;
          track.scrollLeft = startX + dist * ease;
          update();
          if (k < 1) {
            glideRaf = requestAnimationFrame(frame);
          } else {
            glideRaf = 0;
            track.scrollLeft = left;
            target = null;
            track.classList.remove("is-dragging");
            update();
          }
        }
        glideRaf = requestAnimationFrame(frame);
      }

      function go(requested, instant = false) {
        if (grid || !step) return;
        const dest = clamp(requested, last);
        const left = dest * step;
        const immediate = instant || paused() || Math.abs(track.scrollLeft - left) < 1;
        target = dest;
        if (immediate) {
          stopGlide();
          track.scrollLeft = left;
          settle();
        } else {
          const dist = Math.abs(left - track.scrollLeft);
          glideTo(left, Math.min(520, Math.max(260, 220 + dist * 0.25)));
        }
      }

      function measure(force = false) {
        if (grid) return;
        const newWidth = track.clientWidth;
        const count = Math.min(cards.length, Number(getComputedStyle(track).getPropertyValue("--shown")) || 1);
        if (!newWidth || (!force && newWidth === width && count === columns)) return;
        const desired = target ?? index;
        resetDrag();
        width = newWidth;
        columns = count;
        last = cards.length - columns;
        step = last ? (track.scrollWidth - newWidth) / last : 0;
        pager.hidden = !step;
        marker.style.width = (columns * 100) / cards.length + "%";
        label.textContent = "";
        go(desired, true);
      }

      function setGrid(expanded) {
        if (expanded === grid) return;
        if (expanded) restore = target ?? index;
        grid = expanded;
        resetDrag();
        if (grid) {
          track.removeAttribute("aria-roledescription");
          pager.hidden = true;
          track.scrollLeft = 0;
        } else {
          track.setAttribute("aria-roledescription", "carousel");
          index = restore;
          measure(true);
        }
      }

      function interrupt() {
        clearTimeout(settleTimer);
        stopGlide();
        target = null;
        if (!drag?.active) track.classList.remove("is-dragging");
      }

      function onScroll() {
        if (grid) return;
        update();
        if (drag?.active || glideRaf) return;
        clearTimeout(settleTimer);
        // This also covers interrupted smooth scrolling in browsers without scrollend.
        settleTimer = setTimeout(settle, 155);
      }

      function move(event) {
        if (!drag || event.pointerId !== drag.id) return;
        if (!(event.buttons & 1)) return finish(event);
        const dx = drag.x - event.clientX;
        const now = performance.now();
        if (!drag.active) {
          if (Math.abs(dx) < 5) return;
          drag.active = true;
          track.classList.add("is-dragging");
        }
        drag.hist.push([event.clientX, now]);
        while (drag.hist.length > 1 && now - drag.hist[0][1] > 110) drag.hist.shift();
        track.scrollLeft = clamp(drag.start + dx, last * step);
        update();
      }

      function release() {
        drag = null;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", finish);
        window.removeEventListener("pointercancel", finish);
        window.removeEventListener("blur", resetDrag);
      }

      function resetDrag() {
        release();
        interrupt();
        suppressClick = false;
      }

      function finish(event) {
        if (!drag || event.pointerId !== drag.id) return;
        const { active, start, hist } = drag;
        release();
        if (!active) {
          track.classList.remove("is-dragging");
          return;
        }
        if (event.type === "pointerup") {
          suppressClick = true;
          setTimeout(() => {
            suppressClick = false;
          }, 120);
        }
        const now = performance.now();
        let vx = 0;
        if (hist.length >= 2) {
          const [x0, t0] = hist[0];
          const [x1, t1] = hist[hist.length - 1];
          const dt = Math.max(8, t1 - t0);
          if (now - t1 < 90) vx = (x0 - x1) / dt;
        }
        const cur = track.scrollLeft;
        const moved = cur - start;
        let targetX = cur + vx * 340;
        if (Math.abs(vx) < 0.15 && Math.abs(moved) > 24 && step) {
          const from = Math.round(start / step);
          targetX = (from + Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) / step))) * step;
        } else if (step) {
          targetX = Math.round(targetX / step) * step;
        }
        targetX = clamp(targetX, last * step);
        target = step ? Math.round(targetX / step) : 0;
        const dist = Math.abs(targetX - cur);
        const dur = Math.min(680, Math.max(260, Math.round(dist / Math.max(0.45, Math.abs(vx) * 0.85))));
        glideTo(targetX, dur);
      }

      track.addEventListener(
        "pointerdown",
        event => {
          if (grid || !step || event.button !== 0 || !event.isPrimary) return;
          if (event.pointerType !== "mouse") return;
          resetDrag();
          drag = {
            id: event.pointerId,
            x: event.clientX,
            start: track.scrollLeft,
            active: false,
            hist: [[event.clientX, performance.now()]],
          };
          window.addEventListener("pointermove", move, { passive: true });
          window.addEventListener("pointerup", finish);
          window.addEventListener("pointercancel", finish);
          window.addEventListener("blur", resetDrag);
        },
        { passive: true },
      );
      track.addEventListener("lostpointercapture", finish);
      track.addEventListener(
        "click",
        event => {
          if (!suppressClick || event.detail === 0) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          suppressClick = false;
        },
        true,
      );
      track.addEventListener("dragstart", event => {
        if (!grid) event.preventDefault();
      });
      track.addEventListener("wheel", interrupt, { passive: true });
      track.addEventListener("scroll", onScroll, { passive: true });
      prev.onclick = () => go((target ?? index) - 1);
      next.onclick = () => go((target ?? index) + 1);
      track.addEventListener("keydown", event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
        const items = grid ? cards.filter(card => !card.hidden) : cards;
        const current = items.indexOf(event.target);
        if (current < 0) return;
        const keys = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: items.length - 1 };
        if (grid) {
          const count = Number(getComputedStyle(track).getPropertyValue("--shown")) || 1;
          keys.ArrowUp = current - count;
          keys.ArrowDown = current + count;
        }
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const to = keys[event.key];
        if (!items[to]) return;
        if (grid) return items[to].focus();
        items[to].focus({ preventScroll: true });
        const left = target ?? index;
        if (to < left) go(to);
        else if (to >= left + columns) go(to - columns + 1);
      });
      document.addEventListener("motionchange", () => {
        if (paused() && !grid && !drag && target !== null) go(target, true);
      });
      window.addEventListener("pagehide", resetDrag);
      if ("ResizeObserver" in window) new ResizeObserver(() => measure()).observe(track);
      else window.addEventListener("resize", () => measure(), { passive: true });
      measure();
      return { setGrid };
    }

    // Projects use one list of cards for the carousel and the searchable grid.
    // The original art sheets are shared by cards and the detail dialog.
    function setupProjects(onLayout) {
      const get = id => document.getElementById(id);
      const element = (tag, className, value) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (value) node.textContent = value;
        return node;
      };
      const projects = [...window.portfolio.projects, ...window.catalog];
      const all = projects.map((_, id) => id);
      const topicsByRepo = {
        "AI-Scholar-Hunt": ["Learning", "Language"],
        "Sentellect-Learning-Through-Emotions": ["Learning", "Prediction"],
        "Brain-Tumor-Detection-System": ["Vision"],
        "Smart-Image-Vision": ["Vision", "Language"],
      };
      const subtitles = {
        "object-detection-with-tracking": "Video tracking",
        HearWise: "Listening practice",
        "Solar-Power-Generation-Forecasting": "Solar output forecasting",
        "AI-Text-Summarizer": "Text summarization",
        "Sentiment-Analysis-Dashboard": "Review analysis",
        "Next-Word-Predictor": "Language modeling",
        "Traffic-Volume-Predictor": "Traffic forecasting",
        "AI-Pet-Classifier": "Cat and dog recognition",
        "Weather-Trend-Forecasting": "Temperature forecasts",
        "SMS-Spam-Detection": "Message classification",
        "Iris-Flower-Classification": "Flower identification",
      };
      const normalise = text =>
        text
          .toLowerCase()
          .replace(/[-_./]+/g, " ")
          .trim();
      const metadata = projects.map(p => {
        const topics = topicsByRepo[p.repo] || [p.type];
        const subtitle = subtitles[p.repo] || p.type;
        const text = normalise([p.name, p.repo, subtitle, p.type, ...topics, ...p.tools, p.summary].join(" "));
        return { topics, subtitle, text };
      });

      const gallery = get("gallery");
      const track = get("project-results");
      const archive = get("archive");
      const browse = get("browse");
      const query = get("project-query");
      const search = get("work-search");
      const clear = get("project-clear");
      const status = get("project-count");
      const filters = archive.querySelector(".filters");
      const searchLabel = search.innerHTML;
      const plus = '<span class="round"><svg aria-hidden="true" class="icon"><use href="#plus"/></svg></span>';
      const cards = projects.map((project, id) => {
        const card = element("button", "project");
        card.type = "button";
        card.dataset.project = id;
        card.setAttribute("aria-haspopup", "dialog");
        const visual = element("span", "work-visual art" + id);
        visual.setAttribute("aria-hidden", "true");
        if (id > 3) visual.classList.add("new-art", id < 10 ? "optics" : "signals");
        visual.append(element("span", "art"));
        const row = element("span", "project-row");
        const label = element("span", "project-label");
        const stack = element("span", "project-stack");
        stack.append(...project.tools.slice(0, 3).map(name => element("span", "", name)));
        label.append(element("b", "", project.name), element("small", "", metadata[id].subtitle), stack);
        row.append(label);
        row.insertAdjacentHTML("beforeend", plus);
        card.append(visual, row);
        return card;
      });
      track.replaceChildren(...cards);
      // Cards always have their image and title. Visibility only controls decoration.
      if ("IntersectionObserver" in window) {
        const visibility = new VisibilityObserver(
          entries => {
            for (const entry of entries) {
              entry.target.classList.toggle("on-screen", entry.isIntersecting && entry.intersectionRatio >= 0.35);
            }
          },
          { threshold: 0.35, rootMargin: "-60px 0px 0px" },
        );
        cards.forEach(card => visibility.observe(card));
      }
      const carousel = setupCarousel(track, cards);
      let topic = "All",
        results = all;
      const filterButtons = ["All", "Vision", "Learning", "Language", "Prediction"].map(name => {
        const button = element("button", "", name);
        button.type = "button";
        button.onclick = () => {
          topic = name;
          filter();
        };
        return button;
      });
      filters.replaceChildren(...filterButtons);

      function filter() {
        const words = normalise(query.value).split(/\s+/);
        results = all.filter(id => {
          const { topics, text } = metadata[id];
          const match = (topic === "All" || topics.includes(topic)) && words.every(word => text.includes(word));
          if (cards[id].hidden === match) cards[id].hidden = !match;
          return match;
        });
        for (const button of filterButtons)
          button.setAttribute("aria-pressed", String(button.textContent === topic));
        status.textContent = results.length
          ? results.length + (results.length === 1 ? " project" : " projects")
          : "No matching projects";
        clear.hidden = !query.value && topic === "All";
        onLayout();
      }
      function resetSearch() {
        topic = "All";
        query.value = "";
        filter();
      }
      query.oninput = filter;
      clear.onclick = () => {
        resetSearch();
        query.focus({ preventScroll: true });
      };
      resetSearch();

      function changeView(expanded, focusSearch = false) {
        if (!expanded) resetSearch();
        archive.hidden = !expanded;
        gallery.classList.toggle("expanded", expanded);
        for (const button of [search, browse]) button.setAttribute("aria-expanded", String(expanded));
        get("projects-title").firstChild.nodeValue = expanded ? "All projects" : "Selected projects";
        search.innerHTML = expanded
          ? '<svg aria-hidden="true" class="icon"><use href="#grid"/></svg>Show carousel'
          : searchLabel;
        browse.querySelector("span").textContent = expanded
          ? "Show carousel"
          : "Explore all " + projects.length + " projects";
        carousel.setGrid(expanded);
        (focusSearch ? query : search).focus({ preventScroll: true });
        get("work").scrollIntoView({
          block: "start",
          behavior: root.classList.contains("paused") ? "instant" : "smooth",
        });
        onLayout();
      }
      browse.onclick = () => changeView(archive.hidden);
      search.onclick = () => changeView(archive.hidden, archive.hidden);
      gallery.addEventListener("keydown", event => {
        if (archive.hidden || event.isComposing) return;
        if (event.key === "Escape") {
          event.preventDefault();
          if (clear.hidden) changeView(false);
          else clear.click();
        } else if (event.key === "Enter" && event.target === query && results.length) {
          event.preventDefault();
          openProject(results[0], results);
        }
      });

      // Only the open detail view needs animated SVG paths and glow effects.
      const drawDetail = (() => {
        const o = (e, t = 0) =>
          '<path pathLength="100" class="etch-ray" style="--offset:' + 1.26 * -t + 's" d="' + e + '"/>',
          r = [
            o("M55 151 363 39Q377 35 394 40L710 128Q714 135 702 138L421 252Q404 258 386 252L56 151Z") +
            o("M213 343Q235 388 351 389T551 352", 1) +
            '<ellipse class="etch-flash" cx="636" cy="264" rx="21" ry="2"/>',
            o("M307 176Q324 130 364 159", 1) +
            o("M411 147Q430 104 467 134", 1) +
            o("M363 275Q365 247 391 247L465 244Q483 244 486 264", 2) +
            o("M357 352Q357 373 379 373L464 370Q487 370 487 348"),
            o("M222 21C149 53 118 169 125 267") +
            o("M301 170C361 126 423 181 420 268", 2) +
            o("M373 370L492 390Q574 399 601 372", 1) +
            '<g class="etch-mri"><path d="M308 231H419" stroke-width="3"/><ellipse cx="367" cy="231" rx="44" ry="5" fill="#94faff" stroke="none" opacity=".35"/></g>',
            '<g transform="translate(448 237) rotate(-9) scale(.78 1)"><g class="etch-lens"><circle r="76" stroke-dasharray="92 49 29 150 35 200"/><circle r="97" opacity=".42" stroke-width="2" stroke-dasharray="3 6"/></g></g>' +
            o("M170 206Q175 231 207 242L228 250Q255 260 270 302L303 370", 1),
          ];
        r.push(
          '<g transform="translate(421 116) rotate(-11) scale(.79 1)"><g class="etch-lens"><circle r="72" stroke-dasharray="53 62 89 125"/></g></g>' +
          o("M200 388 Q294 407 364 395", 2),
          o(
            "M388 301L406 302 415 295 424 303 430 291 434 309 445 283 439 317 464 276 457 329 482 293 485 311 492 302 507 302",
          ) + o("M182 148 Q224 11 347 14 Q434 21 469 99", 1),
          o("M145 207L280 37 500 33", 0) + o("M208 209L334 37", 1) + o("M334 209L441 36", 2),
          o("M284 112L412 130") + o("M266 148L449 173", 1) + o("M247 180L389 200", 2) + o("M229 214L335 230", 3),
          o("M186 210 Q233 255 293 200", 1) + o("M391 256 Q451 211 490 255", 2),
          o("M431 246L538 248 576 190", 0) + o("M203 191L221 121 371 127", 1),
          o("M115 204Q120 237 140 266", 0) + o("M243 297Q282 290 310 264", 1) + o("M277 124Q350 55 471 82", 2),
          o("M273 120Q282 80 312 109", 0) +
          o("M353 95Q376 64 390 95", 0) +
          '<g transform="translate(352 212) scale(.8 1)"><g class="etch-lens"><circle r="12" stroke-dasharray="27 34"/></g></g>',
          o("M366 178L282 255 324 255 298 300", 1) + o("M166 226Q214 276 268 240", 0),
          o("M257 216L296 255 365 172") + o("M222 155L308 122 399 155 390 216Q380 279 307 318", 1),
          o("M298 290 Q294 326 303 396") +
          o("M279 171Q233 101 288 79", 1) +
          o("M318 166Q366 75 399 67", 2) +
          o("M302 205Q313 280 359 263", 3),
        );
        return (art, id) => {
          if (!r[id]) return;
          const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          svg.setAttribute("class", "etch");
          svg.setAttribute("aria-hidden", "true");
          svg.setAttribute("viewBox", id < 4 ? "0 0 768 512" : "0 0 627 418");
          svg.innerHTML = r[id];
          art.append(svg);
        };
      })();
      const dialog = get("project-panel");
      const showcase = dialog.querySelector(".showcase");
      const casePager = dialog.querySelector(".case-pager");
      const title = get("project-title");
      const demo = get("demo");
      const repo = get("repo");
      const caseBody = dialog.querySelector(".case-body");
      title.setAttribute("aria-live", "polite");
      let selection = all,
        position = 0,
        transition;
      function openProject(id, group) {
        const project = projects[id];
        if (!project) return;
        selection = group.includes(id) ? group : all;
        position = selection.indexOf(id);
        casePager.hidden = selection.length === 1;
        get("case-position").textContent = position + 1 + " of " + selection.length;
        const art = element("span", "art");
        drawDetail(art, id);
        showcase.className = cards[id].firstElementChild.className.replace("work-visual", "showcase");
        showcase.replaceChildren(art);
        showcase.setAttribute("data-etched", "");
        title.textContent = project.name;
        get("demo-type").textContent = project.type;
        get("project-summary").textContent = project.summary;
        get("tech").replaceChildren(...project.tools.map(name => element("span", "", name)));
        get("details").textContent = project.detail;
        get("extra").hidden = !project.extra;
        get("extra").textContent = project.extra || "";
        const onLink = document.activeElement === demo || document.activeElement === repo;
        demo.hidden = !project.demo;
        if (project.demo) demo.href = project.demo;
        else demo.removeAttribute("href");
        repo.href = project.url || window.portfolio.github + "/" + project.repo;
        transition?.cancel();
        if (!dialog.open) dialog.showModal();
        else if (!root.classList.contains("paused") && caseBody.animate) {
          transition = caseBody.animate(
            [
              { opacity: 0.68, transform: "translateY(3px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 155 },
          );
        }
        if (onLink) dialog.querySelector(".close").focus({ preventScroll: true });
        dialog.scrollTop = 0;
      }
      function cycle(delta) {
        const count = selection.length;
        if (count > 1) openProject(selection[(position + delta + count) % count], selection);
      }
      get("case-prev").onclick = () => cycle(-1);
      get("case-next").onclick = () => cycle(1);
      dialog.addEventListener("close", () => {
        transition?.cancel();
        if (!dialog.open) showcase.replaceChildren();
      });
      dialog.addEventListener("keydown", event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          cycle(event.key === "ArrowLeft" ? -1 : 1);
        }
      });
      document.querySelectorAll("[data-project]").forEach(button => {
        button.onclick = () => openProject(Number(button.dataset.project), track.contains(button) ? results : all);
      });
    }
