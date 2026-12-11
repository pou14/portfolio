import { academicRecord } from "./data";

// Client-side portfolio interactions. No command is executed by a shell.
export function initPortfolio() {
 const listeners = [];
 const listen = (target, type, handler) => { target.addEventListener(type, handler); listeners.push(() => target.removeEventListener(type, handler)); };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const panels = $$('.panel'), tabs = $$('[data-tab]'), input = $('#command'), out = $('#output');
let historyList = [], historyIndex = 0, filter = 'all', skillFilter = 'all';
function show(name, updateHistory = true) { if (name === 'about' || name === 'contact') { if (location.hash === '#' + name) history.replaceState(null, '', '#home'); name = 'home'; } if (!panels.some(p => p.id === name))
    return;
    const current = panels.find(p => !p.hidden)?.id;
    if (current === 'projects' && name !== current) {
        filter = 'all';
        filterProjects();
    }
    if (current === 'skills' && name !== current) {
        skillFilter = 'all';
        searchSkills();
    }
    panels.forEach(p => p.hidden = p.id !== name); tabs.forEach(b => { let active = b.dataset.tab === name; b.classList.toggle('active', active); if (active)
    b.setAttribute('aria-current', 'page');
else
    b.removeAttribute('aria-current'); }); if (updateHistory && location.hash !== '#' + name)
    history.pushState(null, '', '#' + name); window.scrollTo(0, 0); }
function launch() { show('home'); $('#terminal').scrollIntoView({ block: 'center' }); input.focus({ preventScroll: true }); }
tabs.forEach(b => listen(b, 'click', () => show(b.dataset.tab)));
$$('[data-go]').forEach(b => listen(b, 'click', () => show(b.dataset.go)));
listen($('[data-home]'), 'click', e => { e.preventDefault(); show('home'); });
listen($('[data-terminal]'), 'click', launch);
listen(window, 'popstate', () => show(location.hash.slice(1) || 'home', false));
listen(document, 'keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    launch();
} });
function filterProjects() { const q = $('#project-search').value.trim().toLowerCase(); let count = 0; $$('.project').forEach(p => { p.hidden = (filter !== 'all' && !p.dataset.category.split(' ').includes(filter)) || !p.textContent.toLowerCase().includes(q); if (!p.hidden)
    count++; }); $('#project-count').textContent = count + ' projects'; $('#project-empty').hidden = count > 0; $$('[data-filter]').forEach(b => { b.classList.toggle('active', b.dataset.filter === filter); b.setAttribute('aria-pressed', b.dataset.filter === filter); }); }
$$('[data-filter]').forEach(b => listen(b, 'click', () => { filter = b.dataset.filter; filterProjects(); }));
listen($('#project-search'), 'input', filterProjects);
function openProject(name) { filter = 'all'; $('#project-search').value = name; filterProjects(); show('projects'); let p = $$('.project').find(x => x.dataset.name.toLowerCase() === name.toLowerCase()); if (p)
    p.querySelector('details').open = true; }
