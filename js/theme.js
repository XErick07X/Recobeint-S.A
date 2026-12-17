(() => {
    const storageKey = 'recobeint-theme-preference-v2';
    const legacyStorageKey = 'recobeint-theme-override';
    let themePreference = null;
    let themeToggle = null;

    const removeStoredPreference = () => {
        try {
            window.localStorage.removeItem(storageKey);
        } catch (error) {
            console.warn('Could not clear the saved theme preference.', error);
        }
    };

    const readStoredPreference = () => {
        let saved;
        let sourceKey = storageKey;
        try {
            saved = window.localStorage.getItem(storageKey);
            if (!saved) {
                saved = window.localStorage.getItem(legacyStorageKey);
                sourceKey = legacyStorageKey;
            }
        } catch (error) {
            console.warn('Could not read the saved theme preference.', error);
            return null;
        }
        if (!saved) return null;

        let override;
        try {
            override = JSON.parse(saved);
        } catch (error) {
            console.warn('The saved theme preference is invalid.', error);
            removeStoredPreference();
            return null;
        }

        let theme = null;
        if (override === 'dark' || override === 'light') {
            theme = override;
        } else if (
            override &&
            (override.theme === 'dark' || override.theme === 'light') &&
            Number.isFinite(override.expiresAt) &&
            override.expiresAt > Date.now()
        ) {
            theme = override.theme;
        }

        if (!theme) {
            if (sourceKey === storageKey) {
                console.warn('The saved theme preference is invalid.');
                removeStoredPreference();
            }
            return null;
        }

        if (sourceKey === legacyStorageKey) {
            saveThemePreference(theme);
        }
        return theme;
    };

    const saveThemePreference = theme => {
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(theme));
        } catch (error) {
            console.warn('Could not save the theme preference.', error);
        }
    };

    const updateToggle = theme => {
        if (!themeToggle) return;
        const nextTheme = theme === 'dark' ? 'claro' : 'oscuro';
        themeToggle.setAttribute('aria-label', `Activar modo ${nextTheme}`);
        themeToggle.setAttribute('title', `Activar modo ${nextTheme}`);
        themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
        themeToggle.innerHTML = `<i class="fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
    };

    const applyTheme = theme => {
        document.documentElement.dataset.theme = theme;
        updateToggle(theme);
    };

    const getCurrentTheme = () => {
        return themePreference || 'dark';
    };

    const syncTheme = () => applyTheme(getCurrentTheme());

    const insertThemeToggle = () => {
        const nav = document.querySelector('.header-vip .nav-vip-group');
        const portalHeader = document.querySelector('.portal-header');
        const parent = nav || portalHeader;
        if (!parent || parent.querySelector('.theme-toggle')) return;

        themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle';
        themeToggle.type = 'button';
        themeToggle.addEventListener('click', () => {
            const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            themePreference = theme;
            saveThemePreference(theme);
            applyTheme(theme);
        });
        parent.appendChild(themeToggle);
        updateToggle(document.documentElement.dataset.theme);
    };

    themePreference = readStoredPreference();
    syncTheme();

    window.addEventListener('storage', event => {
        if (event.key !== storageKey && event.key !== null) return;
        themePreference = readStoredPreference();
        syncTheme();
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', insertThemeToggle, { once: true });
    } else {
        insertThemeToggle();
    }
})();
