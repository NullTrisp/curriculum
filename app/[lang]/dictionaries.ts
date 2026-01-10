const dictionaries = {
    en: () => import('./dictionaries/en.json').then((module) => module.default),
    es: () => import('./dictionaries/es.json').then((module) => module.default),
};

export type Locale = keyof typeof dictionaries;

export const getDictionary = async (locale: Locale) => {
    // Fallback to 'en' if the locale is not supported
    const loader = dictionaries[locale] ?? dictionaries.en;
    return loader();
};

// This export allows you to use the type in your components
export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;