$$('[data-project]').forEach(b => listen(b, 'click', () => openProject(b.dataset.project)));
const files = { 'about.txt': 'I am Poyi Ou, a Master of Computer Science student at Texas A&M University.\nMy work spans cybersecurity, networks, and software engineering.', 'education.txt': `Texas A&M University\nMaster of Computer Science | Graduate GPA: ${academicRecord.graduateGpa}\nB.S. in Computer Science   | Undergraduate GPA: ${academicRecord.undergraduateGpa}\nCybersecurity minor · Summa Cum Laude\nExpected M.C.S. graduation: May 2027`, 'interests.txt': 'Understanding systems, securing software, network protocols and reverse engineering. Also: information retrieval and game recommendation systems.', 'contact.txt': 'Email: poyiou814@gmail.com\nGitHub: github.com/pou14\nLinkedIn: linkedin.com/in/pou14/\nUse open home for clickable links.' };
files['experience.txt'] = 'Workday | Cybersecurity Engineer Intern | May to August 2026\nModel Context Protocol (MCP), security automation, risk and compliance\nApproximately 80% less manual dashboard search time\nApproximately 70% faster vendor compliance reviews\nMore than 50,000 assets analyzed\nFormosa Plastics | System Software Security / Data Processing Intern | May to August 2024\nTaiwanese Student Association | Tech & Event Coordinator | Fall 2022 to present';
files['awards.txt'] = 'Summa Cum Laude · May 2026\n1st place, Engineering Project Showcase · AttackLabs\nNobleReach Award · AttackLabs\nCompTIA Security+ (SY0-701)';
files['coursework.txt'] = 'Cybersecurity & systems: Software Security, Computer & Network Security, Software Reverse Engineering, Security of Embedded Systems, Communications & Cryptography, Cybersecurity Risk, Cybersecurity Law & Policy, Distributed Processing Systems.\nAI & algorithms: Machine Learning, Artificial Intelligence, Analysis of Algorithms, Parallel Computing, Database Systems.\nFall 2026: Applied Network & Distributed Processing, Information Storage & Retrieval, Data Analytics for Cybersecurity.';
const commands = ['experience', 'awards', 'coursework', 'cat experience.txt', 'cat awards.txt', 'cat coursework.txt', 'help', 'whoami', 'pwd', 'ls', 'ls projects', 'cat about.txt', 'cat education.txt', 'cat interests.txt', 'cat contact.txt', 'education', 'gpa', 'projects', 'skills', 'resume', 'contact', 'open projects', 'open resume', 'open skills', 'open contact', 'open about', 'open home', 'clear'];
function add(cmd, response) {
    const command = document.createElement('div');
    command.className = 'cmd';
    const prompt = document.createElement('span');
    prompt.className = 'terminal-prompt';
    prompt.textContent = 'poyi:~$ ';
    const entered = document.createElement('span');
    entered.className = 'terminal-command';
    entered.textContent = cmd;
    command.append(prompt, entered);

    const result = document.createElement('div');
    result.className = 'response';
    if (/^(Command not found|File not found|Unknown destination)/.test(response)) {
        result.classList.add('terminal-error');
        result.textContent = response;
    } else {
        // Create text nodes rather than interpreting terminal content as HTML.
        const tokens = /(\b[\w.-]+\.txt\b|\bprojects\/|\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|\b\d[\d,.]*(?:%|\+)?)/gi;
        let last = 0;
        for (const match of response.matchAll(tokens)) {
            result.append(document.createTextNode(response.slice(last, match.index)));
            const token = document.createElement('span');
            token.className = /^\d/.test(match[0]) ? 'terminal-value' : 'terminal-file';
            token.textContent = match[0];
            result.append(token);
            last = match.index + match[0].length;
        }
        result.append(document.createTextNode(response.slice(last)));
    }
    out.append(command, result);
    out.scrollTop = out.scrollHeight;
}
function reset() { out.replaceChildren(); add('whoami', 'Poyi Ou | Computer Science / Cybersecurity'); add('cat education.txt', `Texas A&M University\nGraduate GPA ${academicRecord.graduateGpa}  ·  Undergraduate GPA ${academicRecord.undergraduateGpa}`); add('cat experience.txt', 'Workday | Cybersecurity Engineer Intern\nModel Context Protocol (MCP) · Security automation · Risk and compliance'); out.scrollTop = 0; }
function run(raw) { raw = raw.trim(); if (!raw)
    return; historyList.push(raw); historyIndex = historyList.length; const cmd = raw.toLowerCase(); input.value = ''; let reply = ''; if (cmd === 'clear') {
    out.replaceChildren();
    return;
} if (cmd === 'help')
    reply = 'Explore this portfolio like a shell:\n  whoami      : introduction\n  ls          : list available files\n  ls projects : project directory\n  cat FILE    : read a profile file\n  gpa         : academic record\n  skills      : technical toolkit\n  experience  : industry experience\n  awards      : honors & credentials\n  coursework  : relevant courses\n  open PAGE   : navigate to a section\n  open PROJECT: inspect a project\n  clear       : clear output\nTry Tab completion and ↑/↓ history.';
else if (cmd === 'whoami')
    reply = 'Poyi Ou | Computer Science / Cybersecurity';
else if (cmd === 'pwd')
    reply = '/home/poyi/portfolio';
else if (cmd === 'ls')
    reply = Object.keys(files).join('\n') + '\nprojects/';
else if (cmd === 'education' || cmd === 'gpa')
    reply = files['education.txt'];
else if (cmd.startsWith('ls ') && cmd !== 'ls projects') {
    const name = cmd.slice(3).trim();
    reply = Object.hasOwn(files, name) ? name : 'File not found. Type ls.';
}
else if (cmd === 'ls projects' || cmd === 'projects')
    reply = $$('.project').map(p => p.dataset.name).join('\n') + '\nUse open PROJECT or open projects.';
else if (cmd === 'skills')
    reply = 'C/C++, Python, Java, TypeScript, SQL\nSecurity: Ghidra, GDB, Wireshark, Burp Suite\nEnterprise: Model Context Protocol (MCP), security automation\nSystems: Linux, TCP/IP, Winsock\nUse open skills for the complete toolkit.';
else if (['experience', 'awards', 'coursework'].includes(cmd))
    reply = files[cmd + '.txt'];
else if (cmd === 'contact')
    reply = files['contact.txt'];
else if (cmd === 'resume')
    reply = 'Education, experience, certifications and awards.\nUse open resume to view the journey.';
else if (cmd.startsWith('cat '))
    reply = Object.hasOwn(files, cmd.slice(4)) ? files[cmd.slice(4)] : 'File not found. Type ls.';
else if (cmd.startsWith('open ')) {
    let name = cmd.slice(5), p = $$('.project').find(p => p.dataset.name.toLowerCase() === name);
    if (p) {
        add(raw, 'Opening ' + p.dataset.name + '…');
        openProject(p.dataset.name);
        return;
    }
    if (name === 'about' || name === 'contact' || panels.some(p => p.id === name)) {
        add(raw, 'Opening ' + name + '…');
        show(name);
        return;
    }
    reply = 'Unknown destination. Type ls projects or help.';
}
else
    reply = 'Command not found: ' + raw + '\nType help to see supported commands.'; add(raw, reply); }
