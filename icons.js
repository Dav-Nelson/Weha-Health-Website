/* ================================================================
   WEHA HEALTH — local icon set
   ----------------------------------------------------------------
   A trimmed, self-hosted build of Lucide v1.8.0 (https://lucide.dev)
   containing only the icons this site uses, so icon rendering never
   depends on a third-party CDN at runtime.

   Why this file exists
   --------------------
   The markup marks icons with data-lucide="name" placeholders, which
   are swapped for inline <svg> elements at runtime. That used to rely
   on https://unpkg.com/lucide@latest — an unpinned third-party bundle.
   If it is blocked, offline, or simply ships a different global, every
   icon disappears at once, and the failure is swallowed by design.
   Shipping the icon bodies locally makes the icons deterministic.

   The IconNode data and the runtime below are copied from Lucide
   v1.8.0 and used under the ISC licence:

     ISC License — Copyright (c) 2026 Lucide Icons and Contributors

     Permission to use, copy, modify, and/or distribute this software
     for any purpose with or without fee is hereby granted, provided
     that the above copyright notice and this permission notice appear
     in all copies.

     THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL
     WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED
     WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE
     AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR
     CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
     LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT,
     NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN
     CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

   Icons that Lucide derives from Feather (arrow-*, check, chevron-down,
   clock, compass, x) are MIT, copyright (c) 2013-present Cole Bemis.

   Adding an icon
   --------------
   1. Copy the icon's IconNode array from Lucide (the Name: [...] block
      in node_modules/lucide/dist/umd/lucide.js) into `icons` below,
      keyed by its PascalCase name (mic-off -> MicOff).
   2. Reference the kebab-case name in markup: <i data-lucide="mic-off"></i>
   Unknown names log a console warning instead of failing silently.
   ================================================================ */
