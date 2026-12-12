/* ================================================================
   WEHA HEALTH — Interactive behaviours
   Vanilla ES6+. No build step. Lucide icons are optional (guarded).
   ================================================================ */
(function () {
    'use strict';

    /* ------------------------------------------------------------
       1. CONFIG — timing values for the on-page voice demo
    ------------------------------------------------------------ */
    const TIMING = {
        cardRecording: 2400,  // ms the hero card "listens"
        thinking: 1700,       // ms Weha "thinks" before replying
        modalListening: 2500, // ms the modal listens before transcribing
        modalThinking: 1900,  // ms before the typed reply appears
        modalHold: 1600       // ms the reply stays on screen
    };

    const AI_REPLIES = [
        'Thanks for telling me, mama. Let\u2019s talk it through gently — a couple of quick questions will help me understand better. \uD83D\uDC9A',
        'That\u2019s a great question. Here\u2019s what most care providers would suggest for this situation\u2026',
        'Many mothers feel this way, and it\u2019s usually nothing to worry about. Let me walk you through a few calming checks.'
    ];

    /* ------------------------------------------------------------
       2. HELPERS
    ------------------------------------------------------------ */
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    /* If Lucide fails to load, the UI still works. */
    const refreshIcons = () => {
        if (window.lucide && typeof lucide.createIcons === 'function') {
            try { lucide.createIcons(); } catch (err) { /* noop */ }
        }
    };

    /* ------------------------------------------------------------
       3. TOAST — feedback for demo events
    ------------------------------------------------------------ */
    let toastTimer = null;
    function showToast(message, iconName) {
        iconName = iconName || 'check';
        let toast = $('#toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            toast.className = 'toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.innerHTML = '<span class="toast-icon" aria-hidden="true"><i data-lucide="' + iconName + '"></i></span><span>' + message + '</span>';
        refreshIcons();
        toast.classList.add('show');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3400);
    }

    /* ------------------------------------------------------------
       4. NAVIGATION — mobile menu, glass-on-scroll, active underline
    ------------------------------------------------------------ */
    const navBar = $('#nav-bar');
    const menuToggle = $('#menu-toggle');
    const navLinks = $('#nav-links');
    const navBackdrop = $('#nav-backdrop');
    const navItems = $$('.nav-item');

    function setMobileMenu(open) {
        if (!navLinks) return;
        navLinks.classList.toggle('open', open);
        if (menuToggle) {
            menuToggle.classList.toggle('open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
        }
        if (navBackdrop) navBackdrop.hidden = !open;
        document.body.classList.toggle('no-scroll', open);
    }

    function setActiveNav(id) {
        navItems.forEach((link) => {
            const isActive = link.getAttribute('href') === '#' + id;
            link.classList.toggle('is-active', isActive);
            if (isActive) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => setMobileMenu(!navLinks.classList.contains('open')));
    }
    navItems.forEach((link) => link.addEventListener('click', () => setMobileMenu(false)));
    if (navBackdrop) navBackdrop.addEventListener('click', () => setMobileMenu(false));

    window.addEventListener('scroll', () => {
        navBar.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });
    navBar.classList.toggle('scrolled', window.scrollY > 24);

    /* Active link follows scroll position */
    const sectionLinks = navItems.map((link) => $(link.getAttribute('href')));
    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveNav(entry.target.id);
            });
        }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
        sectionLinks.forEach((section) => section && navObserver.observe(section));
    }

    /* ------------------------------------------------------------
       5. SCROLL REVEAL
    ------------------------------------------------------------ */
    const revealEls = $$('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('visible'));
    }

    /* ------------------------------------------------------------
       6. HERO AI CARD — inline conversation demo
    ------------------------------------------------------------ */
    const aiChat = $('#ai-chat');
    const askButton = $('#ask-button');
    const askLabel = askButton ? $('.ask-label', askButton) : null;
    const aiHint = $('#ai-hint');
    const chips = $$('.chip');

    let cardBusy = false;

    function addChatMsg(text, type) {
        if (!aiChat) return;
        const msg = document.createElement('div');
        msg.className = 'msg ' + (type === 'ai' ? 'msg-ai' : 'msg-user');
        const inner = document.createElement('p');
        inner.textContent = text;
        msg.appendChild(inner);
        aiChat.appendChild(msg);
    }

    function addTypingBubble(container) {
        const el = document.createElement('div');
        el.className = (container && container !== aiChat)
            ? 't-typing' : 'msg msg-ai msg-typing';
        el.setAttribute('aria-label', 'Weha is typing…');
        el.innerHTML = '<i></i><i></i><i></i>';
        (container || aiChat).appendChild(el);
        return el;
    }

    function pickReply() {
        return AI_REPLIES[Math.floor(Math.random() * AI_REPLIES.length)];
    }

    async function simulateCardReply(promptText) {
        if (cardBusy) return;
        cardBusy = true;
        addChatMsg(promptText, 'user');
        const typing = addTypingBubble();
        await wait(TIMING.thinking);
        if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
        addChatMsg(pickReply(), 'ai');
        cardBusy = false;
    }

    chips.forEach((chip) => {
        chip.addEventListener('click', () => {
            simulateCardReply(chip.textContent.trim());
            chip.blur();
        });
    });

    /* "Ask Weha": inline "listening" state on the card plus the
       immersive voice session that opens in the modal below. */
    async function startCardRecording() {
        askButton.classList.add('is-listening');
        if (askLabel) askLabel.textContent = 'Listening…';
        if (aiHint) aiHint.textContent = 'Listening for your question…';
        await wait(TIMING.cardRecording);
        askButton.classList.remove('is-listening');
        if (askLabel) askLabel.textContent = 'Ask Weha';
        if (aiHint) aiHint.textContent = 'Try a suggestion below — this demo records nothing.';
    }

    let recordingLock = false;
    if (askButton) {
        askButton.addEventListener('click', () => {
            if (recordingLock) return;
            recordingLock = true;
            startCardRecording().then(() => { recordingLock = false; });
            openVoiceSession();
        });
    }

    /* ------------------------------------------------------------
       7. VOICE MODAL — mock voice session
    ------------------------------------------------------------ */
    const modal = $('#voice-modal');
    const micOrb = $('#mic-orb');
    const modalStatusText = $('#modal-status-text');
    const micHint = $('#mic-hint');
    const transcript = $('#transcript');

    let modalOpen = false;
    let modalMuted = false;
    let voiceSessionId = 0;

    function setModalStatus(text) {
        if (modalStatusText) modalStatusText.textContent = text;
    }

    function openVoiceSession() {
        if (!modal || modalOpen) return;
        modalOpen = true;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        transcript.innerHTML = '';
        document.body.classList.add('no-scroll');
        const closeBtn = $('.modal-close', modal);
        if (closeBtn) window.setTimeout(() => closeBtn.focus(), 60);
        runVoiceDemo(++voiceSessionId);
    }

    function closeVoiceModal() {
        if (!modal || !modalOpen) return;
        modalOpen = false;
        voiceSessionId += 1; /* invalidate any pending demo chain */
        modalMuted = false;
        if (micOrb) micOrb.classList.remove('is-muted');
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        if (askButton) askButton.focus();
        showToast('Demo finished — no audio was recorded. \uD83D\uDC9A', 'shield-check');
    }

    function transcriptLine(text, who) {
        const line = document.createElement('div');
        line.className = 't-line t-' + who;
        const p = document.createElement('p');
        p.textContent = text;
        line.appendChild(p);
        transcript.appendChild(line);
    }

    async function runVoiceDemo(id) {
        setModalStatus('Listening…');
        if (micHint) micHint.textContent = 'Speak now — I\u2019m listening\u2026';
        await wait(TIMING.modalListening);
        if (id !== voiceSessionId) return;

        transcriptLine('I\u2019ve been having headaches when I wake up in the morning\u2026', 'user');
        setModalStatus('Understanding…');
        await wait(900);
        if (id !== voiceSessionId) return;

        setModalStatus('Checking trusted guidance…');
        const typing = addTypingBubble(transcript);
        await wait(TIMING.modalThinking);
        if (id !== voiceSessionId) return;

        if (typing && typing.parentNode) typing.parentNode.removeChild(typing);
        transcriptLine('Thanks for telling me, mama. Many mothers get morning headaches — let\u2019s run a gentle 3-minute check together. \uD83D\uDC9A', 'ai');
        setModalStatus('Ready to help');
        if (micHint) micHint.textContent = 'That\u2019s the demo! Tap the mic to replay it, or close.';
        await wait(TIMING.modalHold);
        if (id === voiceSessionId) closeVoiceModal();
    }

    if (micOrb) {
        micOrb.addEventListener('click', () => {
            modalMuted = !modalMuted;
            micOrb.classList.toggle('is-muted', modalMuted);
            setModalStatus(modalMuted ? 'Paused' : 'Listening…');
            if (micHint) {
                micHint.textContent = modalMuted
                    ? 'Tap the mic to resume\u2026'
                    : 'Speak now — I\u2019m listening\u2026';
            }
        });
    }

    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target.closest('[data-close-modal]')) closeVoiceModal();
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            setMobileMenu(false);
            closeVoiceModal();
        }
    });

    /* ------------------------------------------------------------
       8. HOW IT WORKS — expandable steps
    ------------------------------------------------------------ */
    $$('.step-toggle').forEach((toggle) => {
        toggle.addEventListener('click', () => {
            const card = toggle.closest('.step-card');
            const isOpen = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!isOpen));
            card.classList.toggle('expanded', !isOpen);
        });
    });

    /* ------------------------------------------------------------
       9. NEWSLETTER + FOOTER YEAR
    ------------------------------------------------------------ */
    const newsletterForm = $('#newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const input = $('#newsletter-email');
            const email = (input && input.value.trim()) || '';
            if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
                input.value = '';
                showToast('Thanks for subscribing — you\u2019re on the list! \uD83D\uDC9A');
            } else {
                showToast('Please enter a valid email address first', 'mail');
                if (input) input.focus();
            }
        });
    }

    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ------------------------------------------------------------
       10. ACHIEVEMENT CARDS — pointer-tracked tilt and spotlight
    ------------------------------------------------------------ */
    const achievementCards = $$('.achievement-card');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    achievementCards.forEach((card) => {
        let frame = 0;
        let lastPointer = null;

        const applyTilt = () => {
            frame = 0;
            if (!lastPointer) return;
            const rect = card.getBoundingClientRect();
            const x = Math.min(Math.max((lastPointer.clientX - rect.left) / rect.width, 0), 1);
            const y = Math.min(Math.max((lastPointer.clientY - rect.top) / rect.height, 0), 1);
            card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
            card.style.setProperty('--rx', ((0.5 - y) * 5).toFixed(2) + 'deg');
            card.style.setProperty('--ry', ((x - 0.5) * 5).toFixed(2) + 'deg');
            card.style.setProperty('--glow', '1');
        };

        const resetTilt = () => {
            if (frame) {
                window.cancelAnimationFrame(frame);
                frame = 0;
            }
            lastPointer = null;
            card.classList.remove('is-hovering');
            card.style.setProperty('--rx', '0deg');
            card.style.setProperty('--ry', '0deg');
            card.style.setProperty('--glow', '0');
        };

        card.addEventListener('pointerenter', () => {
            if (reduceMotion.matches || !finePointer.matches) return;
            card.classList.add('is-hovering');
        });
        card.addEventListener('pointermove', (event) => {
            if (reduceMotion.matches || !finePointer.matches) return;
            lastPointer = event;
            if (!frame) frame = window.requestAnimationFrame(applyTilt);
        }, { passive: true });
        card.addEventListener('pointerleave', resetTilt);
        card.addEventListener('pointercancel', resetTilt);
    });

    /* ------------------------------------------------------------
       11. INIT
    ------------------------------------------------------------ */
    function init() {
        refreshIcons();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();