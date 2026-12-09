export function dismissSplashSoon(onGone, options = {}) {
    const { showMs = 1500, fadeMs = 400, id = 'splash' } = options;
    const splash = document.getElementById(id);
    if (!splash) {
        onGone?.();
        return;
    }
    let gone = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dismiss = () => {
        if (gone)
            return;
        gone = true;
        window.removeEventListener('keydown', dismiss);
        splash.classList.add('is-leaving');
        window.setTimeout(() => {
            splash.remove();
            onGone?.();
        }, reduceMotion ? 0 : fadeMs);
    };
    splash.addEventListener('click', (e) => {
        e.stopPropagation();
        dismiss();
    });
    window.addEventListener('keydown', dismiss);
    window.setTimeout(dismiss, showMs);
}
