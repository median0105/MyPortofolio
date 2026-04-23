import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { Toaster, toast } from 'sonner';
import { useEffect } from 'react';
import { useThemeStore } from './stores/theme';

const appName = import.meta.env.VITE_APP_NAME || 'Portfolio';

function AppShell({ children, flash }) {
    const initialize = useThemeStore((state) => state.initialize);
    const theme = useThemeStore((state) => state.theme);

    useEffect(() => {
        initialize();
    }, [initialize]);

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }

        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    return (
        <>
            {children}
            <Toaster richColors position="top-right" theme={theme} />
        </>
    );
}

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <AppShell flash={props.initialPage.props.flash}>
                <App {...props} />
            </AppShell>,
        );
    },
    progress: {
        color: '#6366F1',
    },
});
