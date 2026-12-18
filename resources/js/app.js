import './about.js';
import './project.js';
import './skills.js';
import './github.js';
import './certificate.js';
import './contact.js';
import { initThemeToggle } from './theme';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHeroAnimations, initTextScramble, initMarquee, initScrollReveals } from './animations';
import { initReconTerminal } from './terminal';

gsap.registerPlugin(ScrollTrigger);

// Smooth Scroll dengan Lenis yang tersinkronisasi dengan GSAP
const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

document.addEventListener('DOMContentLoaded', () => {
    initTextScramble();
    initHeroAnimations();
    initMarquee();
    initScrollReveals();
    initReconTerminal();
    initThemeToggle();
});