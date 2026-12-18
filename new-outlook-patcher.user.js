// ==UserScript==
// @name         New Outlook Patcher (Web)
// @name:zh-CN   新版 Outlook 网页版去广告与精简
// @namespace    https://github.com/poohpiggy
// @version      1.0.0
// @description  Removes ads, promotional sidebar/header items, and tips on Outlook.com / Outlook Web
// @description:zh-CN 屏蔽 Outlook.com 网页版中的邮件列表首条广告、OneDrive 横幅、广告面板、Tips 提示弹窗及侧边栏/顶栏推广入口
// @author       poohpiggy
// @license      GPL-3.0
// @homepageURL  https://github.com/poohpiggy/NewOutlookPatcher-Userscript
// @supportURL   https://github.com/poohpiggy/NewOutlookPatcher-Userscript/issues
// @updateURL    https://raw.githubusercontent.com/poohpiggy/NewOutlookPatcher-Userscript/main/new-outlook-patcher.user.js
// @downloadURL  https://raw.githubusercontent.com/poohpiggy/NewOutlookPatcher-Userscript/main/new-outlook-patcher.user.js
// @match        https://outlook.live.com/*
// @match        https://outlook.office.com/*
// @match        https://outlook.office365.com/*
// @match        https://outlook.cloud.microsoft/*
// @match        https://outlook-sdf.live.com/*
// @match        https://outlook-sdf.office.com/*
// @match        https://outlook-sdf.office365.com/*
// @match        https://outlook-sdf.cloud.microsoft/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

// Credits & Upstream:
// - Original project: https://github.com/valinet/NewOutlookPatcher (GPL-3.0)
// - Active fork (CSS & React Fiber rules): https://github.com/dyang886/NewOutlookPatcher (GPL-3.0)

