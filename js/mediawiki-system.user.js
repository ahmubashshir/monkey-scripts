// ==UserScript==
// @name        MediaWiki System Theme
// @version     1.0.1
// @description Automatically use the system color scheme on MediaWiki sites.
// @match       *://*.wikipedia.org/*
// @match       *://*.wiktionary.org/*
// @match       *://*.wikibooks.org/*
// @match       *://*.wikiquote.org/*
// @match       *://*.wikisource.org/*
// @match       *://*.wikinews.org/*
// @match       *://*.wikiversity.org/*
// @match       *://*.wikivoyage.org/*
// @match       *://*.wikimedia.org/*
// @match       *://*.mediawiki.org/*
// @grant       none
// @run-at      document-idle
// @updateURL   https://ahmubashshir.github.io/monkey-scripts/js/mediawiki-system.user.js
// ==/UserScript==

(() => {
	'use strict';
	const readyMW = new Promise((resolve, reject) => {
		let timeout = 550; // 5.5s
		const check = () => {
			timeout -= 1;
			if (typeof window.mw?.loader?.using === 'function') {
				resolve(window.mw);
			} else if (timeout > 0) {
				setTimeout(check, 10);
			} else {
				reject(new Error("window.mw not resolved after 5.5s"));
			}
		};

		check();
	});

	(() => {
		const classes = document.documentElement.classList;
		const expected = 'skin-theme-clientpref-os';

		if (classes.contains(expected)) return;

		[...classes]
		.filter(cls => /^skin-theme-clientpref-(day|night|os)$/.test(cls))
			.forEach(cls => classes.remove(cls));

		classes.add(expected);
	})();

	readyMW.then(async mw => {
			await mw.loader.using('mediawiki.user');
			if (mw.user.clientPrefs.get('skin-theme') !== 'os') {
				mw.user.clientPrefs.set('skin-theme', 'os');
			}
		})
		.catch(error => {
			console.warn('[MediaWiki System Theme]', error);
		});
})();