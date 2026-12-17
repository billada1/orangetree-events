// Responsive image widths (owner, 17 Dec 2026: "highest quality images"). Full-width headers go up to 2880px for
// large high-density screens. A list is cut at the source's own width, which is always offered, so a picture is
// never upscaled and the sharpest copy is always available.
export const HERO_WIDTHS = [640, 960, 1280, 1600, 1920, 2400, 2880];
export const FRAME_WIDTHS = [380, 540, 760, 1080, 1440];

export const upTo = (widths: number[], max: number): number[] => [...widths.filter((w) => w < max), max];