(() => {
    'use strict';

    if (window[Symbol.for('NewOutlookPatcherWeb')]) return;
    window[Symbol.for('NewOutlookPatcherWeb')] = true;

    const OPTIONS = [
        {
            key: 'disableFirstMailAd',
            label: 'Disable ad as first item in e-mails list',
            css: '#OwaContainer, #OwaContainerSlot1, .kk1xx._Bfyd.iIsOF.IjQyD, .kk1xx.lHRXq.iIsOF.IjQyD, .jYY8g',
            components: ['MessageAdList'],
        },
        {
            key: 'disableOneDriveBanner',
            label: 'Disable OneDrive banner',
            css: '.syTot',
            components: ['LeftnavUpsell'],
        },
        {
            key: 'disableAdsPanel',
            label: 'Disable ads panel',
            css: '.GssDD',
            components: ['AdsPanel'],
        },
        {
            key: 'disableTips',
            label: 'Disable "Tips" popups',
            css: ".ms-Layer:has(img[src*='RewardsSweepstakesIllustration'])",
            components: ['OutlookTeachingBubble', 'OutlookInlineTips', 'RewardsSweepstakesTip'],
        },
        {
            key: 'disableWordIcon',
            label: 'Disable Word icon in sidebar',
            css: "[id='34318026-c018-414b-abb3-3e32dfb9cc4c']",
            components: [],
        },
        {
            key: 'disableExcelIcon',
            label: 'Disable Excel icon in sidebar',
            css: "[id='c5251a9b-a95d-4595-91ee-a39e6eed3db2']",
            components: [],
        },
        {
            key: 'disablePowerPointIcon',
            label: 'Disable PowerPoint icon in sidebar',
            css: "[id='48cb9ead-1c19-4e1f-8ed9-3d60a7e52b18']",
            components: [],
        },
        {
            key: 'disableToDoIcon',
            label: 'Disable To Do icon in sidebar',
            css: "[id='59391057-d7d7-49fd-a041-d8e4080f05ec'], [id='0d5c91ee-5be2-4b79-81ed-23e6c4580427']",
            components: [],
        },
        {
            key: 'disableOneDriveIcon',
            label: 'Disable OneDrive icon in sidebar',
            css: "[id='39109bd4-9389-4731-b8d6-7cc1a128d0b3']",
            components: [],
        },
        {
            key: 'disableMoreAppsIcon',
            label: 'Disable More apps icon in sidebar',
            css: "[data-tid='appbar-flyout-button'], .___1fkhojs.f22iagw.f122n59.f1vx9l62.f1c21dwh.fqerorx.f1i5mqs4",
            components: [],
        },
        {
            key: 'disableRewardsButton',
            label: 'Disable Rewards button in title bar',
            css: '#owaRewardsBtn_container, [data-overflow-item]:has(> #owaRewardsBtn_container)',
            components: ['RewardsMedallion'],
        },
        {
            key: 'disableBuyM365Button',
            label: 'Disable Buy Microsoft 365 button in title bar',
            css: '#owaBuyMicrosoft365Btn_container',
            components: [],
        },
    ];

    const getEnabled = key => (typeof GM_getValue === 'function' ? GM_getValue(key, true) : true);
    const setEnabled = (key, val) => { if (typeof GM_setValue === 'function') GM_setValue(key, val); };

    const styleId = 'NewOutlookPatcherWeb';
    let styleObs = null;
    let domObs = null;
    let fiberKey = null;

    const getFiber = el => {
        if (fiberKey && el[fiberKey]) return el[fiberKey];
        const key = Object.keys(el).find(k => k.startsWith('__reactFiber$'));
        if (key) fiberKey = key;
        return key && el[key];
    };

    const compName = t =>
        t && (t.displayName || t.name ||
            (t.render && (t.render.displayName || t.render.name)) ||
            (t.type && (t.type.displayName || t.type.name)));

    const isHiddenComp = (el, list) => {
        const fiber = getFiber(el);
        for (let owner = fiber && fiber.return; owner; owner = owner.return) {
            if (typeof owner.type === 'string') {
                if (owner.stateNode && owner.stateNode.contains && owner.stateNode.contains(el)) return false;
                continue;
            }
            const name = compName(owner.type);
            if (typeof name === 'string' && list.some(p => name.startsWith(p))) return true;
        }
        return false;
    };

    const hide = (el, list) => { if (isHiddenComp(el, list)) el.setAttribute('data-nop-hidden', ''); };
    const hideAll = (root, list) => {
        hide(root, list);
        for (const el of root.getElementsByTagName('*')) hide(el, list);
    };

    const applyStyle = text => {
        if (styleObs) { styleObs.disconnect(); styleObs = null; }
        const existing = document.getElementById(styleId);
        if (!text) { if (existing) existing.remove(); return; }
        if (existing) { existing.textContent = text; return; }
        const inject = () => {
            if (document.getElementById(styleId)) return true;
            const parent = document.head || document.documentElement;
            if (!parent) return false;
            const el = document.createElement('style');
            el.id = styleId;
            el.appendChild(document.createTextNode(text));
            parent.appendChild(el);
            return true;
        };
        if (!inject()) {
            styleObs = new MutationObserver((_, obs) => {
                if (inject()) { obs.disconnect(); styleObs = null; }
            });
            styleObs.observe(document, { childList: true });
        }
    };

    const applyAll = () => {
        const active = OPTIONS.filter(o => getEnabled(o.key));
        const selectors = active.map(o => o.css).filter(Boolean);
        const components = active.flatMap(o => o.components);

        let css = '';
        if (selectors.length) {
            css += `${selectors.join(', ')}, [data-nop-hidden] { display: none !important; } `;
        }
        const flexFixes = [];
        if (getEnabled('disableRewardsButton')) flexFixes.push('#owaHeaderButtonGroupRight_container:has(#owaRewardsBtn_container)');
        if (getEnabled('disableBuyM365Button')) flexFixes.push('#owaHeaderButtonGroupRight_container:has(#owaBuyMicrosoft365Btn_container)');
        if (flexFixes.length) {
            css += `${flexFixes.join(', ')} { justify-content: flex-end !important; }`;
        }

        applyStyle(css);

        if (domObs) { domObs.disconnect(); domObs = null; }
        for (const el of document.querySelectorAll('[data-nop-hidden]')) {
            el.removeAttribute('data-nop-hidden');
        }
        if (!components.length || window !== window.top) return;

        if (document.documentElement) hideAll(document.documentElement, components);
        domObs = new MutationObserver(records => {
            for (const r of records) {
                for (const n of r.addedNodes) {
                    if (n.nodeType === 1) hideAll(n, components);
                }
            }
        });
        domObs.observe(document, { childList: true, subtree: true });
    };

    if (typeof GM_registerMenuCommand === 'function') {
        for (const opt of OPTIONS) {
            GM_registerMenuCommand(`${getEnabled(opt.key) ? '✅' : '❌'} ${opt.label}`, () => {
                setEnabled(opt.key, !getEnabled(opt.key));
                location.reload();
            });
        }
    }

    applyAll();
})();
