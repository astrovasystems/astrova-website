// Fingerprinted URLs for everything in src/assets.
const files = import.meta.glob('../assets/**/*.{webp,png,jpg}', { eager: true, import: 'default' });

export function img(name) {
  const file = files[`../assets/${name}`];
  if (!file) throw new Error(`Missing image: ${name}`);
  return file.src;
}