(function (global) {
    'use strict';

    /* Icon bodies — verbatim from Lucide v1.8.0. */
    const icons = {
        Activity: [
            ["path", { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }]
        ],
        ArrowLeft: [
            ["path", { d: "m12 19-7-7 7-7" }],
            ["path", { d: "M19 12H5" }]
        ],
        ArrowRight: [
            ["path", { d: "M5 12h14" }],
            ["path", { d: "m12 5 7 7-7 7" }]
        ],
        ArrowUpRight: [
            ["path", { d: "M7 7h10v10" }],
            ["path", { d: "M7 17 17 7" }]
        ],
        Baby: [
            ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" }],
            ["path", { d: "M15 12h.01" }],
            ["path", { d: "M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" }],
            ["path", { d: "M9 12h.01" }]
        ],
        BookOpen: [
            ["path", { d: "M12 7v14" }],
            ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" }]
        ],
        Building2: [
            ["path", { d: "M10 12h4" }],
            ["path", { d: "M10 8h4" }],
            ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }],
            ["path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }],
            ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" }]
        ],
        Check: [
            ["path", { d: "M20 6 9 17l-5-5" }]
        ],
        ChevronDown: [
            ["path", { d: "m6 9 6 6 6-6" }]
        ],
        Clock: [
            ["circle", { cx: "12", cy: "12", r: "10" }],
            ["path", { d: "M12 6v6l4 2" }]
        ],
        Compass: [
            ["circle", { cx: "12", cy: "12", r: "10" }],
            ["path", { d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" }]
        ],
        HeartPulse: [
            ["path", { d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" }],
            ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" }]
        ],
        Languages: [
            ["path", { d: "m5 8 6 6" }],
            ["path", { d: "m4 14 6-6 2-3" }],
            ["path", { d: "M2 5h12" }],
            ["path", { d: "M7 2h1" }],
            ["path", { d: "m22 22-5-10-5 10" }],
            ["path", { d: "M14 18h6" }]
        ],
        Mail: [
            ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }],
            ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }]
        ],
        Menu: [
            ["path", { d: "M4 5h16" }],
            ["path", { d: "M4 12h16" }],
            ["path", { d: "M4 19h16" }]
        ],
        Mic: [
            ["path", { d: "M12 19v3" }],
            ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
            ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" }]
        ],
        MicOff: [
            ["path", { d: "M12 19v3" }],
            ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }],
            ["path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2" }],
            ["path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2" }],
            ["path", { d: "m2 2 20 20" }],
            ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" }]
        ],
        Play: [
            ["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }]
        ],
        Quote: [
            ["path", { d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }],
            ["path", { d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }]
        ],
        Send: [
            ["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }],
            ["path", { d: "m21.854 2.147-10.94 10.939" }]
        ],
        ShieldCheck: [
            ["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }],
            ["path", { d: "m9 12 2 2 4-4" }]
        ],
        Sparkles: [
            ["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }],
            ["path", { d: "M20 2v4" }],
            ["path", { d: "M22 4h-4" }],
            ["circle", { cx: "4", cy: "20", r: "2" }]
        ],
        Stethoscope: [
            ["path", { d: "M11 2v2" }],
            ["path", { d: "M5 2v2" }],
            ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" }],
            ["path", { d: "M8 15a6 6 0 0 0 12 0v-3" }],
            ["circle", { cx: "20", cy: "10", r: "2" }]
        ],
        Trophy: [
            ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }],
            ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }],
            ["path", { d: "M4 22h16" }],
            ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }],
            ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }],
            ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" }]
        ],
        X: [
            ["path", { d: "M18 6 6 18" }],
            ["path", { d: "m6 6 12 12" }]
        ],
        Zap: [
            ["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" }]
        ]
    };

    /* ------------------------------------------------------------
       Runtime — verbatim from Lucide v1.8.0 (ISC), minus the ~1900
       icons this site does not use and the removed icon-name branch.
    ------------------------------------------------------------ */
    const defaultAttributes = {
        xmlns: 'http://www.w3.org/2000/svg',
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
    };

    const createSVGElement = ([tag, attrs, children]) => {
        const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
        Object.keys(attrs).forEach((name) => {
            element.setAttribute(name, String(attrs[name]));
        });
        if (children && children.length) {
            children.forEach((child) => {
                element.appendChild(createSVGElement(child));
            });
        }
        return element;
    };

    const createElement = (iconNode, customAttrs) => {
        const attrs = Object.assign({}, defaultAttributes, customAttrs || {});
        return createSVGElement(['svg', attrs, iconNode]);
    };

    const hasA11yProp = (props) => {
        for (const prop in props) {
            if (prop.indexOf('aria-') === 0 || prop === 'role' || prop === 'title') return true;
        }
        return false;
    };

    const mergeClasses = (...classes) => classes
        .filter((className, index, array) => Boolean(className) && className.trim() !== '' && array.indexOf(className) === index)
        .join(' ')
        .trim();

    const toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => (p2 ? p2.toUpperCase() : p1.toLowerCase()));

    const toPascalCase = (string) => {
        const camelCase = toCamelCase(string);
        return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    };

    const getAttrs = (element) => Array.from(element.attributes).reduce((attrs, attr) => {
        attrs[attr.name] = attr.value;
        return attrs;
    }, {});

    const getClassNames = (attrs) => {
        if (typeof attrs === 'string') return attrs;
        if (!attrs || !attrs.class) return '';
        if (typeof attrs.class === 'string') return attrs.class.split(' ');
        if (Array.isArray(attrs.class)) return attrs.class;
        return '';
    };

    const replaceElement = (element, options) => {
        const iconMap = options.icons;
        const iconName = element.getAttribute(options.nameAttr);
        if (iconName == null) return;
        const iconNode = iconMap[toPascalCase(iconName)];
        if (!iconNode) {
            console.warn('[Weha icons] "' + iconName + '" is not defined in icons.js — check the spelling or add it.');
            return;
        }
        const elementAttrs = getAttrs(element);
        const iconAttrs = Object.assign(
            {},
            defaultAttributes,
            { 'data-lucide': iconName },
            hasA11yProp(elementAttrs) ? {} : { 'aria-hidden': 'true' },
            options.attrs,
            elementAttrs
        );
        const classNames = mergeClasses(
            'lucide',
            'lucide-' + iconName,
            ...getClassNames(elementAttrs),
            ...getClassNames(options.attrs)
        );
        if (classNames) iconAttrs.class = classNames;
        const svgElement = createElement(iconNode, iconAttrs);
        return element.parentNode && element.parentNode.replaceChild(svgElement, element);
    };

    const createIcons = (options) => {
        const config = options || {};
        const iconMap = config.icons || icons;
        const nameAttr = config.nameAttr || 'data-lucide';
        const root = config.root || document;
        if (!Object.keys(iconMap).length) {
            throw new Error('[Weha icons] Please provide an icons object.');
        }
        if (typeof root === 'undefined') {
            throw new Error('createIcons() only works in a browser environment.');
        }
        Array.from(root.querySelectorAll('[' + nameAttr + ']')).forEach((element) => {
            replaceElement(element, { nameAttr: nameAttr, icons: iconMap, attrs: config.attrs });
        });
        if (config.inTemplates) {
            Array.from(root.querySelectorAll('template')).forEach((template) => {
                createIcons({ icons: iconMap, nameAttr: nameAttr, attrs: config.attrs, root: template.content, inTemplates: true });
            });
        }
    };

    global.lucide = {
        createIcons: createIcons,
        createElement: createElement,
        icons: icons,
        defaultAttributes: defaultAttributes
    };

    /* Render as soon as this deferred script runs, so the icons do not
       depend on script.js loading successfully. Idempotent. */
    const autoRender = () => {
        try { createIcons(); } catch (err) { /* icons are decorative — never break the page */ }
    };
    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoRender);
        else autoRender();
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);