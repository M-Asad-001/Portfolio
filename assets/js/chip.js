(() => {
      "use strict";
      const e = Math.PI,
        t = 2 * e,
        f = [176, 408, 514, 627, 721],
        n = [384, 370, 374, 376, 392],
        c = [0.391, 0.381, 0.365, 0.352, 0.341],
        o = 0.843,
        a = 0.233,
        r = [88, 160, 824, 396],
        i = (e, t, f, n) => "rgba(" + e + "," + t + "," + f + "," + n + ")";
      function s(e, t) {
        return (
          t.forEach((f, n) =>
            Array.isArray(f) ? e.addColorStop(f[0], f[1]) : e.addColorStop(n / (t.length - 1), f),
          ),
          e
        );
      }
      function l(e, t, f, n) {
        return s(e.createLinearGradient(...t, ...f), n);
      }
      function d(e, t, f = !0) {
        (e.beginPath(), e.moveTo(...t[0]));
        for (let f = 1; f < t.length; f++) e.lineTo(...t[f]);
        f && e.closePath();
      }
      function b(e, t, f, n = 1) {
        (t && ((e.fillStyle = t), e.fill()), f && ((e.lineWidth = n), (e.strokeStyle = f), e.stroke()));
      }
      function u(e, t, f, n, c) {
        (d(e, t), b(e, f, n, c));
      }
      function h(e, t, f, n) {
        (d(e, t, !1), b(e, null, f, n));
      }
      function m(e, t, f, n, c, o, a, r, i) {
        (e.beginPath(), e.roundRect ? e.roundRect(t, f, n, c, o) : e.rect(t, f, n, c), b(e, a, r, i));
      }
      function g(e, f, n, c, o, a, r) {
        (e.beginPath(), e.arc(f, n, c, 0, t), b(e, o, a, r));
      }
      function p(e, t, f, n, c, o, a = 0) {
        (e.save(),
          e.translate(t, f),
          e.rotate(a),
          e.scale(n, c),
          (e.fillStyle = s(e.createRadialGradient(0, 0, 0, 0, 0, 1), o)),
          e.fillRect(-1, -1, 2, 2),
          e.restore());
      }
      function v(f, s) {
        const [v, M, w, y] = r,
          A = (function (e, t) {
            const f = document.createElement("canvas");
            return ((f.width = Math.ceil(e)), (f.height = Math.ceil(t)), f);
          })(w * s, y * s),
          E = A.getContext("2d");
        (E.scale(s, s), E.translate(-v, M), (E.lineCap = "round"), (E.lineJoin = "round"));
        let x = 739 * f + 14;
        const P = () => (x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296,
          T = c[f],
          C = n[f],
          L = C / 2,
          R = (e, t, f = 0) => [500 + e - o * t, e * a + t * T - f];
        function S(e, t) {
          (E.save(), E.transform(1, a, -0.843, T, 500, -e), t(), E.restore());
        }
        function q(e, t, f, n, c, o, a, r, i = 1) {
          S(c, () => m(E, e, t, f, n, o, a, r, i));
        }
        function F(e, t, f, n, c, r, i, s, d, h = 1, m = null, g = 0.7) {
          const p = R(e, t, c),
            v = R(e + f, t, c),
            M = R(e + f, t + n, c),
            w = R(e, t + n, c),
            y = e => [e[0], e[1] + r],
            A = y(w),
            x = y(M),
            P = y(v);
          if (h <= 1.1) (u(E, [w, M, x, A], s), u(E, [M, v, P, x], d), u(E, [p, v, M, w], i, m, g));
          else {
            const y = 0.76 * h;
            (E.beginPath(),
              E.moveTo(...p),
              E.lineTo(...v),
              E.lineTo(P[0], P[1] - y),
              E.quadraticCurveTo(...P, P[0] - y, P[1] + (y * T) / o),
              E.lineTo(x[0] + h * o, x[1] - h * T),
              E.quadraticCurveTo(...x, x[0] - h, x[1] - a * h),
              E.lineTo(A[0] + y, A[1] + y * a),
              E.quadraticCurveTo(...A, A[0], A[1] - y),
              E.lineTo(...w),
              E.closePath(),
              b(E, s),
              E.save(),
              E.clip(),
              u(
                E,
                [
                  [M[0] - 0.25, M[1] - 3],
                  [v[0] + 2, v[1] - 4],
                  [P[0] + 2, P[1] + 2],
                  [x[0] - 0.25, x[1] + 4],
                ],
                d,
              ));
            const C = (e, t, f, n, c) => {
              const o = l(E, [e - n, 0], [e + n, 0], c);
              ((E.fillStyle = o), E.fillRect(e - n, t - n, 2 * n, f + 2 * n));
            };
            (C(M[0], M[1], r, h, ["#02041200", "#04091556", "#dde9ff5a", "#050a1a00"]),
              C(v[0], v[1], r, 0.8 * h, ["#ffffff00", "#fafbff26", "#fff8", "#fff0"]),
              C(w[0], w[1], r, 0.8 * h, ["#ffffff00", "#fff9", "#f7faff26", "#fff0"]),
              E.restore(),
              q(e, t, f, n, c, h, i, m, g));
          }
          return { A: p, B: v, C: M, D: w };
        }
        const I = ["#86653e", "#ffe4a4", "#ba915b", "#f5ddae", "#826243"],
          N = ["#737e8e", "#ced7e0", "#fff", "#878f9b", "#e5ecf4", "#86919f"];
        function B(e) {
          return l(E, [143, 0], [855, 0], e);
        }
        function z(e, t, f, n) {
          (E.save(), d(E, e), E.clip());
          const c = e[0],
            o = [e[1][0] - e[0][0], e[1][1] - e[0][1]],
            a = e[3][1] - c[1];
          for (let e = 0; e < t; e++) {
            const e = P(),
              t = e + 0.36 * P(),
              r = c[0],
              s = c[1] + P() * a;
            h(
              E,
              [
                [r + e * o[0], s + e * o[1]],
                [r + t * o[0], s + t * o[1]],
              ],
              P() > 0.37 ? i(255, 255, 255, P() * f) : i(0, 0, 10, P() * f),
              n * P() + 0.3,
            );
          }
          E.restore();
        }
        function O(e) {
          const t = e ? 15 : 9,
            f = e ? 68 : 55,
            n = e ? 20 : 15,
            c = e ? 6.8 : 11.5,
            a = e ? 0 : 38,
            r = (C - c - a) / (n - 1),
            s = l(
              E,
              [140, 0],
              [535, 0],
              e
                ? ["#c4ced7", "#818b93", "#aeb9c6", "#757e87", "#bac5d0", "#6e7784"]
                : ["#707a89", "#303741", "#3f454f", "#171b25", "#272c38"],
            ),
            d = l(
              E,
              [525, 0],
              [854, 0],
              e
                ? ["#f0f4f9", "#929fad", "#67737e", "#8c939d", "#dfe6ef", "#9ca7b4", "#65717e", "#b1b8c0"]
                : ["#151923", "#39424e", "#66717e", "#384451", "#262d37"],
            ),
            b = l(E, R(-L, L), R(L, -L), ["#0c111b", "#303744", "#080b11", "#0a0c10", "#39424c"]);
          F(-L, -L, C, C, -f, t, b, s, d, 7, "#eff7ff99", 0.8);
          for (let i = 0; i < n; i++) {
            const s = i * r - L,
              b = c + (i === n - 1 ? a : 0),
              u = R(s, -L),
              m = R(s + b, -L),
              g = R(s + b, L),
              p = R(s, L),
              v = T / o,
              M = 1 / (1 + v * v),
              w = l(
                E,
                m,
                [m[0] + f * M * v, m[1] + f * M],
                e
                  ? ["#9ea9b6", "#515b67", "#2c333f", "#191f29", "#0b0e17", "#090b11"]
                  : ["#494f57", "#20242a", "#13151a", "#0c0d10", "#04050a"],
              ),
              y = l(
                E,
                [p[0] - 0.25, p[1]],
                [g[0], g[1]],
                e
                  ? ["#dce4f0", "#f9fbff", "#bec7d2", "#858e96", "#4c5764"]
                  : ["#9ea7b0", "#777f8b", "#484e5b", "#282d37"],
              ),
              A = l(
                E,
                p,
                u,
                e
                  ? ["#f8fcff", "#93a0ac", "#bcc6cd", "#f9fdff", "#e5e9ed", "#b6bdc5", "#eff4fa"]
                  : ["#b2bac7", "#76808d", "#65707e", "#4c5461", "#848b92", "#424c56"],
              );
            if (
              (F(
                s,
                -L,
                b,
                C,
                0,
                f + 0.55,
                A,
                y,
                i === n - 1 ? d : w,
                e ? 2.8 : 3.8,
                e ? "#fcffff" : "#c7d0e0",
                e ? 0.75 : 0.58,
              ),
                i !== n - 1)
            )
              (h(
                E,
                [
                  [g[0] - 0.15, g[1] + 1],
                  [g[0] - 0.15, g[1] + f - 2],
                ],
                "#03050965",
                0.95,
              ),
                e &&
                h(
                  E,
                  [
                    [p[0] + 0.9, p[1] + 0.5],
                    [p[0] + 0.9, p[1] + f - 2],
                  ],
                  "#f7fbffc0",
                  0.92,
                ));
            else {
              const n = [g[0] + 3, g[1] + 1],
                c = [m[0] - 0.2, m[1] + 2];
              (z([n, c, [c[0], c[1] + f + t], [n[0], n[1] + f + t]], 420, e ? 0.095 : 0.085, 0.45),
                h(
                  E,
                  [
                    [g[0] + 1, g[1] + 2],
                    [m[0] - 2, m[1] + 2],
                  ],
                  e ? "#f7fbffdd" : "#d4deeb7d",
                  1.15,
                ),
                h(
                  E,
                  [
                    [g[0] + 1, g[1] + 4],
                    [g[0] + 1, g[1] + f + t - 4],
                  ],
                  "#0b152560",
                  1.1,
                ));
            }
            if (i < n - 1) {
              const t = R(s + r, L);
              h(
                E,
                [
                  [g[0], g[1] + f - 1],
                  [g[0] + 1, g[1] + f + 0.3],
                  [t[0] - 0.8, t[1] + f],
                  [t[0], t[1] + f - 2],
                ],
                e ? "#edf4ffbc" : "#a1a9b44a",
                1,
              );
            }
          }
          const u = R(-L, L, -f - 1),
            g = R(L, L, -f - 1);
          (z([u, g, [g[0], g[1] + t], [u[0], u[1] + t]], 120, 0.18, 0.6),
            e ||
            (function (e, t, f = !1) {
              S(0, () => {
                (E.save(),
                  m(E, -L, -L, C, C, 11),
                  E.clip(),
                  p(E, -29, -24, 327, 294, [
                    f ? i(7, 57, 213, t) : i(1, 5, 15, t),
                    [0.42, f ? i(7, 41, 171, 0.72 * t) : i(2, 5, 10, 0.79 * t)],
                    "rgba(1,5,15,0)",
                  ]),
                  E.restore());
              });
            })(0, 0.95));
        }
        function k() {
          const e = l(E, R(-L, L), R(L, -L), ["#77818a", "#303541", "#131820", "#12161d", "#323a45", "#8d99a8"]),
            t = B(["#38404b", "#10141c", "#070b14", "#485567"]),
            f = B(["#535a65", "#232936", "#111622", "#424955", "#111823"]),
            { D: n, C: c, B: o } = F(-L, -L, C, C, 0, 16, e, t, f, 10, "#f3f5f9bd", 1.55);
          (z([n, c, [c[0], c[1] + 16], [n[0], n[1] + 16]], 330, 0.14, 0.47),
            z([c, o, [o[0], o[1] + 16], [c[0], c[1] + 16]], 330, 0.14, 0.47),
            (function (e, t, f, n = 1) {
              S(0, () => {
                (E.save(), m(E, -L, -L, C, C, 11), E.clip());
                for (let e = 0; e < t; e++)
                  ((E.fillStyle =
                    P() > 0.44 ? "rgba(255,255,255," + P() * f + ")" : "rgba(0,7,20," + P() * f + ")"),
                    E.fillRect(P() * C - L, P() * C - L, n * (0.4 + P()), n));
                E.restore();
              });
            })(0, 6e3, 0.17, 0.87),
            S(0, () => {
              for (let e = 0; e < 54; e++) {
                const e = (P() - 0.5) * (C - 45),
                  t = 20 * P(),
                  f = 120 * P() + 20,
                  n = P() > 0.5 ? 1 : -1;
                h(
                  E,
                  [
                    [e, n * f],
                    [e, n * (f - t)],
                    [0.75 * e, n * (f - t - 0.25 * Math.abs(e))],
                    [0.75 * e, 15 * n],
                  ],
                  P() > 0.8 ? "#947b4a45" : "#8899c81e",
                  0.75,
                );
              }
            }));
        }
        function D(e, t, f, n, c = 0, o = 5) {
          const a = R(e, t, c + o),
            r = l(E, a, R(e + f, t + n, c + o), ["#655e54", "#2b2b2b", "#5e5e5a"]),
            i = l(E, R(e, t + n, c + o), R(e + f, t, c + o), I),
            s = l(E, R(e, t + n, c + o), R(e + f, t, c + o), N);
          (q(e - 1.5, t - 1.5, f + 3, n + 3, c, 1.2, "#0b0d10b8"),
            F(e, t, f, n, c + o, o, r, "#201e1a", "#2a2a27", 0.3, "#c9a77488", 0.4));
          const d = P() > 0.55 ? i : s;
          if (f > n)
            for (const a of [e, e + f - 2.7])
              F(a, t - 0.25, 2.7, n + 0.5, c + o + 0.4, o, d, "#938575", "#d0b58c", 0.2, "#fedcaa99", 0.35);
          else
            for (const a of [t, t + n - 2.7])
              F(e - 0.25, a, f + 0.5, 2.7, c + o + 0.4, o, d, "#9c9181", "#c3ae8c", 0.2, "#fff9", 0.3);
        }
        return (
          0 === f && O(!0),
          1 === f &&
          (function () {
            (k(),
              S(1, () => {
                for (let t = 0; t < 4; t++) {
                  E.rotate(e / 2);
                  for (let e = 0; e < 62; e++) {
                    const t = 3.8 * e - 117;
                    (g(E, t, 133, 0.75, "#e5d8a7"), e % 2 == 0 && g(E, t, 161, 1.1, "#decda3"));
                  }
                }
              }));
            for (let e = 0; e < 19; e++) {
              const t = 13.65 * e - 132 + (e > 8 ? 7 : 0),
                f = 5 * P() + 11;
              (D(t, -161, 8, f, 0, 7), D(-162, t, f, 7, 0, 6));
            }
            const t = 127;
            (F(-t, -t, 254, 254, 7, 7, "#14191f", "#12141b", "#252930", 3.5, "#ebbe7c", 1.9),
              q(4 - t, 4 - t, 246, 246, 7.3, 2.4, "#161b24", "#453624", 0.7),
              F(
                -116,
                -116,
                232,
                232,
                12,
                4,
                l(
                  E,
                  [302, 56],
                  [680, -53],
                  ["#59606c", "#fafcff", "#949aa5", "#485060", "#18202d", "#111722", "#454e5b"],
                ),
                "#292d32",
                "#51422d",
                2,
                "#eac684",
                1.1,
              ),
              S(12, () => {
                const e = l(
                  E,
                  [-116, 116],
                  [116, -116],
                  [
                    "#28313e",
                    [0.11, "#fbfbf5"],
                    [0.21, "#9499a3"],
                    [0.39, "#545965"],
                    [0.58, "#2e3641"],
                    [0.83, "#202531"],
                    "#878e98",
                  ],
                );
                m(E, -115, -115, 230, 230, 2, e, "#ffd490", 1.55);
                for (let e = 1; e < 5; e++) {
                  const t = 46.4 * e - 116;
                  (h(
                    E,
                    [
                      [t, -116],
                      [t, 116],
                    ],
                    "#dac4948c",
                    0.73,
                  ),
                    h(
                      E,
                      [
                        [-116, t],
                        [116, t],
                      ],
                      "#dac4947f",
                      0.8,
                    ));
                }
                for (let e = 0; e < 36; e++) {
                  const t = 38 * Math.floor(e / 6) - 114;
                  e % 7 == 0 && m(E, t, (e % 6) * 38 - 113, 35, 35, 1, null, "#a8b9cf43", 0.6);
                }
              }));
            for (let e = 0; e < 19; e++) {
              const t = 13.8 * e - 130 + (e > 8 ? 8 : 0),
                f = 5 * P() + 10;
              (D(t, 145, 8, f, 0, 5.7), D(144, t, f, 7, 0, 5.7));
            }
            for (const e of [-169, 145])
              for (const t of [-165, 149]) (D(t, e, 12, 6, 0, 3), D(t + 7, e + 10, 6, 4, 0, 2.5));
            S(0, () => {
              (m(E, -L, -L, C, C, 11),
                E.clip(),
                p(E, -61, -70, 288, 227, ["#00030ad9", "#02050968", "#0c0f1900"]));
            });
          })(),
          2 === f &&
          (function () {
            const e = R(-L, -L),
              t = R(L, -L),
              f = R(L, L),
              n = R(-L, L);
            p(E, 504, 70, 324, 93, ["#1139ff32", "#1d4bff00"], 0.056);
            const c = [
              "#1746ff",
              "#59b8ff",
              "#0532c9",
              "#071779",
              "#2967ff",
              "#89edff",
              "#02179c",
              "#003bff",
              "#07247b",
              "#008cff",
              "#c2fbff",
              "#2e60ff",
              "#0014cb",
            ],
              o = l(E, n, f, c),
              a = l(E, n, t, ["#83c2ffef", "#3355ffc5", "#1228acc9", "#001361cf", "#193be8db", "#357fffef"]),
              r = l(E, f, t, c.slice().reverse());
            (F(-L, -L, C, C, 0, 13, a, o, r, 3, "#92daff", 1.5),
              S(0, () => {
                (E.save(), m(E, 2 - L, 2 - L, C - 4, C - 4, 2), E.clip());
                for (let e = 0; e < 14; e++) {
                  const t = (e * C) / 14 - L,
                    f = 0.17 * P();
                  (m(E, t, -L, C / 14, C, 0, i(117, 198, 255, f)),
                    h(
                      E,
                      [
                        [t, -L],
                        [t, L],
                      ],
                      "#bfdfff30",
                      0.7,
                    ),
                    h(
                      E,
                      [
                        [-L, t],
                        [L, t],
                      ],
                      "#c0d9ff30",
                      0.7,
                    ));
                }
                for (let e = 0; e < 7; e++) m(E, -L, 58 * e - L, C, 27 + 12 * P(), 0, "#11177128");
                (p(E, -14, -30, 262, 236, ["#01105af9", "#001167c4", "#06158b00"]),
                  E.restore(),
                  m(E, 5 - L, 5 - L, C - 10, C - 10, 2, null, "#8ad8ff93", 0.95));
              }),
              E.save(),
              d(E, [e, t, f, n]),
              E.clip());
            for (let e = 0; e < 16; e++) {
              const t = 150 + 45 * e;
              ((E.fillStyle = i(192, 233, 255, e % 4 == 0 ? 0.15 : 0.026)),
                E.fillRect(t, -124, e % 4 == 0 ? 42 : 15, 235));
            }
            E.restore();
            for (let e = 0; e < 12; e++)
              for (const t of [R((C / 12) * e - L, L), R(L, (C / 12) * e - L)])
                h(E, [t, [t[0], t[1] + 11]], e % 2 == 0 ? "#01137366" : "#a1e2ff9e", 2.5);
            (h(E, [n, f, t], "#1750ff9c", 6),
              h(E, [n, f, t], "#bcecff", 1.8),
              h(
                E,
                [
                  [n[0] + 1, n[1] + 12],
                  [f[0], f[1] + 12],
                  [t[0] - 1, t[1] + 12],
                ],
                "#1c3fff",
                2.7,
              ),
              h(E, [t, [t[0], t[1] + 10]], "#d5f4ff", 1.5));
            for (const e of [0.23, 0.78]) {
              const t = L * (2 * e - 1),
                [f, n] = R(t, L);
              p(E, f, n, 64, 8, ["#e4f9ffe3", "#3998ff00"], 0.228);
            }
          })(),
          3 === f &&
          (function () {
            function f(e, t, f, n) {
              q(e - 4, t - 4, f + 11, n + 13, 1, 2, "#07090c9f");
              for (let c = 0; c < f / 5 - 1; c++)
                for (const f of [t - 5, t + n - 2])
                  F(e + 3 + 5 * c, f, 2.4, 6, 2.1, 2, "#c9b592", "#827567", "#aca296", 0);
              for (let c = 0; c < n / 5 - 1; c++)
                for (const n of [e - 5, e + f - 2])
                  F(n, t + 3 + 5 * c, 6, 2.4, 2.1, 2, "#f1d699", "#8f8065", "#988362", 0);
              const c = l(E, R(e, t + n), R(e + f, t), ["#1d2431", "#393f48", "#151920"]);
              (F(e, t, f, n, 10, 9, c, "#0c0f15", "#11141b", 2, "#91999b", 0.58),
                S(10.2, () => {
                  g(E, e + 5, t + 5, 1.5, "#c5b2949e");
                  for (let c = 0; c < 3; c++) {
                    const o = t + 0.45 * n + 3.5 * c;
                    h(
                      E,
                      [
                        [e + 0.28 * f, o],
                        [e + f * (0.48 + 0.32 * P()), o],
                      ],
                      "#9da6ab5b",
                      0.8,
                    );
                  }
                }));
            }
            (k(),
              S(0, () => {
                for (let t = -9; t <= 9; t++)
                  for (let f = -9; f <= 9; f++) {
                    if (Math.abs(t) + Math.abs(f) > 16) continue;
                    const n = 18.8 * t,
                      c = 18.8 * f;
                    (g(E, n, c, 5.7, "#00050ce8", "#8a919879", 1),
                      E.beginPath(),
                      E.arc(n, c, 6, 0.03, e - 0.03),
                      b(E, null, "#d2dae574", 1.15));
                  }
                for (let t = 0; t < 4; t++) {
                  const t = L - 19;
                  (E.rotate(e / 2),
                    g(E, t, t, 11, "#292b2d", "#151d27", 1),
                    g(E, t, t, 9.6, l(E, [t - 9, t], [t + 9, t], I), "#e4c69c", 1),
                    g(E, t, t, 5.9, "#060a12", "#ffeccf", 0.95));
                }
              }),
              f(-138, 3, 80, 43),
              f(-43, 6, 46, 47),
              f(39, 90, 43, 43),
              f(-154, 117, 31, 38),
              f(119, 120, 23, 26));
            for (let e = 0; e < 5; e++) for (let t = 0; t < 3; t++) D(15 * e - 14, 103 + 13 * t, 6, 9, 0, 3);
            function n(f, n) {
              const [c, o] = R(f, n),
                a = 14;
              p(E, c, o + 4, 36, 15, ["#000e", "#0000"]);
              const r = l(
                E,
                [c - a, o],
                [c + a, o],
                ["#ced5da", "#504e4b", "#222329", "#8d9094", "#cdd3d6", "#6b6a63"],
              );
              (E.beginPath(),
                E.ellipse(c, o, 16, 8, 0, 0, t),
                b(E, "#12151a", "#cab084", 1.45),
                E.beginPath(),
                E.ellipse(c, o, a, 6.8, 0, 0, e),
                E.lineTo(c - a, o - 25),
                E.lineTo(c + a, o - 25),
                E.closePath(),
                b(E, r, "#1a1d24", 0.82),
                E.beginPath(),
                E.ellipse(c, o - 25, a, 6.8, 0, 0, t),
                b(E, l(E, [c - a, o - 25], [c + a, o - 25], N), "#fff", 1.08),
                h(
                  E,
                  [
                    [c - 6, o - 23],
                    [c + 6, o - 27],
                  ],
                  "#5559628d",
                  0.86,
                ));
            }
            (n(-95, 91),
              n(-61, 91),
              n(116, 81),
              D(140, 58, 21, 16, 0, 7),
              S(0, () => {
                (m(E, -L, -L, C, C, 10),
                  E.clip(),
                  p(E, -46, -47, 240, 208, ["#040918bf", "#01112a33", "#03121b00"]));
              }));
          })(),
          4 === f && O(!1),
          A
        );
      }
      window.mountChip = function (e) {
        const t = e.getContext("2d", { alpha: !0 });
        if (!t) return { setPaused() { }, setLevel() { }, destroy() { }, anchors: () => [] };
        const i = matchMedia("(pointer:fine)").matches;
        let s = matchMedia("(prefers-reduced-motion: reduce)").matches,
          l = !1,
          d = !1,
          b = 0,
          u = 0,
          m = 0,
          g = 0,
          M = 0;
        const w = [1, 0, 0],
          y = [1, 0, 3],
          A = [],
          E = f.map(e => [0, e]);
        let x = 0,
          P = 0,
          T = 0,
          C = 0,
          L = 0;
        const R = [155, 39, 0, -45, -96],
          S = Array.from(e.parentNode.querySelectorAll(".lines g[data-edge]")).map(e => {
            const t = e.querySelector("circle"),
              f = Array.from(e.querySelectorAll("path"));
            return {
              dot: t,
              paths: f,
              x: +t.getAttribute("cx"),
              y: +t.getAttribute("cy"),
              tail: f[0].getAttribute("d").split(" ").slice(2).join(" "),
              lx: NaN,
              ly: NaN,
            };
          }),
          q = matchMedia("(max-width:760px)"),
          F = Array.from(document.querySelectorAll("dialog")),
          I = () => F.some(e => e.open);
        let N = !0,
          B = 0,
          K = null,
          Q = 0;
        function z() {
          ((N = !0), (K = null));
        }
        const O = [
          [0.235, 0.455],
          [0.79, 0.218],
          [0.73, 0.663],
        ];
        function k() {
          if (A.length !== 5 || d || document.hidden || I()) return;
          const e = t;
          e.clearRect(0, 0, 1e3, 1e3);
          const i = Math.sin(1.29 * m),
            l = 0.55 + 0.35 * Math.sin(2.6 * m),
            b = [
              -8 * w[0] - 16 * w[1] - 2 * w[2],
              -4 * w[0] - 2 * w[2],
              2 * w[0] - 4 * w[2],
              2 * w[0] + 2 * w[2],
              2 * w[0] + 14 * w[2],
            ],
            u = 864 + 1.2 * i;
          (p(e, 491, u, 462, 132, ["#080f2077", "#151d3322", "#1b243900"], -0.041),
            p(e, 498, u - 5, 310, 99, ["#050913ab", "#10193340", "#1a263900"], 0.075));
          for (let t = 4; t >= 0; t--) {
            const d = 2 - t,
              u = T * d * 5.2,
              g =
                f[t] +
                R[t] * (s ? 0 : 1 - L) +
                b[t] +
                5 * Math.sin(1.29 * m + 0.62 * t) +
                C * d * 2.8 -
                i * d * 1.45;
            ((E[t][0] = u), (E[t][1] = g), e.save(), e.translate(u, g));
            const v = w[y.indexOf(t)] || 0;
            if (
              ((2 === t || v > 0.005) &&
                (e.save(),
                  (e.globalAlpha = 2 === t ? 0.42 : 0.34 * v),
                  p(e, 500, 50, 429, 144, ["#184cff70", "#225eff65", "#1045ff00"]),
                  e.restore()),
                e.drawImage(A[t], r[0], -r[1], r[2], r[3]),
                2 === t || v > 0.001)
            ) {
              const f = n[t] / 2,
                r = 0 === t ? 83 : 2 === t ? 12 : 15,
                i = c[t],
                s = [500 - 1.843 * f, f * (i - a) + r],
                d = [500 + f * (1 - o), f * (i + a) + r],
                b = [500 + 1.843 * f, f * (a - i) + r],
                u = 2 === t ? 0.65 : v;
              ((e.globalAlpha = u), (e.lineJoin = "round"));
              const g = [[s[0] + 6, s[1] + 1.4], d, [b[0] - 6, b[1] + 2.6]];
              (h(e, g, "rgba(0,49,255,.15)", 9), h(e, g, "#0745ff", 3), h(e, g, "#53c4ff", 1.3));
              const M = 0.5 + 0.48 * Math.sin(0.85 * m + 0.51 * t),
                w = (e, t, f) => e.map((e, n) => e + (t[n] - e) * f),
                y = M < 0.5 ? w(s, d, 2 * M) : w(d, b, 2 * M - 1);
              ((e.globalAlpha = u * (0.76 + 0.24 * l)),
                p(e, ...y, 55, 8, ["#efffff", "#499fff85", "#1242ff00"], M < 0.5 ? 0.229 : -0.416),
                (e.globalAlpha = 1));
            }
            e.restore();
          }
          q.matches ||
            S.forEach((o, a) => {
              const r = y[a],
                i = E[r],
                s = Math.round((o.x + i[0]) * 10) / 10,
                l = Math.round((o.y + i[1] - f[r]) * 10) / 10;
              if (Math.abs(s - o.lx) < 0.15 && Math.abs(l - o.ly) < 0.15) return;
              ((o.lx = s),
                (o.ly = l),
                o.dot.setAttribute("cx", s),
                o.dot.setAttribute("cy", l),
                o.paths.forEach(e => e.setAttribute("d", "M" + s + " " + l + " " + o.tail)));
            });
        }
        function D(t) {
          if (!(d || s || !l || document.hidden || I())) {
            if (!u || t - u >= 32) {
              const f = u ? Math.min(0.001 * (t - u), 0.08) : 0.016;
              ((u = t),
                (m += f),
                (L +=
                  ((function () {
                    if (!N) return B;
                    N = !1;
                    const t = e.getBoundingClientRect(),
                      f = Math.max(0, Math.min(1, (innerHeight - t.top) / (0.76 * innerHeight)));
                    return ((B = f * f * (3 - 2 * f)), B);
                  })() -
                    L) *
                  (1 - Math.exp(7 * -f))));
              const n = 1 - Math.exp(-5.3 * f);
              (w.forEach((e, t) => (w[t] += ((t === M ? 1 : 0) - e) * n)),
                (T += (x - T) * n),
                (C += (P - C) * n),
                k());
            }
            b = requestAnimationFrame(D);
          }
        }
        // Draw cached layers only when all five surfaces exist, including when
        // motion is paused or a tab is selected while the artwork is being built.
        function G() {
          cancelAnimationFrame(b);
          cancelAnimationFrame(Q);
          u = b = Q = 0;
          z();
          if (d || !l || document.hidden || I()) return;

          const size = Math.min(
            960,
            Math.max(280, Math.round((e.clientWidth || 560) * Math.min(1.5, window.devicePixelRatio || 1))),
          );
          if (size !== g) {
            e.width = e.height = g = size;
            t.setTransform(g / 1000, 0, 0, g / 1000, 0, 0);
          }
          const scale = g >= 850 ? 1.2 : 1;
          if (A.length && Math.abs(A[0].width - r[2] * scale) > 1) {
            A.forEach(layer => {
              layer.width = layer.height = 1;
            });
            A.length = 0;
          }
          function buildNext() {
            Q = 0;
            if (d || !l || document.hidden || I()) return;
            if (A.length < 5) {
              A.push(v(A.length, scale));
              Q = requestAnimationFrame(buildNext);
              return;
            }
            k();
            if (!s) b = requestAnimationFrame(D);
          }
          Q = requestAnimationFrame(buildNext);
        }
        function H(t) {
          if (!l || s || !i || document.hidden || I() || "touch" === t.pointerType) return;
          const f = K || (K = e.getBoundingClientRect()),
            n = 2 * ((t.clientX - f.left) / f.width - 0.5),
            c = 2 * ((t.clientY - f.top) / f.height - 0.5);
          ((x = Math.abs(n) > 1.5 || Math.abs(c) > 1.2 ? 0 : n),
            (P = Math.abs(n) > 1.5 || Math.abs(c) > 1.2 ? 0 : c));
        }
        const J = new VisibilityObserver(
          entries => {
            const item = entries[entries.length - 1];
            l = item.isIntersecting && item.intersectionRatio >= 0.02;
            G();
          },
          { rootMargin: "-54px 0px 0px", threshold: 0.02 },
        );
        const W = window.ResizeObserver
          ? new ResizeObserver(() => {
            if (l) G();
          })
          : null;
        J.observe(e);
        if (W) W.observe(e);
        else window.addEventListener("resize", G, { passive: true });
        return (
          i && window.addEventListener("pointermove", H, { passive: !0 }),
          document.addEventListener("visibilitychange", G),
          F.forEach(e => e.addEventListener("close", G)),
          window.addEventListener("scroll", z, { passive: !0 }),
          window.addEventListener("resize", z, { passive: !0 }),
          {
            anchors: function () {
              return O.map(([e, t], n) => {
                const c = y[n],
                  o = E[c];
                return [e + 0.001 * o[0], t + 0.001 * (o[1] - f[c])];
              });
            },
            setLevel(e) {
              ((e = Number(e)),
                !Number.isInteger(e) ||
                e < 0 ||
                e > 2 ||
                ((M = e), (!s && l) || (w.forEach((e, t) => (w[t] = Number(t === M))), l && k())));
            },
            setPaused(e) {
              ((s = !!e), s && (L = 1), s && w.forEach((e, t) => (w[t] = Number(t === M))), G());
            },
            destroy() {
              ((d = !0),
                cancelAnimationFrame(b),
                cancelAnimationFrame(Q),
                J.disconnect(),
                W ? W.disconnect() : window.removeEventListener("resize", G),
                window.removeEventListener("pointermove", H),
                document.removeEventListener("visibilitychange", G),
                F.forEach(e => e.removeEventListener("close", G)),
                window.removeEventListener("scroll", z),
                window.removeEventListener("resize", z),
                A.forEach(e => {
                  ((e.width = 1), (e.height = 1));
                }),
                (A.length = 0),
                t.clearRect(0, 0, 1e3, 1e3));
            },
          }
        );
      };
    })();
