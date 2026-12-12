(function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) { return; }
    }
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
})(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=114486975', 'ym');

ym(114486975, 'init', {
    ssr: true,
    webvisor: false,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true
});

document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var goal = null;
    if (href.indexOf('t.me/') > -1) goal = 'telegram';
    else if (/\.pdf(\?|#|$)/.test(href)) goal = 'pdf';
    else if (href.indexOf('hh.ru') > -1) goal = 'hh';
    else if (href.indexOf('mailto:') === 0) goal = 'email';
    else if (href.indexOf('tel:') === 0) goal = 'phone';
    else if (href.indexOf('rustore.ru') > -1) goal = 'rustore';
    else if (href.indexOf('figma.com') > -1) goal = 'figma';
    else if (/case-[a-z]+\.html/.test(href)) goal = 'case';
    if (goal && window.ym) ym(114486975, 'reachGoal', goal);
}, true);
