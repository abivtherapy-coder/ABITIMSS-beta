'use strict';
(()=>{const android=/Android/i.test(navigator.userAgent),url=android?'https://play.google.com/store/apps/details?id=com.ia.enfermeria':'https://apps.apple.com/app/id6502212025';document.querySelectorAll('[data-nanda-link]').forEach(link=>link.href=url);})();
