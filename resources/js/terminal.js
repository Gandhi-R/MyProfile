export function initReconTerminal() {
    const terminalBody = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const terminalBox = document.getElementById('recon-terminal-box');

    if (!terminalBody || !terminalInput || !terminalBox) return;

    const commands = {
        help: () => [
            '<span class="text-cyan-400">Available commands:</span>',
            '  <span class="text-lime-400">whoami</span>     - Display profile summary',
            '  <span class="text-lime-400">focus</span>      - Show current security & dev focus',
            '  <span class="text-lime-400">skills</span>     - List core tech & security stack',
            '  <span class="text-lime-400">projects</span>   - Jump to featured projects',
            '  <span class="text-lime-400">clear</span>      - Clear terminal screen',
        ],
        whoami: () => [
            'gandhi_rahmawan <span class="text-gray-400">// Teknik Informatika @ Universitas Negeri Malang</span>',
        ],
        focus: () => [
            '• Web & Network Security (PTES, Packet Analysis)',
            '• Full-Stack Web Development (Laravel, React, Node.js)',
        ],
        skills: () => [
            '<span class="text-cyan-400">[Security]</span> Kali Linux, Wireshark, Nmap, Packet Tracer',
            '<span class="text-lime-400">[Dev]</span>      Laravel, React, PHP, MySQL, C, Python',
        ],
        projects: () => {
            setTimeout(() => {
                document.querySelector('#project, #projects')?.scrollIntoView({ behavior: 'smooth' });
            }, 350);
            return ['<span class="text-lime-400">Navigating to #projects...</span>'];
        },
    };

    const history = [];
    let historyIndex = -1;

    const appendLines = (lines) => {
        lines.forEach((line) => {
            const p = document.createElement('div');
            p.className = 'leading-relaxed text-gray-200';
            p.innerHTML = line;
            terminalBody.appendChild(p);
        });
        terminalBody.scrollTop = terminalBody.scrollHeight;
    };

    // Fokus otomatis ke input jika user mengklik area terminal
    terminalBox.addEventListener('click', () => terminalInput.focus());

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const raw = terminalInput.value.trim();
            const cmd = raw.toLowerCase();

            appendLines([`<span class="text-lime-400">$</span> <span class="text-white">${raw || ''}</span>`]);

            if (raw) {
                history.unshift(raw);
                historyIndex = -1;
            }

            if (cmd === 'clear') {
                terminalBody.innerHTML = '';
            } else if (cmd in commands) {
                appendLines(commands[cmd]());
            } else if (cmd !== '') {
                appendLines([`<span class="text-red-400">bash: ${raw}: command not found.</span> Type <span class="text-cyan-400">help</span> for commands.`]);
            }

            terminalInput.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex < history.length - 1) {
                historyIndex++;
                terminalInput.value = history[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                terminalInput.value = history[historyIndex];
            } else {
                historyIndex = -1;
                terminalInput.value = '';
            }
        }
    });
}