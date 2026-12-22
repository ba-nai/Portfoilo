document.addEventListener('DOMContentLoaded', () => {
  /* ================= 视频：懒加载 + 互斥播放 ================= */
  const videos = document.querySelectorAll('video');

  videos.forEach((video) => {
    video.addEventListener('pointerdown', () => {
      if (video.preload === 'none') video.preload = 'metadata';
    }, { once: true });
  });

  videos.forEach((video) => {
    video.addEventListener('play', () => {
      videos.forEach((other) => {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });

  /* ================= details：互斥展开 ================= */
  const detailsList = document.querySelectorAll('details');
  detailsList.forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        detailsList.forEach((other) => {
          if (other !== detail && other.open) other.open = false;
        });
      }
    });
  });

  /* ================= 全屏鼠标光斑 ================= */
  document.addEventListener('pointermove', (e) => {
    document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
    document.documentElement.style.setProperty('--my', `${e.clientY}px`);
  }, { passive: true });

  /* ================= 卡片：局部高光 + 3D 倾斜 ================= */
  const tiltCards = document.querySelectorAll('.project, .other-card, .ai-card, .tourism-main');
  tiltCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      card.style.setProperty('--x', `${px * 100}%`);
      card.style.setProperty('--y', `${py * 100}%`);

      const rx = (-(py - 0.5) * 2.2).toFixed(2);
      const ry = ((px - 0.5) * 2.2).toFixed(2);
      card.style.transform = `translateY(-2px) perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  /* ================= 数字入场计数 ================= */
  const counters = document.querySelectorAll('.fact-num');

  const animateCount = (el) => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = `${val}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    };
    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = '1';
        animateCount(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach((el) => counterObserver.observe(el));

  /* ================= 技能条：入场生长 ================= */
  const skillBars = document.querySelectorAll('.skill-bar span');
  skillBars.forEach((bar) => {
    bar.dataset.target = bar.style.width || '0%';
    bar.style.width = '0%';
  });

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.target;
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach((bar) => skillObserver.observe(bar));

     /* ================= 全页背景粒子画布 ================= */
  const bgCanvas = document.getElementById('bgCanvas');
  if (bgCanvas) {
    const ctx = bgCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const DENSITY = 0.00011;   // 每平方像素的粒子数，1440×900 ≈ 142 个
    const MIN_COUNT = 70;
    const MAX_COUNT = 260;
    const LINK_DIST = 120;
    const MOUSE_DIST = 140;

    let W = 0, H = 0;
    let running = true;
    let rafId = 0;
    const particles = [];
    const mouse = { x: -9999, y: -9999 };

    const calcCount = () => {
      const n = Math.round(W * H * DENSITY);
      return Math.max(MIN_COUNT, Math.min(MAX_COUNT, n));
    };

    const initParticles = () => {
      particles.length = 0;
      const count = calcCount();
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: Math.random() * 1.6 + 0.6
        });
      }
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      bgCanvas.width = W * dpr;
      bgCanvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const step = () => {
      if (!running) return;

      ctx.clearRect(0, 0, W, H);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < MOUSE_DIST * MOUSE_DIST && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const force = (MOUSE_DIST - d) / MOUSE_DIST;
          p.x += (dx / d) * force * 1.4;
          p.y += (dy / d) * force * 1.4;
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.38;
            ctx.strokeStyle = `rgba(122, 162, 255, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(160, 190, 255, 0.9)';
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        step();
      }
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    step();
  }

  /* ================= 滚动进度条 + section 编号联动 ================= */
  const rail = document.getElementById('scrollRailFill');
  const sections = Array.from(document.querySelectorAll('.section-head-inline'));
  if (rail || sections.length) {
    const updateRail = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      if (rail) rail.style.height = `${ratio * 100}%`;
    };

    const updateActive = () => {
      const mid = window.innerHeight * 0.35;
      let current = null;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= mid) current = sec;
      }

      sections.forEach((sec) => {
        sec.classList.toggle('is-active', sec === current);
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateRail();
          updateActive();
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateRail();
    updateActive();
  }
});