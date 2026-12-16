<section id="home"
    class="page-section bg-cyber-dots text-white min-h-[calc(100vh-5.5rem)] flex flex-col justify-between overflow-x-hidden border-b-2 border-black">

    {{-- MAIN 2-COLUMN HERO CONTENT (Centered secara vertikal agar pas 1 layar) --}}
    <div
        class="max-w-7xl w-full mx-auto my-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

        {{-- Kolom Kiri: Identitas & CTA --}}
        <div class="lg:col-span-7 space-y-6 lg:space-y-7">
            {{-- Status Pill --}}
            <div
                class="hero-stagger inline-flex items-center gap-2.5 bg-[#a3e635] text-[#0e1012] font-mono-code font-bold text-xs sm:text-sm px-4 py-2 rounded-md border-2 border-black shadow-[4px_4px_0_#000000]">
                <span class="w-2.5 h-2.5 rounded-full bg-black animate-ping"></span>
                <span>HELLOO!! I'M • MALANG, ID</span>
            </div>

            <h1
                class="hero-stagger font-display font-extrabold text-3xl sm:text-5xl xl:text-[4.4rem] leading-tight tracking-wide uppercase">
                <span class="hero-name-shadow sm:whitespace-nowrap" data-text="GANDHI RAHMAWAN"
                    data-scramble="GANDHI RAHMAWAN">GANDHI RAHMAWAN</span>
            </h1>

            {{-- Role Subtitle --}}
            <p class="hero-stagger font-display font-bold text-2xl sm:text-3xl text-gray-100">
                Cybersecurity Enthusiast &amp; Software Developer
            </p>

            {{-- Bio Singkat --}}
            <p class="hero-stagger text-gray-300 text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed">
                Building secure full-stack applications, analyzing network traffic, and exploring penetration testing at
                Universitas Negeri Malang.
            </p>

            {{-- Tombol Aksi --}}
            <div class="hero-stagger pt-2 flex flex-wrap items-center gap-4">
                <a href="#project" data-magnetic
                    class="brutal-btn-lime font-display font-bold text-sm sm:text-base px-7 py-3.5 rounded-lg inline-flex items-center gap-2">
                    <span>VIEW MY WORK</span>
                </a>

                <a href="#contact" data-magnetic
                    class="brutal-btn-cyan font-display font-bold text-sm sm:text-base px-7 py-3.5 rounded-lg inline-flex items-center gap-2.5">
                    <img src="{{ asset('images/icons/logo-whatsapp.svg') }}" alt="WA" class="w-5 h-5">
                    <span>CHAT ON WHATSAPP</span>
                </a>

                {{-- GitHub Icon Button --}}
                <a href="https://github.com/{{ config('services.github.username', 'gandhirahmawan') }}" target="_blank"
                    rel="noopener" aria-label="GitHub" data-magnetic
                    class="brutal-btn-cyan p-3.5 rounded-lg flex items-center justify-center">
                    <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path
                            d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                </a>

                {{-- LinkedIn Icon Button --}}
                <a href="https://linkedin.com/in/gandhirahmawan" target="_blank" rel="noopener" aria-label="LinkedIn"
                    data-magnetic class="brutal-btn-cyan p-3.5 rounded-lg flex items-center justify-center">
                    <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path
                            d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                </a>
            </div>
        </div>

        {{-- Kolom Kanan: Interactive Recon Terminal --}}
        <div class="lg:col-span-5 hero-terminal">
            <div id="recon-terminal-box" class="terminal-card rounded-xl overflow-hidden cursor-text">
                {{-- Header Bar Terminal --}}
                <div class="bg-[#1a1e24] border-b border-[#2a3038] px-5 py-3.5 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <span class="w-3.5 h-3.5 rounded-full bg-[#ff5f56]"></span>
                        <span class="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]"></span>
                        <span class="w-3.5 h-3.5 rounded-full bg-[#27c93f]"></span>
                    </div>
                    <span class="font-mono-code text-xs sm:text-sm text-gray-400">gandhi@host:~/recon</span>
                    <span class="w-10"></span>
                </div>

                {{-- Body Terminal --}}
                <div
                    class="terminal-grid-bg p-6 font-mono-code text-sm sm:text-base min-h-340px max-h-380px flex flex-col justify-between">
                    <div id="terminal-output" class="space-y-4 overflow-y-auto pr-1">
                        <div>
                            <div class="text-[#a3e635]">$ whoami</div>
                            <div class="text-gray-200 mt-1">gandhi_rahmawan</div>
                        </div>

                        <div>
                            <div class="text-[#a3e635]">$ cat focus.txt</div>
                            <ul class="text-gray-200 mt-1 space-y-1">
                                <li>• Web &amp; Network Security</li>
                                <li>• Full-Stack Development</li>
                            </ul>
                        </div>

                        <div>
                            <div class="text-[#a3e635]">$ status</div>
                            <div class="text-gray-200 mt-1">Open to opportunities — ketik <span
                                    class="text-[#22d3ee]">help</span> di bawah</div>
                        </div>
                    </div>

                    {{-- Input Perintah Interaktif --}}
                    <div class="mt-4 pt-3.5 border-t border-[#2a3038]/70 flex items-center gap-2">
                        <span class="text-[#a3e635] font-bold shrink-0">$</span>
                        <input id="terminal-input" type="text" autocomplete="off" spellcheck="false"
                            placeholder="ketik 'help' lalu Enter..."
                            class="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none font-mono-code text-sm sm:text-base" />
                    </div>
                </div>
            </div>
        </div>
    </div>

    {{-- PITA MARQUEE PEMBATAS MENUJU SECTION TERANG DI BAWAH --}}
    <div class="w-full bg-[#a3e635] text-[#0e1012] border-t-2 border-black py-3.5 overflow-hidden select-none">
        <div class="marquee-track flex w-max font-mono-code font-bold text-xs sm:text-sm tracking-wider uppercase">
            <div class="flex items-center gap-6 px-3">
                <span>★ SECURITY</span>
                <span>★ FULL-STACK</span>
                <span>★ NETWORKING</span>
                <span>★ LARAVEL</span>
                <span>★ REACT</span>
                <span>★ PENETRATION TESTING</span>
                <span>★ SECURITY</span>
                <span>★ FULL-STACK</span>
                <span>★ NETWORKING</span>
                <span>★ LARAVEL</span>
                <span>★ REACT</span>
                <span>★ PENETRATION TESTING</span>
            </div>
            <div class="flex items-center gap-6 px-3" aria-hidden="true">
                <span>★ SECURITY</span>
                <span>★ FULL-STACK</span>
                <span>★ NETWORKING</span>
                <span>★ LARAVEL</span>
                <span>★ REACT</span>
                <span>★ PENETRATION TESTING</span>
                <span>★ SECURITY</span>
                <span>★ FULL-STACK</span>
                <span>★ NETWORKING</span>
                <span>★ LARAVEL</span>
                <span>★ REACT</span>
                <span>★ PENETRATION TESTING</span>
            </div>
        </div>
    </div>
</section>