listen($('#terminal-form'), 'submit', e => { e.preventDefault(); run(input.value); });
$$('[data-cmd]').forEach(b => listen(b, 'click', () => { run(b.dataset.cmd); input.focus({ preventScroll: true }); }));
listen($('#reset'), 'click', reset);
listen(input, 'keydown', e => { if (e.key === 'ArrowUp') {
    e.preventDefault();
    historyIndex = Math.max(0, historyIndex - 1);
    input.value = historyList[historyIndex] || '';
}
else if (e.key === 'ArrowDown') {
    e.preventDefault();
    historyIndex = Math.min(historyList.length, historyIndex + 1);
    input.value = historyList[historyIndex] || '';
}
else if (e.key === 'Tab' && input.value.trim()) {
    let opts = [...commands, ...Object.keys(files).map(name => 'ls ' + name), ...$$('.project').map(p => 'open ' + p.dataset.name)].filter(c => c.toLowerCase().startsWith(input.value.toLowerCase()));
    if (opts.length) {
        e.preventDefault();
        input.value = opts[0];
    }
} });
reset();
filterProjects();
if (location.hash)
    show(location.hash.slice(1), false);
function pressGroup(sel, value, key) { $$(sel).forEach(b => b.setAttribute('aria-pressed', String(b.dataset[key] === value))); }
$$('[data-jump]').forEach(b => listen(b, 'click', () => {
    show('resume');
    const target = $('[data-journey-target="' + b.dataset.jump + '"]');
    if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'center' });
    }
}));
listen($('#project-sort'), 'change', () => { const v = $('#project-sort').value, items = $$('.project'); items.sort((a, b) => v === 'featured' ? Number(a.dataset.order) - Number(b.dataset.order) : (v === 'az' ? 1 : -1) * a.dataset.name.localeCompare(b.dataset.name)); items.forEach(i => $('#project-grid').append(i)); });
listen($('#clear-projects'), 'click', () => { filter = 'all'; $('#project-search').value = ''; filterProjects(); });
function searchSkills() { let q = $('#skill-search').value.trim().toLowerCase(), count = 0; $$('[data-skill-group]').forEach(t => { let visible = 0; const matches = skillFilter === 'all' || t.dataset.skillGroup === skillFilter; t.querySelectorAll('[data-skill]').forEach(b => { b.hidden = !matches || !(b.dataset.skill + ' ' + t.dataset.skillGroup).toLowerCase().includes(q); if (!b.hidden) {
    visible++;
    count++;
} }); t.hidden = !visible; }); $('#skill-count').textContent = count + ' skills'; $('#skill-empty').hidden = count > 0; $('.toolkit-grid').classList.toggle('filtered', !!q || skillFilter !== 'all'); pressGroup('[data-skill-filter]', skillFilter, 'skillFilter'); }
$$('[data-skill-filter]').forEach(b => listen(b, 'click', () => { skillFilter = b.dataset.skillFilter; searchSkills(); }));
listen($('#skill-search'), 'input', searchSkills);
listen($('#skill-reset'), 'click', () => { skillFilter = 'all'; $('#skill-search').value = ''; searchSkills(); });
searchSkills();
listen(document, 'click', e => { let b = e.target.closest('button'); if (!b)
    return; if (b.dataset.related) {
    openProject(b.dataset.related);
    let card = $$('.project').find(p => p.dataset.name === b.dataset.related);
    if (card)
        card.scrollIntoView({ block: 'center' });
} });

 return () => listeners.forEach(remove => remove());
}
