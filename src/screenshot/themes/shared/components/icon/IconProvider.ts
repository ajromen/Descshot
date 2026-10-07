const ICONIFY_API = "https://api.iconify.design";

export const iconProviders = {
    material: {
        url: (name: string) => `${ICONIFY_API}/material-symbols/${name.replace(/_/g, "-")}-rounded.svg`,
    },
    lucide: {
        url: (name: string) => `${ICONIFY_API}/lucide/${name}.svg`,
    },
} satisfies Record<string, {url: (name: string) => string}>;

export type IconSet = keyof typeof iconProviders;