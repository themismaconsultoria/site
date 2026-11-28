(() => {
    const key = 'themis-analytics';
    const measurementId = 'G-5MSVHK6R25';

    function preference() {
        try { return localStorage.getItem(key); }
        catch { return null; }
    }

    function startAnalytics() {
        if (document.getElementById('themis-google-tag')) return;
        window['ga-disable-' + measurementId] = false;
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

        const script = document.createElement('script');
        script.id = 'themis-google-tag';
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
        document.head.append(script);
    }

    const banner = document.createElement('aside');
    banner.className = 'cookie-banner';
    banner.setAttribute('aria-label', 'Preferências de cookies');
    banner.hidden = true;
    banner.innerHTML = `
        <p>Você pode permitir cookies do Google Analytics para medir o uso do site.
        Saiba mais na <a href="/privacidade.html">Política de Privacidade</a>.</p>
        <div class="cookie-buttons">
            <button type="button" data-choice="no">Recusar análise</button>
            <button type="button" data-choice="yes">Permitir análise</button>
        </div>`;
    document.body.append(banner);

    let opener;
    document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
        button.addEventListener('click', () => {
            opener = button;
            banner.hidden = false;
            banner.querySelector('button').focus();
        });
    });

    banner.querySelectorAll('[data-choice]').forEach((button) => {
        button.addEventListener('click', () => {
            const choice = button.dataset.choice;
            try { localStorage.setItem(key, choice); }
            catch { /* Apply the choice for this page when storage is unavailable. */ }

            if (choice === 'yes') {
                startAnalytics();
                window['ga-disable-' + measurementId] = false;
            } else {
                window['ga-disable-' + measurementId] = true;
                for (const cookie of document.cookie.split(';')) {
                    const name = cookie.trim().split('=')[0];
                    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
                    document.cookie = name + '=; Max-Age=0; path=/';
                    document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname;
                }
            }

            banner.hidden = true;
            opener?.focus();
        });
    });

    if (preference() === 'yes') startAnalytics();
    else if (preference() !== 'no') banner.hidden = false;
})();
