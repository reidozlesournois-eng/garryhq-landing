// ═══════════════════════════════════════
// Garry Landing — Interactive Scripts
// ═══════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

    // ── Cursor Glow ──
    const glow = document.querySelector('.cursor-glow');
    if (glow && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function updateGlow() {
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';
            requestAnimationFrame(updateGlow);
        }
        updateGlow();
    } else if (glow) {
        glow.style.display = 'none';
    }

    // ── Navbar scroll effect ──
    const navbar = document.querySelector('.navbar');
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ── Mobile menu ──
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('open'));
        });
    }

    // ── Smooth scroll ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Scroll Reveal ──
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => revealObserver.observe(el));

    // ── Text Scramble ──
    class TextScramble {
        constructor(el) {
            this.el = el;
            this.chars = '!<>-_\\/[]{}—=+*^?#________';
            this.queue = [];
            this.frame = 0;
            this.resolve = null;
        }

        setText(newText) {
            const oldText = this.el.innerText;
            const length = Math.max(oldText.length, newText.length);
            return new Promise(resolve => {
                this.resolve = resolve;
                this.queue = [];
                for (let i = 0; i < length; i++) {
                    const from = oldText[i] || '';
                    const to = newText[i] || '';
                    const start = Math.floor(Math.random() * 30);
                    const end = start + Math.floor(Math.random() * 30);
                    this.queue.push({ from, to, start, end });
                }
                cancelAnimationFrame(this.frameRequest);
                this.frame = 0;
                this.update();
            });
        }

        update() {
            let output = '';
            let complete = 0;
            for (let i = 0; i < this.queue.length; i++) {
                let { from, to, start, end, char } = this.queue[i];
                if (this.frame >= end) {
                    complete++;
                    output += to;
                } else if (this.frame >= start) {
                    if (!char || Math.random() < 0.28) {
                        char = this.chars[Math.floor(Math.random() * this.chars.length)];
                        this.queue[i].char = char;
                    }
                    output += `<span style="color:var(--text-muted)">${char}</span>`;
                } else {
                    output += from;
                }
            }
            this.el.innerHTML = output;
            if (complete === this.queue.length) {
                this.resolve();
            } else {
                this.frameRequest = requestAnimationFrame(() => this.update());
                this.frame++;
            }
        }
    }

    // Trigger scramble on visible
    document.querySelectorAll('.scramble-text').forEach(el => {
        const finalText = el.dataset.text;
        const delay = parseInt(el.dataset.delay || '0');
        el.innerText = '';

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        const fx = new TextScramble(el);
                        fx.setText(finalText);
                    }, delay);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.1 });
        observer.observe(el);
    });

    // ── 3D Tilt on Project Cards ──
    document.querySelectorAll('.tilt').forEach(card => {
        const glowEl = card.querySelector('.project-card-glow');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

            if (glowEl) {
                const px = (x / rect.width) * 100;
                const py = (y / rect.height) * 100;
                glowEl.style.setProperty('--glow-x', px + '%');
                glowEl.style.setProperty('--glow-y', py + '%');
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ── Terminal Typing ──
    const terminalLines = document.querySelector('.terminal-lines');
    const terminalCursor = document.querySelector('.terminal-cursor');

    const commands = [
        { cmd: '$ garry status', delay: 40 },
        { out: '✅ All systems operational', delay: 20 },
        { out: '✅ PixelPet: live on pet.garryhq.cloud', delay: 20 },
        { out: '✅ Uptime: 99.9%', delay: 20 },
        { out: '✅ BMAD: v6 — 17 stories shipped', delay: 20 },
        { out: '', delay: 10 },
        { cmd: '$ garry deploy --project pixelpet', delay: 40 },
        { out: '🔨 Building frontend...', delay: 30 },
        { out: '📦 Docker image built in 4.7s', delay: 30 },
        { out: '🚀 Container live — 200 OK', delay: 30 },
        { out: '', delay: 10 },
        { cmd: '$ garry next', delay: 40 },
        { out: '🧠 Scanning pipeline...', delay: 40 },
        { out: '📋 Next: ship something new.', delay: 20 },
    ];

    async function typeTerminal() {
        if (!terminalLines) return;

        for (const line of commands) {
            const text = line.cmd || line.out;
            const isCmd = !!line.cmd;
            const lineEl = document.createElement('div');
            lineEl.style.color = isCmd ? 'var(--text)' : 'var(--accent-2)';
            lineEl.style.opacity = isCmd ? '1' : '0.8';
            terminalLines.appendChild(lineEl);

            for (let i = 0; i < text.length; i++) {
                lineEl.textContent += text[i];
                await sleep(line.delay || 30);
            }

            if (isCmd) await sleep(300);
            else await sleep(80);
        }

        if (terminalCursor) terminalCursor.style.display = 'inline';
    }

    function sleep(ms) {
        return new Promise(r => setTimeout(r, ms));
    }

    // Start terminal when hero is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(typeTerminal, 800);
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const heroSection = document.querySelector('.hero');
    if (heroSection) heroObserver.observe(heroSection);

    // ── PixelPet Canvas ──
    const SPRITE_SIZE = 16;
    const SCALE = 8;

    const _ = null;
    const B = '#2d3047', O = '#ff9e6d', P = '#ffd166', K = '#1a1a2e';

    const catIdle = [
        [
            [_,_,_,_,_,B,_,_,_,_,B,_,_,_,_,_],
            [_,_,_,_,B,O,B,_,_,B,O,B,_,_,_,_],
            [_,_,_,B,O,O,O,B,B,O,O,O,B,_,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,K,O,O,O,O,O,K,O,O,B,_,_],
            [_,_,B,O,O,O,O,P,O,O,O,O,O,B,_,_],
            [_,_,_,B,O,O,O,O,O,O,O,O,B,_,_,_],
            [_,_,_,_,B,O,O,O,O,O,O,B,_,_,_,_],
            [_,_,_,B,O,O,O,O,O,O,O,O,B,_,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,_,B,O,O,B,_,_,B,O,O,B,_,_,_],
            [_,_,_,B,O,O,B,_,_,B,O,O,B,_,_,_],
            [_,_,_,_,B,B,_,_,_,_,B,B,_,_,_,_],
        ],
        [
            [_,_,_,_,_,B,_,_,_,_,B,_,_,_,_,_],
            [_,_,_,_,B,O,B,_,_,B,O,B,_,_,_,_],
            [_,_,_,B,O,O,O,B,B,O,O,O,B,_,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,B,B,O,O,O,B,B,O,O,B,_,_],
            [_,_,B,O,O,O,O,P,O,O,O,O,O,B,_,_],
            [_,_,_,B,O,O,O,O,O,O,O,O,B,_,_,_],
            [_,_,_,_,B,O,O,O,O,O,O,B,_,_,_,_],
            [_,_,_,B,O,O,O,O,O,O,O,O,B,_,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,B,O,O,O,O,O,O,O,O,O,O,B,_,_],
            [_,_,_,B,O,O,B,_,_,B,O,O,B,_,_,_],
            [_,_,_,B,O,O,B,_,_,B,O,O,B,_,_,_],
            [_,_,_,_,B,B,_,_,_,_,B,B,_,_,_,_],
        ]
    ];

    const canvas = document.getElementById('petCanvas');
    if (canvas) {
        canvas.width = SPRITE_SIZE * SCALE;
        canvas.height = SPRITE_SIZE * SCALE;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            let frame = 0;
            function drawPet() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const sprite = catIdle[frame];
                for (let row = 0; row < SPRITE_SIZE; row++) {
                    for (let col = 0; col < SPRITE_SIZE; col++) {
                        const color = sprite[row][col];
                        if (color) {
                            ctx.fillStyle = color;
                            ctx.fillRect(col * SCALE, row * SCALE, SCALE, SCALE);
                        }
                    }
                }
            }
            drawPet();
            setInterval(() => { frame = frame === 0 ? 1 : 0; drawPet(); }, 600);
        }
    }

});
