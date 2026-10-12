export const ICONIFY_API = "https://api.iconify.design";

const MATERIAL_PREFIX = "material-symbols";
const MATERIAL_SUFFIX = "-rounded";

export const materialCollectionUrl = `${ICONIFY_API}/collection?prefix=${MATERIAL_PREFIX}`;

export const toMaterialIconId = (name: string) => `${name.replace(/_/g, "-")}${MATERIAL_SUFFIX}`;

export const fromMaterialIconId = (id: string) =>
    id.endsWith(MATERIAL_SUFFIX) ? id.slice(0, -MATERIAL_SUFFIX.length).replace(/-/g, "_") : null;

export const iconProviders = {
    material: {
        url: (name: string) => `${ICONIFY_API}/${MATERIAL_PREFIX}/${toMaterialIconId(name)}.svg`,
    },
    lucide: {
        url: (name: string) => `${ICONIFY_API}/lucide/${name}.svg`,
    },
} satisfies Record<string, {url: (name: string) => string}>;

export type IconSet = keyof typeof iconProviders;
