export function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const root = document.documentElement;

    const applyTheme = (theme) => {
        const isDark = theme === 'dark';
        root.classList.toggle('dark', isDark);
        localStorage.setItem('theme', theme);
        toggleBtn.setAttribute('aria-pressed', String(isDark));
        toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    };

    // Sinkronkan state awal tombol dengan class di <html>
    const initialTheme = root.classList.contains('dark') ? 'dark' : 'light';
    toggleBtn.setAttribute('aria-pressed', String(initialTheme === 'dark'));
    toggleBtn.setAttribute(
        'aria-label',
        initialTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );

    toggleBtn.addEventListener('click', () => {
        const nextTheme = root.classList.contains('dark') ? 'light' : 'dark';
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Fallback langsung kalau browser belum dukung View Transitions API
        if (!document.startViewTransition || prefersReduced) {
            applyTheme(nextTheme);
            return;
        }

        const rect = toggleBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        const transition = document.startViewTransition(() => {
            applyTheme(nextTheme);
        });

        transition.ready
            .then(() => {
                root.animate(
                    {
                        clipPath: [
                            `circle(0px at ${x}px ${y}px)`,
                            `circle(${endRadius}px at ${x}px ${y}px)`,
                        ],
                    },
                    {
                        duration: 500,
                        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        pseudoElement: '::view-transition-new(root)',
                    }
                );
            })
            .catch(() => {});
    });
}