const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

const gammaEncode = (value: number): number => (
  value <= 0.0031308 ? 12.92 * value : 1.055 * Math.pow(value, 1 / 2.4) - 0.055
);

interface Oklch {
  l: number;
  c: number;
  h: number;
}

const parseOklch = (raw: string): Oklch | null => {
  const parts = raw.trim().split(/\s+/).map((part) => Number.parseFloat(part));
  if (parts.length < 3 || parts.some((part) => Number.isNaN(part))) return null;
  return { l: parts[0], c: parts[1], h: parts[2] };
};

const readToken = (name: string, fallback: Oklch): Oklch => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name);
  return parseOklch(raw) ?? fallback;
};

const toHex = ({ l, c, h }: Oklch): string => {
  const hueRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hueRad);
  const b = c * Math.sin(hueRad);

  const lPrime = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mPrime = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const sPrime = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;

  const channels = [
    4.0767416621 * lPrime - 3.3077115913 * mPrime + 0.2309699292 * sPrime,
    -1.2684380046 * lPrime + 2.6097574011 * mPrime - 0.3413193965 * sPrime,
    -0.0041960863 * lPrime - 0.7034186147 * mPrime + 1.707614701 * sPrime,
  ];

  return `#${channels
    .map((channel) => {
      const encoded = Math.round(clamp01(gammaEncode(clamp01(channel))) * 255);
      return encoded.toString(16).padStart(2, '0');
    })
    .join('')}`;
};

const upsertIconLink = (): HTMLLinkElement => {
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  return link;
};

const drawFavicon = (): string => {
  const size = 180;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const fill = toHex(readToken('--primary-500', { l: 0.55, c: 0.095, h: 8 }));
  const letter = toHex(readToken('--background-50', { l: 0.93, c: 0.02, h: 85 }));

  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = letter;
  ctx.font = '600 104px "Cormorant Infant", "Cormorant Garamond", Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('C', size / 2, size / 2 + 4);

  return canvas.toDataURL('image/png');
};

const applyFavicon = (): void => {
  const dataUrl = drawFavicon();
  if (!dataUrl) return;

  const link = upsertIconLink();
  link.type = 'image/png';
  link.href = dataUrl;

  const appleLink = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
  if (appleLink) appleLink.href = dataUrl;
};

const initFavicon = (): void => {
  applyFavicon();

  if (typeof document.fonts?.ready?.then === 'function') {
    document.fonts.ready.then(() => applyFavicon()).catch(() => undefined);
  }
};

export default initFavicon;