(function () {
    var SESSION_KEY = 'pactform_preloader_seen';
    var alreadySeen = false;
    try {
        alreadySeen = window.sessionStorage && window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch (e) {}

    var preloaderNow = document.getElementById('site-preloader');
    if (alreadySeen) {
        if (preloaderNow) preloaderNow.classList.add('is-hidden');
        document.documentElement.classList.remove('preloader-active');
        return;
    }

    document.documentElement.classList.add('preloader-active');

    document.addEventListener('DOMContentLoaded', function () {
        var preloader = document.getElementById('site-preloader');
        if (!preloader) {
            document.documentElement.classList.remove('preloader-active');
            return;
        }

        try {
            if (window.sessionStorage) window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch (e) {}

        var HOLD_MS = 850;
        var FADE_MS = 320;

        setTimeout(function () {
            preloader.classList.add('is-hiding');
            document.documentElement.classList.remove('preloader-active');

            setTimeout(function () {
                preloader.classList.add('is-hidden');
            }, FADE_MS);
        }, HOLD_MS);
    });
})();
