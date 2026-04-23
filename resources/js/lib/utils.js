import clsx from 'clsx';

export function cn(...inputs) {
    return clsx(inputs);
}

export function formatDate(value, options = {}) {
    if (!value) {
        return 'Present';
    }

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        year: 'numeric',
        ...options,
    }).format(new Date(value));
}

export function parseErrors(error) {
    const bag = error?.response?.data?.errors;

    if (!bag) {
        return error?.response?.data?.message || 'Something went wrong.';
    }

    return Object.values(bag).flat().join('\n');
}
