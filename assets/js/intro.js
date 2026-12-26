(() => {
      const overlay = document.getElementById('logo-lock');
      const active = () => root.classList.contains('locking');
      if (!active()) {
        overlay?.remove();
        return;
      }

      try {
        if (!overlay || document.hidden) return endIntro();
        const controller = new AbortController();
        const options = { signal: controller.signal, passive: true };
        document.addEventListener('lockend', () => controller.abort(), { once: true });

        // Keep the intro running on every section. Only Skip button or Escape dismisses it.
        const find = selector => overlay.querySelector(selector);
        overlay.addEventListener('click', event => {
          if (!event.target.closest('.skip-lock')) event.stopPropagation();
        }, { signal: controller.signal });
        find('.skip-lock').addEventListener('click', endIntro, options);
        window.addEventListener('keydown', event => {
          if (event.key === 'Escape') endIntro();
        }, options);
        window.addEventListener('pagehide', endIntro, options);
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) endIntro();
        }, options);
        document.addEventListener('motionchange', event => {
          if (event.detail) endIntro();
        }, options);

        if (window.scrollY > 24) document.querySelector('header')?.classList.add('stuck');

        // Read the final header position once. No frame-by-frame DOM writes.
        const brand = document.querySelector('header .branding');
        const machine = find('.lock-machine');
        const line = find('.lock-line');
        const from = line.getBoundingClientRect();
        const to = brand.querySelector('svg').getBoundingClientRect();
        const box = brand.getBoundingClientRect();
        if (!from.width || !to.width || !box.width) return endIntro();

        const dx = to.left + to.width / 2 - from.left - from.width / 2;
        const dy = to.top + to.height / 2 - from.top - from.height / 2;
        const scale = to.width / from.width;
        const expanded = Math.min(innerWidth * .762, innerHeight * .8, 516) / box.width;
        const shift = (to.left + to.width / 2 - box.left - box.width / 2) * expanded;
        const centered = 'translate3d(' + shift + 'px,0,0) scale(' + scale * expanded + ')';
        const landed = 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(' + scale + ')';
        const ease = 'cubic-bezier(.46,0,.18,1)';
        // Scale entire timeline from 1280ms to 2500ms (2.5 seconds).
        const tempo = 2500 / 1280;
        const animate = (element, frames, delay, duration, easing = ease) =>
          element.animate(frames, {
            delay: Math.round(delay * tempo),
            duration: Math.round(duration * tempo),
            easing,
            fill: 'both'
          });
        const fade = (element, delay, duration) =>
          animate(element, [{ opacity: 1 }, { opacity: 0 }], delay, duration);

        machine.style.visibility = 'visible';
        animate(find('.lock-dial'), [
          { transform: 'rotate(-60deg)' }, { transform: 'rotate(7deg)' }
        ], 0, 620, 'linear');
        fade(find('.lock-ring'), 437, 190);
        fade(find('.lock-dial'), 437, 190);

        // Each piston and its letter travel as one layer until contact.
        overlay.querySelectorAll('.lock-piece').forEach((piece, index) => {
          const x = Number(piece.dataset.x) / 210 * 100;
          const y = Number(piece.dataset.y) / 110 * 100;
          const apart = 'translate3d(' + x + '%,' + y + '%,0)';
          const joined = 'translate3d(0,0,0)';
          animate(piece, [{ transform: apart }, { transform: joined }], 20 + 57 * index, 272);
          animate(piece.querySelector('.lock-arm'), [
            { transform: joined, opacity: 1 }, { transform: apart, opacity: 0 }
          ], 420 + 10 * index, 160);
          fade(piece.querySelector('.lock-facet'), 470, 110);
        });
        animate(find('.lock-flat'), [{ opacity: 0 }, { opacity: 1 }], 430, 100);
        animate(find('.lock-signature'), [{ opacity: 0 }, { opacity: 1 }], 610, 182)
          .onfinish = () => {
            if (!active()) return;
            root.classList.add('unveiling');
            document.dispatchEvent(new Event('unveil'));
          };

        fade(find('.lock-info'), 745, 155);
        fade(find('.lock-field'), 889, 370);
        animate(line, [
          { transform: 'translate3d(0,0,0) scale(1)', offset: 0, easing: ease },
          { transform: centered, offset: .32 },
          { transform: centered, offset: .44, easing: ease },
          { transform: landed, offset: 1 }
        ], 555, 725, 'linear').onfinish = endIntro;
      } catch {
        endIntro();
      }
    })();
