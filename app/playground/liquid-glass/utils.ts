type MapOptions = {
  width: number;
  height: number;
  radius: number;
  depth: number; // bezel width: how far in from the edge the refraction reaches
  lens?: boolean; // full-axis gradients, no neutral center: magnifies the whole area
};

type FilterOptions = MapOptions & {
  strength: number; // feDisplacementMap scale
  chromaticAberration: number;
};

const toDataUri = (svg: string) =>
  "data:image/svg+xml;utf8," + encodeURIComponent(svg);

/**
 * Displacement map sized to the element.
 * R channel drives x, G drives y (#80 = no shift). Two screen-blended
 * gradients give the per-axis offset, and a blurred gray rounded rect
 * cancels the displacement in the middle so only the edges bend.
 */
export function getDisplacementMap({
  width,
  height,
  radius,
  depth,
  lens = false,
}: MapOptions) {
  // Lens: gradients span the whole axis, which the blog notes "only scale the
  // image uniformly" — exactly what a magnifier wants. Edge mode insets them
  // and masks the middle so only the bezel bends.
  const yInset = lens ? 0 : (radius / height) * 15;
  const xInset = lens ? 0 : (radius / width) * 15;

  const svg = `<svg height="${height}" width="${width}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <style>.mix { mix-blend-mode: screen; }</style>
    <defs>
      <linearGradient id="Y" x1="0" x2="0" y1="${Math.ceil(yInset)}%" y2="${Math.floor(100 - yInset)}%">
        <stop offset="0%" stop-color="#0F0" />
        <stop offset="100%" stop-color="#000" />
      </linearGradient>
      <linearGradient id="X" x1="${Math.ceil(xInset)}%" x2="${Math.floor(100 - xInset)}%" y1="0" y2="0">
        <stop offset="0%" stop-color="#F00" />
        <stop offset="100%" stop-color="#000" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" height="${height}" width="${width}" fill="#808080" />
    <g filter="blur(2px)">
      <rect x="0" y="0" height="${height}" width="${width}" fill="#000080" />
      <rect x="0" y="0" height="${height}" width="${width}" fill="url(#Y)" class="mix" />
      <rect x="0" y="0" height="${height}" width="${width}" fill="url(#X)" class="mix" />
      ${
        lens
          ? ""
          : `<rect
        x="${depth}" y="${depth}"
        height="${Math.max(height - 2 * depth, 0)}" width="${Math.max(width - 2 * depth, 0)}"
        fill="#808080" rx="${radius}" ry="${radius}"
        filter="blur(${depth}px)"
      />`
      }
    </g>
  </svg>`;

  return toDataUri(svg);
}

/**
 * SVG filter (as a data URI with #fragment) for use in backdrop-filter.
 * With chromaticAberration > 0, R/G/B are displaced at slightly different
 * scales and screen-blended back together.
 */
export function getDisplacementFilter({
  width,
  height,
  radius,
  depth,
  lens,
  strength,
  chromaticAberration,
}: FilterOptions) {
  const map = getDisplacementMap({ width, height, radius, depth, lens });

  const displace = (scale: number) =>
    `<feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="${scale}" xChannelSelector="R" yChannelSelector="G" />`;

  const body =
    chromaticAberration > 0
      ? `
      ${displace(strength + chromaticAberration * 2)}
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="displacedR" />
      ${displace(strength + chromaticAberration)}
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="displacedG" />
      ${displace(strength)}
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="displacedB" />
      <feBlend in="displacedR" in2="displacedG" mode="screen" />
      <feBlend in2="displacedB" mode="screen" />`
      : displace(strength);

  const svg = `<svg height="${height}" width="${width}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="displace" color-interpolation-filters="sRGB">
        <feImage x="0" y="0" height="${height}" width="${width}" href="${map}" result="displacementMap" />
        ${body}
      </filter>
    </defs>
  </svg>`;

  return toDataUri(svg) + "#displace";
}

/**
 * Only Chromium supports SVG filters inside backdrop-filter.
 * Every iOS browser (CriOS, EdgiOS, FxiOS) is WebKit underneath, so exclude them.
 */
export function supportsSvgBackdropFilter() {
  if (
    typeof window === "undefined" ||
    !CSS.supports("backdrop-filter", "blur(1px)")
  )
    return false;
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod|crios|fxios|edgios/.test(ua)) return false;
  return /chrome|chromium|edg\//.test(ua) && !/firefox/.test(ua);
}
