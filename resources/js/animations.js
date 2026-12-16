import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 1. Cyber Text Scramble / Decrypt Effect
export function initTextScramble() {
    const elements = document.querySelectorAll('[data-scramble]');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

    elements.forEach((el) => {
        const originalText = el.dataset.scramble || el.innerText;

        const runScramble = () => {
            let iteration = 0;
            clearInterval(el._scrambleInterval);

            el._scrambleInterval = setInterval(() => {
                const scrambled = originalText
                    .split('')
                    .map((char, index) => {
                        if (char === ' ' || char === '\n') return char;
                        if (index < iteration) return originalText[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');

                el.innerText = scrambled;
                if (el.hasAttribute('data-text')) {
                    el.dataset.text = scrambled;
                }

                if (iteration >= originalText.length) {
                    clearInterval(el._scrambleInterval);
                    el.innerText = originalText;
                    if (el.hasAttribute('data-text')) {
                        el.dataset.text = originalText;
                    }
                }
                iteration += 1 / 2;
            }, 25);
        };

        // Jalankan saat halaman dibuka & saat kursor menyentuh teks
        setTimeout(runScramble, 200);
        el.addEventListener('mouseenter', runScramble);
    });
}

// 2. Hero Entrance & Magnetic Micro-Interactions
export function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-nav', {
        y: -30,
        opacity: 0,
        duration: 0.7,
    })
    .from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
    }, '-=0.35')
    .from('.hero-terminal', {
        x: 35,
        opacity: 0,
        duration: 0.75,
    }, '-=0.5');

    // Efek magnetik halus pada tombol CTA
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
            gsap.to(btn, { x, y, duration: 0.25, ease: 'power2.out' });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
        });
    });
}

// 3. Seamless Infinite Marquee dengan Akselerasi Scroll
export function initMarquee() {
    const track = document.querySelector('.marquee-track');
    if (!track) return;

    const loop = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 18,
        ease: 'none',
    });

    ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
            const velocity = Math.abs(self.getVelocity());
            const speedBoost = Math.min(1 + velocity / 600, 3.5);
            gsap.to(loop, { timeScale: speedBoost, duration: 0.3, overwrite: true });
            gsap.to(loop, { timeScale: 1, duration: 0.8, delay: 0.15 });
        },
    });
}

// 4. Scroll Reveal untuk Section di Bawah Hero
export function initScrollReveals() {
    gsap.utils.toArray('[data-reveal]').forEach((section) => {
        gsap.from(section, {
            y: 40,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                once: true,
            },
        });
    });
}