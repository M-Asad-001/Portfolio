const palm = document.querySelector(".hand-stage img"),
      glass = document.getElementById("letter-image");
    function alignEnvelope() {
      palm.currentSrc && palm.naturalWidth && glass.setAttribute("href", palm.currentSrc);
    }
    function nearSection(e, t, n = "560px 0px") {
      if (!e) return;
      if (!("IntersectionObserver" in window)) return void t(e);
      const o = new VisibilityObserver(
        n => {
          n.some(e => e.isIntersecting) && (o.disconnect(), t(e));
        },
        { rootMargin: n },
      );
      o.observe(e);
    }
    (palm.addEventListener("load", alignEnvelope),
      palm.complete && alignEnvelope(),
      document.querySelectorAll("img[data-src]").forEach(e =>
        nearSection(
          e,
          e => {
            (e.dataset.srcset && (e.srcset = e.dataset.srcset),
              (e.src = e.dataset.src),
              e.removeAttribute("data-src"),
              e.removeAttribute("data-srcset"));
          },
          "440px 0px",
        ),
      ),
      (() => {
        "use strict";
        const e = (e, t = document) => t.querySelector(e),
          t = (e, t = document) => Array.from(t.querySelectorAll(e)),
          n = window.portfolio,
          o = e => '<svg aria-hidden="true" class="icon"><use href="#' + e + '"/></svg>',
          r = '<span class="round">' + o("plus") + "</span>",
          s = (e, t, n) => {
            const o = document.createElement(e);
            return (t && (o.className = t), n && (o.textContent = n), o);
          };
        let i;
        function a(t) {
          (clearTimeout(i),
            (e("#notify").textContent = t),
            (i = setTimeout(() => (e("#notify").textContent = ""), 2600)));
        }
        (t("[data-profile]").forEach(e => (e.textContent = n[e.dataset.profile])),
          (e("#year").textContent = new Date().getFullYear()));
        const c = e("header"),
          l = e("#nav"),
          d = e(".menu"),
          u = t("a", l),
          p = u.map(t => e(t.hash)),
          h = e(".hero"),
          f = e(".progress");
        function m(e) {
          (d.setAttribute("aria-expanded", String(e)), l.classList.toggle("open", e));
        }
        (d.addEventListener("click", () => {
          const e = !l.classList.contains("open");
          (m(e), e && (l.scrollTop = 0));
        }),
          document.addEventListener("click", e => {
            d.contains(e.target) || m(!1);
          }),
          document.addEventListener("focusin", e => {
            c.contains(e.target) || m(!1);
          }),
          document.addEventListener("keydown", e => {
            "Escape" === e.key && l.classList.contains("open") && (m(!1), d.focus());
          }),
          matchMedia("(max-width:760px)").addEventListener("change", () => m(!1)));
        let g = 0,
          v = -1,
          mMax = 1,
          mTops = [],
          mDirty = !0;
        const y = e(".talk");
        function cacheMetrics() {
          mMax = Math.max(1, root.scrollHeight - innerHeight);
          const sy = Math.max(0, scrollY);
          mTops = p.map(el => (el ? el.getBoundingClientRect().top + sy : 1e9));
          mDirty = !1;
        }
        function L() {
          g = 0;
          if (mDirty) cacheMetrics();
          const e = Math.max(0, scrollY),
            t = mMax,
            n = e > 24,
            o = e + 0.36 * innerHeight;
          let r = 0;
          for (let i = 1; i < mTops.length && !(mTops[i] >= o); i++) r = i;
          (e >= t - 5 && (r = p.length - 1),
            c.classList.toggle("stuck", n),
            (f.style.transform = "scaleX(" + Math.min(1, e / t) + ")"),
            r !== v &&
            ((v = r),
              r === p.length - 1 ? y.setAttribute("aria-current", "location") : y.removeAttribute("aria-current"),
              u.forEach((e, t) => {
                r === t ? e.setAttribute("aria-current", "location") : e.removeAttribute("aria-current");
              })));
        }
        function b() {
          g || (g = requestAnimationFrame(L));
        }
        function bDirty() {
          ((mDirty = !0), b());
        }
        (addEventListener("scroll", b, { passive: !0 }),
          addEventListener("resize", bDirty, { passive: !0 }),
          addEventListener("load", bDirty));
        const w = e(".sound");
        let E,
          M,
          x,
          k = !1;
        function A(e, t, n, o) {
          const r = E.createOscillator(),
            s = E.createGain();
          ((r.frequency.value = e),
            s.gain.setValueAtTime(1e-4, t),
            s.gain.exponentialRampToValueAtTime(n, t + 0.26 * o),
            s.gain.exponentialRampToValueAtTime(1e-4, t + o),
            r.connect(s).connect(M),
            r.start(t),
            r.stop(t + o + 0.07));
        }
        let S = 0;
        function Q() {
          const e = [146.83, 110, 130.81, 98][S++ % 4];
          ([1, 1.5, 2.002, 2.995].forEach((t, n) =>
            A(e * t, E.currentTime + 0.16 * n, 0.053 / (1 + 0.45 * n), 9.7),
          ),
            A(4.004 * e, E.currentTime + 2, 0.013, 4.8));
        }
        function C() {
          k &&
            E &&
            "running" === E.state &&
            (A(587.33, E.currentTime, 0.05, 0.24), A(880, E.currentTime + 0.055, 0.025, 0.23));
        }
        (w.addEventListener("click", async () => {
          try {
            (E ||
              ((E = new (window.AudioContext || window.webkitAudioContext)()),
                (M = E.createGain()),
                M.connect(E.destination),
                (M.gain.value = 1e-4)),
              k
                ? ((k = !1),
                  clearInterval(x),
                  M.gain.setTargetAtTime(1e-4, E.currentTime, 0.07),
                  setTimeout(() => {
                    k || E.suspend();
                  }, 400))
                : (await E.resume(),
                  (k = !0),
                  M.gain.setTargetAtTime(0.59, E.currentTime, 0.085),
                  C(),
                  Q(),
                  (x = setInterval(Q, 5500))),
              h.classList.toggle("listening", k),
              k && $(),
              w.setAttribute("aria-pressed", String(k)),
              (w.dataset.tip = k ? "Sound on" : "Sound off"));
          } catch {
            a("Audio is unavailable in this browser.");
          }
        }),
          document.addEventListener("click", e => {
            e.target.closest(".btn,.project,.stack-choice") && C();
          }));
        let T,
          q = root.classList.contains("paused");
        const j = () => setTimeout(() => root.classList.add("arrived"), 1600);
        (q
          ? root.classList.add("arrived")
          : root.classList.contains("locking")
            ? document.addEventListener("lockend", j, { once: !0 })
            : j(),
          document.addEventListener("visibilitychange", () => {
            k && E && (document.hidden ? E.suspend() : E.resume().catch(() => { }));
          }));
        const I = t(".motion");
        function P(t) {
          ((q = t),
            t && root.classList.add("arrived"),
            root.classList.toggle("paused", t),
            I.forEach(n => {
              (n.setAttribute("aria-label", t ? "Play animations" : "Pause animations"),
                (n.title = n.getAttribute("aria-label")),
                e("use", n).setAttribute("href", t ? "#play" : "#pause"),
                e("span", n) && (e("span", n).textContent = t ? "Play motion" : "Pause motion"));
            }),
            T && T.setPaused(t),
            document.dispatchEvent(new CustomEvent("motionchange", { detail: t })));
        }
        (I.forEach(e => e.addEventListener("click", () => P(!q))),
          matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", e => P(e.matches)),
          P(q));
        const R = e(".portrait"),
          F = e(".catch-light"),
          H = e(".extra-light");
        let N,
          O,
          B,
          V = !0,
          D = 0;
        function K() {
          const e = !V || document.hidden;
          (h.classList.toggle("asleep", e),
            (e || q) && (h.classList.remove("lit"), N && N.cancel(), cancelAnimationFrame(D), (D = 0)));
        }
        function Y() {
          D = 0;
          const e = R.getBoundingClientRect(),
            t = (1254 * (O - e.left)) / e.width,
            n = (1254 * (B - e.top)) / e.height,
            o = t > 95 && t < 1180 && n < 925;
          (h.classList.toggle("lit", o),
            o && F.setAttribute("transform", "translate(" + t.toFixed(1) + " " + n.toFixed(1) + ")"));
        }
        function $() {
          !q &&
            V &&
            H.animate &&
            (N && N.cancel(),
              (N = H.animate(
                [
                  { opacity: 0 },
                  { opacity: 0.76, offset: 0.21 },
                  { opacity: 0.35, offset: 0.47 },
                  { opacity: 0.52, offset: 0.61 },
                  { opacity: 0 },
                ],
                { duration: 1300, easing: "ease-out" },
              )));
        }
        (h.addEventListener(
          "pointermove",
          e => {
            !q &&
              "touch" !== e.pointerType &&
              V &&
              ((O = e.clientX), (B = e.clientY), D || (D = requestAnimationFrame(Y)));
          },
          { passive: !0 },
        ),
          h.addEventListener("pointerleave", () => {
            (h.classList.remove("lit"), cancelAnimationFrame(D), (D = 0));
          }),
          h.addEventListener("click", e => {
            if (e.target.closest("a,button")) return;
            const t = R.getBoundingClientRect();
            e.clientX > t.left && e.clientX < t.right && e.clientY > t.top && $();
          }),
          t("a, button", e(".intro")).forEach(e =>
            e.addEventListener("focus", () => {
              e.matches(":focus-visible") && $();
            }),
          ),
          new VisibilityObserver(
            ([e]) => {
              ((V = e.isIntersecting && e.intersectionRatio >= 0.1), K());
            },
            { rootMargin: "-54px 0px 0px", threshold: 0.1 },
          ).observe(h),
          document.addEventListener("motionchange", K),
          document.addEventListener("visibilitychange", K));
        const X = new VisibilityObserver(
          e => {
            e.forEach(e => {
              e.isIntersecting && (e.target.classList.add("in"), X.unobserve(e.target));
            });
          },
          { rootMargin: "0px 0px 18px 0px", threshold: 0.02 },
        );
        (t(".reveal").forEach(e => X.observe(e)), root.classList.add("reveals"), bDirty());
        let W = 0;
        const Z = t(".stack-choice");
        function z(t) {
          ((W = t),
            Z.forEach((n, o) => {
              (n.setAttribute("aria-pressed", String(t === o)),
                e('.lines g[data-edge="' + o + '"]').classList.toggle("active", t === o));
            }),
            T && T.setLevel(t));
        }
        Z.forEach((e, t) => {
          e.onclick = () => z(t);
        });
        function U() {
          if (T || typeof window.mountChip !== "function") return;
          T = window.mountChip(e("#chip"));
          if (T) {
            T.setPaused(q);
            T.setLevel(W);
          }
        }
        (nearSection(e("#stack"), U, "240px 0px"),
          e(".chip-stage").addEventListener("pointerdown", U, { passive: !0 }),
          e(".stack-frame").addEventListener("focusin", U),
          (e(".chip-stage").onclick = t => {
            const n = e("#chip").getBoundingClientRect(),
              o = (t.clientY - n.top) / n.height;
            z(o < 0.32 ? 1 : o < 0.56 ? 0 : 2);
          }),
          t("dialog").forEach(t => {
            ((e(".close", t).onclick = () => t.close()),
              t.addEventListener("click", e => {
                if (e.target !== t) return;
                const n = t.getBoundingClientRect();
                (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) &&
                  t.close();
              }));
          }));
        setupProjects(bDirty);
        const Te = new VisibilityObserver(([e]) => {
          if (!e.isIntersecting) return;
          Te.disconnect();
          const n = t("[data-count]"),
            o = performance.now();
          requestAnimationFrame(function e(t) {
            const r = q ? 1 : Math.min(1, (t - o) / 1320);
            (n.forEach(e => {
              const count = String(Math.round(+e.dataset.count * (1 - (1 - r) ** 3)));
              if (e.textContent !== count) e.textContent = count;
            }),
              r < 1 && requestAnimationFrame(e));
          });
        });
        let qe;
        (Te.observe(e(".stats")),
          z(0),
          Z.forEach((e, t) =>
            e.addEventListener("keydown", e => {
              if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
              e.preventDefault();
              const n = (t + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : 2)) % 3;
              (Z[n].focus({ preventScroll: !0 }), z(n));
            }),
          ),
          u.forEach((e, t) => e.style.setProperty("--item", t)),
          d.addEventListener("keydown", e => {
            "Tab" === e.key &&
              !e.shiftKey &&
              l.classList.contains("open") &&
              (e.preventDefault(), u[0].focus({ preventScroll: !0 }));
          }),
          l.addEventListener("keydown", e => {
            "Tab" === e.key &&
              l.classList.contains("open") &&
              ((e.shiftKey && document.activeElement === u[0]) ||
                (!e.shiftKey && document.activeElement === u.at(-1))) &&
              (e.preventDefault(), m(!1), d.focus({ preventScroll: !0 }));
          }),
          window.ResizeObserver && new ResizeObserver(bDirty).observe(e("#main")));
        const je = e("#copy-address"),
          Ie = e("#direct-email");
        (n.contactEmail &&
          ((Ie.textContent = n.contactEmail), (Ie.href = e(".send-mail").href = "mailto:" + n.contactEmail)),
          je.addEventListener("click", async () => {
            let t = !1;
            try {
              (await navigator.clipboard.writeText(n.contactEmail), (t = !0));
            } catch {
              const e = document.createRange(),
                n = window.getSelection();
              (e.selectNodeContents(Ie), n.removeAllRanges(), n.addRange(e));
              try {
                t = document.execCommand("copy");
              } catch { }
              t && n.removeAllRanges();
            }
            t
              ? (a("Email address copied."),
                je.classList.add("copied"),
                e("use", je).setAttribute("href", "#verify"),
                clearTimeout(qe),
                (qe = setTimeout(() => {
                  (je.classList.remove("copied"), e("use", je).setAttribute("href", "#copy-icon"));
                }, 2300)))
              : a("Email address selected. Use Copy to save it.");
          }));
        const Pe = new VisibilityObserver(
          e => {
            for (const t of e) t.target.classList.toggle("out-of-view", !t.isIntersecting);
          },
          { rootMargin: "-54px 0px -16px" },
        );
        t("main > section").forEach(e => Pe.observe(e));
      })(),
      (() => {
        "use strict";
        const e = (e, t = document) => t.querySelector(e),
          t = (e, t = document) => [...t.querySelectorAll(e)],
          n = (e, t, n, o) => {
            const r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            return (
              r.setAttribute("class", t),
              r.setAttribute("aria-hidden", "true"),
              r.setAttribute("focusable", "false"),
              r.setAttribute("viewBox", n),
              (r.innerHTML = o),
              e.appendChild(r),
              r
            );
          };
        const s = e("#about .side-profile");
        nearSection(s, () => {
          const e =
            [
              "M162 81C335 -10 657 -30 766 316L755 430 724 541Q716 569 662 555L556 522Q501 598 592 716",
              "M545 239Q531 122 496 113Q371 52 288 187Q451 190 545 239L766 316",
              "M288 187Q220 210 238 317M181 126Q252 63 410 99M470 320C470 177 276 134 242 280M491 325Q555 326 600 382",
              "M529 235Q507 365 755 430M495 327L477 451Q603 489 680 548M496 359L598 410Q637 445 636 483Q651 536 717 549",
              "M477 451L492 494L441 503 391 483 289 459Q216 414 234 326",
              "M439 498Q455 551 493 614L525 693M461 491Q508 527 523 688M483 493Q535 545 545 704M547 532Q528 639 566 681",
              "M83 143Q195 26 318 129Q216 215 148 134Q128 122 83 143ZM44 219Q121 85 235 193Q172 261 88 206Q63 197 44 219Z",
              "M32 299Q76 181 237 276Q193 324 126 300Q47 260 32 299ZM45 366Q87 255 240 345Q207 426 94 357Q70 354 45 366Z",
              "M76 426Q96 354 250 403Q251 447 174 430Q104 405 76 426ZM119 461Q143 409 319 487Q290 524 223 497Q174 461 119 461Z",
              "M160 681L269 574Q307 598 442 647L604 728 658 827Q449 689 315 658Q238 637 160 681",
              "M2 887Q19 734 157 681Q237 656 343 725L465 889M61 887Q85 722 206 746Q331 765 383 889",
              "M102 742Q117 701 164 686L220 694 206 714 108 746ZM336 723L407 701 472 745 554 887",
            ]
              .map(e => '<path d="' + e + '"/>')
              .join("") +
            '<g transform="translate(355 344) scale(.92 1)">' +
            [55, 76, 89, 108, 120].map(e => '<circle r="' + e + '"/>').join("") +
            '<circle r="101" stroke-width="8" stroke-dasharray="2 7"/><path d="M-146 0H147M0 -151V138" stroke-dasharray="7 8"/></g>';
          n(s, "profile-lines", "0 0 887 887", e);
          const t = document.createElement("i");
          ((t.className = "profile-sweep"), t.setAttribute("aria-hidden", "true"), s.append(t));
        });
        const i = e("#stack .chip-stage");
        nearSection(
          i,
          () => {
            const o = [];
            for (let e = 0; e < 8; e++) {
              const t = 110 + 41 * e,
                n = -85 - 25 * e,
                r = 982 - 31 * e,
                s =
                  "M" +
                  (440 + 14 * e) +
                  " " +
                  (580 + 6 * e) +
                  " L" +
                  (t + 75) +
                  " " +
                  (675 + 17 * e) +
                  " H" +
                  t +
                  " L" +
                  (t - 64) +
                  " " +
                  r +
                  " H" +
                  n;
              (o.push('<path d="' + s + '"/><circle cx="' + n + '" cy="' + r + '" r="5"/>'),
                e % 3 == 0 &&
                o.push(
                  '<path pathLength="100" class="pcb-pulse" style="--offset:-' + 0.65 * e + 's" d="' + s + '"/>',
                ));
            }
            const r = o.join("");
            (i.prepend(
              n(i, "pcb", "0 0 1000 1000", r + '<g transform="translate(1000 0) scale(-1 1)">' + r + "</g>"),
            ),
              t(".lines [data-edge]", i).forEach(t => {
                const n = e("path", t).cloneNode();
                (n.setAttribute("class", "signal"), n.setAttribute("pathLength", "100"), t.prepend(n));
              }));
          },
          "320px 0px",
        );
      })(),
      (() => {
        "use strict";
        const e = document.documentElement;
        nearSection(document.querySelector("#credentials"), () => {
          [...document.querySelectorAll("#credentials .cert")].forEach((t, n) => {
            const o = t.querySelector("svg.icon");
            if (!o) return;
            const r = [14, 18, 12, 16, 21, 15][n % 6];
            function s(e, t, n) {
              return (
                (o = o => {
                  const s = (o * Math.PI) / 210,
                    i = e + t * Math.cos(s * r + n);
                  return (
                    (o ? "L" : "M") + (50 + i * Math.cos(s)).toFixed(1) + " " + (50 + i * Math.sin(s)).toFixed(1)
                  );
                }),
                Array.from({ length: 421 }, (e, t) => o(t)).join("") + "Z"
              );
              var o;
            }
            ((o.parentNode.firstElementChild.outerHTML = `<svg viewBox="0 0 100 100" fill="none" stroke="#245cff"><circle cx="50" cy="50" r="30" opacity=".45"/><circle cx="50" cy="50" r="47" stroke-width="2" stroke-dasharray="1 4" opacity=".5"/><path d="${s(37.5, 6.7, 0)}" stroke-width="1.45"/><path d="${s(37.5, 6.7, 0.65 * Math.PI)}" opacity=".62" stroke-width="1.45"/><path d="${s(37.5, 6.7, 1.31 * Math.PI)}" opacity=".42" stroke-width="1.25"/></svg>`),
              t.style.setProperty("--delay", (n % 3) * 0.035 + "s"),
              t.addEventListener(
                "pointermove",
                n => {
                  if (e.classList.contains("paused") || "touch" === n.pointerType) return;
                  const o = t.getBoundingClientRect();
                  t.style.setProperty("--glint-x", ((100 * (n.clientX - o.left)) / o.width).toFixed(1) + "%");
                },
                { passive: !0 },
              ));
          });
        });
      })(),
      (() => {
        const e = document.getElementById("experience");
        if (!e) return;
        const t = Array.from(e.querySelectorAll(".xp-role"));
        if (!t.length) return;
        const n = matchMedia("(prefers-reduced-motion: reduce)");
        let o = !1,
          r = 0,
          s = -1,
          i = -1,
          lastU = -1,
          lastN = null;
        const a = () => !document.documentElement.classList.contains("paused") && !n.matches;
        function c() {
          r = 0;
          const n = a(),
            o = t.map(e => e.getBoundingClientRect()),
            c = Math.min(0.43 * window.innerHeight, o.at(-1).top + 11),
            l = t.findIndex(e => e.matches(":focus-within") && e.querySelector("summary:focus-visible")),
            d = l >= 0 ? l : s >= 0 ? s : i,
            u = d >= 0 ? d : o.reduce((e, t, n) => (t.top + 11 <= c ? n : e), 0);
          for (const [e, r] of t.entries()) {
            if ((r.classList.toggle("xp-current", e === u), e === t.length - 1)) continue;
            const s = (c - o[e].top - 11) / Math.max(o[e].height, 1),
              i = (100 * (n ? (d >= 0 ? Number(e < u) : Math.max(0, Math.min(1, s))) : 1)).toFixed(2) + "%";
            r.style.getPropertyValue("--xp-fill") !== i && r.style.setProperty("--xp-fill", i);
          }
          (u !== lastU || n !== lastN) &&
            ((lastU = u),
              (lastN = n),
              e.style.setProperty("--shift", [-9, 8, 26][u] + "deg"),
              e.style.setProperty("--xp-angle", (n ? 13 * (u - 1) : 0) + "deg"));
        }
        function l() {
          r || !o || document.hidden || (r = requestAnimationFrame(c));
        }
        function d() {
          (cancelAnimationFrame(r), (r = 0), e.classList.toggle("xp-visible", o && !document.hidden && a()), l());
        }
        t.forEach((e, t) => {
          (e.addEventListener("pointerenter", e => {
            "mouse" === e.pointerType && ((s = t), l());
          }),
            e.addEventListener("pointerleave", () => {
              ((s = -1), l());
            }),
            e.addEventListener("focusin", l),
            e.addEventListener("focusout", l),
            e.querySelector("summary").addEventListener("click", () => {
              ((i = t), l());
            }));
        });
        const u = window.ResizeObserver ? new ResizeObserver(l) : null;
        (t.forEach(e => u?.observe(e)),
          new VisibilityObserver(([e]) => {
            ((o = e.isIntersecting), d());
          }).observe(e),
          window.addEventListener(
            "scroll",
            () => {
              ((i = -1), a() && l());
            },
            { passive: !0 },
          ),
          window.addEventListener("resize", l, { passive: !0 }),
          document.addEventListener("motionchange", d),
          document.addEventListener("visibilitychange", d),
          n.addEventListener("change", d));
      })(),
      (() => {
        const e = document.querySelector(".hero a.resume"),
          t = document.getElementById("resume-view");
        if (!e || !t || "function" != typeof t.showModal) return;
        let n;
        (e.setAttribute("aria-haspopup", "dialog"),
          e.setAttribute("aria-controls", t.id),
          (t.querySelector(".cv-actions a").href = e.href),
          e.addEventListener("click", e => {
            e.defaultPrevented ||
              0 !== e.button ||
              e.ctrlKey ||
              e.metaKey ||
              e.shiftKey ||
              e.altKey ||
              (t.showModal(), e.preventDefault(), (t.scrollTop = 0), (t.querySelector(".cv-body").scrollTop = 0));
          }));
        const o = () => {
          t.open &&
            !n &&
            ((n = t.querySelector(".cv-page").cloneNode(!0)),
              n.classList.add("cv-print"),
              n.setAttribute("aria-hidden", "true"),
              document.body.appendChild(n));
        },
          r = () => {
            (n?.remove(), (n = null));
          },
          s = t.querySelector(".cv-actions button");
        ((s.hidden = "function" != typeof window.print),
          s.addEventListener("click", () => {
            (o(), window.print());
          }),
          window.addEventListener("beforeprint", o),
          window.addEventListener("afterprint", r),
          t.addEventListener("close", r));
      })(),
      (() => {
        "use strict";
        const e = document.querySelector(".turbine"),
          t = document.querySelector(".hero"),
          n = e.getContext("2d", { alpha: !0 });
        if (!n) return;
        const { sin: o, cos: r, PI: s, abs: i, pow: a, min: c, max: l, exp: d, round: u } = Math,
          p = 2 * s,
          bladeCount = matchMedia("(pointer:coarse), (max-width:760px)").matches ? 88 : 116,
          h = Array.from({ length: bladeCount }, (_, i) => ({ i, q: (p * i) / bladeCount })),
          // Reuse these coordinates for every face instead of allocating ~1000
          // short-lived arrays on every redraw of the turbine.
          face = () => Array.from({ length: 4 }, () => [0, 0]),
          front = face(),
          back = face(),
          f = Array.from(document.querySelectorAll("dialog")),
          m = () => f.some(e => e.open),
          g = matchMedia("(pointer:coarse), (max-width:760px)");
        let v = 0,
          b = 0,
          w = 0,
          S = 0,
          Q = 0,
          C = 0,
          T = 0,
          q = 0,
          j = 0,
          I = 0;
        let mounted = false,
          visible = false,
          needsResize = true;
        let lastFrame = 0,
          frame = 0,
          resumeTimer = 0,
          drawTime = 0,
          heroHeight = 1;
        const R = () => document.documentElement.classList.contains("paused"),
          F = (e, t = 0) =>
            "rgb(" + u(0.94 * e + 5 * t) + "," + u(e + 6 + 12 * t) + "," + u(1.045 * e + 15 + 36 * t) + ")";
        function H() {
          if (!I) return;
          const e = I / 1554;
          (n.setTransform(e, 0, 0, e, 0, 0), n.clearRect(0, 0, 1554, 1554));
          const t = 0.028 * o(0.55 * v) - 0.405 + 0.08 * q - 0.105 * b,
            s = 0.97 + 0.045 * o(0.61 * v) + 0.05 * j - 0.17 * b,
            c = r(t),
            u = o(t),
            f = r(s),
            m = o(s),
            g = 0.148 * v + 1.95 * b + 0.14 * q,
            y = (v * p) / 5.4 + 0.76,
            L = R() ? 1 : 1 - d(3.7 * -v);
          (n.translate(793, 687), n.transform(c, u, -u, c, 0, 0));
          for (const E of h) {
            const M = E.q + g;
            ((E.u = r(M)), (E.v = o(M)), (E.t = M), (E.depth = E.v * m));
          }
          h.sort((e, t) => e.depth - t.depth);
          for (const x of h) {
            const { t: k, u: A, v: S, i: C } = x,
              T = 1.5 * k - 0.58 * g + 0.31 * o(0.51 * v) + 0.36 + 0.18 * j,
              P = r(T),
              H = o(T),
              N = a(l(0, r(k - y)), 20),
              O = Q * a(l(0, r(k - 3.25)), 14),
              B = C % (bladeCount / 4) < 2 || O > 0.52,
              V = 484 + 22 * r(2 * k + 0.24) + 16 * N + 17 * w - 78 * (1 - L),
              D = (145 + 12 * r(3 * k + y) + 10 * w) * (0.6 + 0.4 * L),
              K = 92 + 15 * o(2 * k - 0.4 * v),
              Y = 4.4;
            function project(out, e, t, n) {
              const o = V + e * P - t * H,
                r = e * H + t * P,
                s = o * S + n * A,
                i = 2460 / (2460 - s * m - r * f);
              out[0] = (o * A - n * S) * i;
              out[1] = (s * f - r * m) * i;
              return out;
            }
            const X = A > 0 ? Y : -Y,
              U = front,
              W = project(U[0], -D, -K, X),
              Z = project(U[1], D, -K, X),
              z = project(U[2], D, K, X),
              G = project(U[3], -D, K, X),
              _ = a(i(r(2 * T + k - 0.45 + 0.23 * q)), 9),
              J = a(i(o(k + 1.92 + 0.24 * j)), 3),
              ee = 9 + 64 * O + 46 * J + 93 * _ + 12 * i(A),
              te = n.createLinearGradient(W[0], W[1], z[0], z[1]);
            (te.addColorStop(0, B ? "#001241" : F(9)),
              te.addColorStop(0.36, B ? "#0234ed" : F(0.43 * ee)),
              te.addColorStop(0.71, B ? "#367bff" : F(ee + 16, 1.8 * N)),
              te.addColorStop(1, B ? "#041cd1" : F(0.26 * ee, N)),
              n.beginPath(),
              n.moveTo(W[0], W[1]),
              n.lineTo(Z[0], Z[1]),
              n.lineTo(z[0], z[1]),
              n.lineTo(G[0], G[1]),
              n.closePath(),
              (n.fillStyle = te),
              n.fill());
            const ne = back;
            project(ne[0], -D, -K, -X);
            project(ne[1], D, -K, -X);
            project(ne[2], D, K, -X);
            project(ne[3], -D, K, -X);
            for (let oe = 0; oe < 4; oe++) {
              const re = (oe + 1) % 4,
                se = U[oe],
                ie = U[re],
                ae = ne[re],
                ce = ne[oe];
              if (((ie[0] - se[0]) * (ae[1] - se[1]) - (ie[1] - se[1]) * (ae[0] - se[0])) * X < 0) continue;
              const le = 18 + 56 * i(oe % 2 == 0 ? -H * S * m + P * f : P * S * m + H * f) + 82 * _ + 24 * J;
              (n.beginPath(),
                n.moveTo(se[0], se[1]),
                n.lineTo(ie[0], ie[1]),
                n.lineTo(ae[0], ae[1]),
                n.lineTo(ce[0], ce[1]),
                n.closePath(),
                (n.fillStyle = B ? "#2a92ff" : F(0.95 * le, 1.6 * N)),
                n.fill(),
                n.beginPath(),
                n.moveTo(se[0], se[1]),
                n.lineTo(ie[0], ie[1]),
                (n.lineWidth = B ? 3.7 : 1.7),
                (n.strokeStyle = B ? "#95f4ff" : N > 0.83 ? "#68c6ff" : F(le + 92, N)),
                n.stroke());
            }
          }
        }
        // The portfolio header can cover the very last strip of the hero. Treat
        // that as off-screen rather than rendering hundreds of invisible faces.
        function canDraw() {
          return mounted && visible && !document.hidden && !m();
        }
        function stop() {
          if (frame) cancelAnimationFrame(frame);
          frame = lastFrame = 0;
        }
        function resize() {
          needsResize = true;
          schedule();
        }
        function schedule() {
          if (!canDraw()) {
            stop();
            return;
          }
          if (!frame && !resumeTimer) frame = requestAnimationFrame(render);
        }
        function render(now) {
          frame = 0;
          if (!canDraw() || resumeTimer) return;
          const paused = R();
          if (needsResize) {
            const width = e.clientWidth;
            if (!width) return;
            heroHeight = Math.max(1, t.clientHeight);
            const limit = g.matches || width < 680 ? 660 : 960;
            const size = Math.min(limit, Math.round(width * Math.min(1.5, window.devicePixelRatio || 1)));
            if (size !== I) e.width = e.height = I = size;
            needsResize = false;
          }
          if (!paused) {
            frame = requestAnimationFrame(render);
            if (lastFrame && now - lastFrame < (drawTime > 10 ? 48 : 32)) return;
            const dt = lastFrame ? Math.min(0.065, (now - lastFrame) / 1000) : 0.016;
            lastFrame = now;
            v += dt;
            const ease = 1 - Math.exp(-5.5 * dt);
            Q += (S - Q) * ease;
            q += (C - q) * ease;
            j += (T - j) * ease;
            b += (Math.min(1, Math.max(0, window.scrollY / heroHeight)) - b) * ease;
            w *= Math.exp(-3 * dt);
          }
          const start = performance.now();
          H();
          drawTime = 0.88 * drawTime + 0.12 * (performance.now() - start);
        }
        function onScroll() {
          if (!visible || R()) return;
          stop();
          clearTimeout(resumeTimer);
          resumeTimer = setTimeout(() => {
            resumeTimer = 0;
            schedule();
          }, 100);
        }
        (t.addEventListener(
          "pointermove",
          e => {
            "touch" !== e.pointerType &&
              ((C = (2 * e.clientX) / innerWidth - 1), (T = (2 * e.clientY) / innerHeight - 1));
          },
          { passive: !0 },
        ),
          t.addEventListener("pointerleave", () => {
            C = T = 0;
          }));
        for (const e of t.querySelectorAll(".lead button")) {
          const t = () => {
            ((S = 1), (w = 0.8));
          },
            n = () => {
              S = 0;
            };
          (e.addEventListener("pointerenter", t),
            e.addEventListener("focus", t),
            e.addEventListener("pointerleave", n),
            e.addEventListener("blur", n));
        }
        function V() {
          if (mounted) return;
          mounted = true;
          document.removeEventListener("unveil", V);
          document.removeEventListener("lockend", V);
          if (document.documentElement.classList.contains("unveiling")) v = 2.12;

          if (window.ResizeObserver) {
            const dimensions = new ResizeObserver(resize);
            dimensions.observe(e);
            dimensions.observe(t);
          } else window.addEventListener("resize", resize, { passive: true });
          const view = new VisibilityObserver(
            entries => {
              const item = entries[entries.length - 1];
              visible = item.isIntersecting && item.intersectionRatio >= 0.1;
              if (!visible) {
                clearTimeout(resumeTimer);
                resumeTimer = 0;
              }
              schedule();
            },
            { rootMargin: "-54px 0px 0px", threshold: 0.1 },
          );
          view.observe(e);
        }
        t.addEventListener("click", event => {
          if (!event.target.closest("button,a")) w = 1;
        });
        document.addEventListener("motionchange", schedule);
        document.addEventListener("visibilitychange", schedule);
        window.addEventListener("scroll", onScroll, { passive: true });
        f.forEach(dialog => dialog.addEventListener("close", schedule));
        document.documentElement.matches(".locking:not(.unveiling)")
          ? (document.addEventListener("unveil", V), document.addEventListener("lockend", V))
          : V();
      })(),
      nearSection(document.querySelector(".edu-book"), () => {
        function e(e, t, n) {
          const o = document.createElementNS("http://www.w3.org/2000/svg", t);
          for (const [e, t] of Object.entries(n)) o.setAttribute(e, t);
          return (e.append(o), o);
        }
        const t = document.querySelector(".edu-book svg"),
          n = [
            [593, [626]],
            [485, [445, 535, 627, 718, 808]],
            [373, [348, 441, 535, 627, 719, 808, 904]],
            [255, [445, 535, 627, 718, 808]],
            [147, [626]],
          ];
        n.forEach(([o, r], s) => {
          const i = n[s - 1];
          r.forEach((n, a) => {
            const c = 1.34 + 0.415 * s + 0.063 * Math.abs(a - (r.length - 1) / 2);
            if (
              (e(t, "circle", {
                class: "spark-point",
                cx: n,
                cy: o,
                r: 4 === s ? 40 : 2 === s ? 28 : 20,
                style: "--t:" + c + "s",
              }),
                !i)
            )
              return;
            const l = i[1].reduce((e, t) => (Math.abs(n - e) < Math.abs(n - t) ? e : t));
            (4 === s ? i[1] : [l]).forEach(r =>
              e(t, "path", {
                class: "spark-line",
                d: "M" + r + " " + i[0] + "L" + n + " " + o,
                pathLength: 100,
                style: "--t:" + (c - 0.58) + "s",
              }),
            );
          });
        });
      }),
      (() => {
        const e = document.getElementById("experience"),
          t = e?.querySelector(".xp-hand"),
          n = t?.querySelector("img");
        function o() {
          const n = [
            [
              0,
              "M102 282 Q112 265 119 239 Q133 219 143 154 L143 133 131 104 126 81 115 64",
              [
                [131, 104],
                [126, 81],
              ],
            ],
            [
              0,
              "M108 284 L125 247 Q143 208 155 137 L166 75 187 41 211 20",
              [
                [166, 75],
                [187, 41],
              ],
            ],
            [
              1,
              "M121 289 Q144 248 164 164 L176 124 208 66 246 38 283 20",
              [
                [208, 66],
                [246, 38],
              ],
            ],
            [
              2,
              "M135 296 Q154 244 184 190 L211 136 255 100 302 107 333 119 Q324 128 323 137",
              [
                [211, 136],
                [255, 100],
                [302, 107],
              ],
            ],
            [
              2,
              "M145 304 Q159 259 189 242 L230 200 296 173 335 157 Q324 146 323 137",
              [
                [230, 200],
                [296, 173],
              ],
            ],
          ]
            .map(
              ([e, t, n], o) =>
                `<g class="branch" data-drive="${e}" style="--stagger:${0.14 * (o - 4)}s">\n        <path d="${t}" stroke="#358aff" stroke-opacity=".57" stroke-width=".68"/>\n        <g class="pulse">\n          <path d="${t}" pathLength="100" stroke="#006aff" stroke-opacity=".46" stroke-width="4"/>\n          <path d="${t}" pathLength="100" stroke="#a7f1ff" stroke-width="1.1"/>\n        </g>\n        ${n.map(([e, t]) => `<g transform="translate(${e} ${t})">\n            <circle class="sensor" r="12" fill="url(#xp-led)"/>\n            <circle r="3.7" stroke="#69b3ff" stroke-width=".6"/>\n            <circle r="1.35" fill="#c8f7ff"/>\n          </g>`).join("")}\n      </g>`,
            )
            .join("");
          t.querySelector(".xp-energy").insertAdjacentHTML(
            "beforebegin",
            `<svg class="xp-circuit" viewBox="0 0 380 380" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">\n        <defs>\n          <radialGradient id="xp-led">\n            <stop stop-color="#abfaff"/>\n            <stop offset=".25" stop-color="#258aff" stop-opacity=".9"/>\n            <stop offset="1" stop-color="#0038ff" stop-opacity="0"/>\n          </radialGradient>\n        </defs>\n        ${n}\n        <path d="M98 273 Q117 271 137 295" stroke="#478aff" stroke-width="1.45"/>\n        <path d="M308 118 Q326 126 333 122 M310 162 Q326 149 337 153" stroke="#98edff" stroke-width="1.1"/>\n        <circle class="ring" cx="323" cy="137" r="12" stroke="#72caff" stroke-width=".85" vector-effect="non-scaling-stroke"/>\n      </svg><div class="xp-spot" aria-hidden="true"></div>`,
          );
          const o = [...e.querySelectorAll(".xp-role")],
            r = t.querySelectorAll(".branch"),
            s = t.querySelector(".xp-spot"),
            i = () => {
              const e = o.findIndex(e => e.classList.contains("xp-current"));
              r.forEach(t => t.classList.toggle("lit", +t.dataset.drive === (e < 0 ? 2 : e)));
            },
            a = new MutationObserver(i);
          (o.forEach(e => a.observe(e, { attributeFilter: ["class"] })), i());
          let c = !1;
          const l = () => s.classList.remove("tracking");
          new VisibilityObserver(([e]) => {
            ((c = e.isIntersecting), t.classList.toggle("transmitting", c), c || l());
          }).observe(t);
          let d = 0;
          (e.addEventListener(
            "pointermove",
            n => {
              "touch" !== n.pointerType &&
                c &&
                !d &&
                e.classList.contains("xp-visible") &&
                (d = requestAnimationFrame(() => {
                  d = 0;
                  const o = t.getBoundingClientRect(),
                    r = ((n.clientX - o.left) / o.width) * 100,
                    i = ((n.clientY - o.top) / o.height) * 100;
                  if (r < 9 || r > 94 || i < 3 || i > 85 || !c || !e.classList.contains("xp-visible")) return l();
                  ((s.style.transform = `translate(${(r - 17) / 0.34}%,${(i - 17) / 0.34}%)`),
                    s.classList.add("tracking"));
                }));
            },
            { passive: !0 },
          ),
            e.addEventListener("pointerleave", l),
            document.addEventListener("motionchange", l));
        }
        n &&
          !t.querySelector(".xp-circuit") &&
          (n.complete && n.naturalWidth ? o() : n.addEventListener("load", o, { once: !0 }));
      })());
