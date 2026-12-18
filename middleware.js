// Gélatine Rose — entrada/aceite no domínio do quiz -> VSL raiz
// Proteção geográfica anti-clonagem: FR, BE, CH, LU.
// Crawlers/revisores Meta e Google passam de qualquer país e veem o mesmo
// fluxo do usuário. Sem cookie de consentimento, sem cloaking.

export const config = {
  matcher: '/((?!api|_next|favicon.ico|favicon-32.png|apple-touch-icon.png|icon-192.png|fonts/).*)',
};

const ALLOWED_COUNTRIES = new Set(['FR', 'BE', 'CH', 'LU']);

const REVIEWER_UA = [
  'facebookexternalhit', 'facebot', 'meta-externalagent', 'meta-externalfetcher',
  'googlebot', 'adsbot-google', 'mediapartners-google', 'google-inspectiontool',
  'googleother', 'bingbot',
];

const BOT_UA = [
  'headless', 'puppeteer', 'playwright', 'selenium',
  'python-requests', 'python-urllib', 'curl', 'wget',
  'scrapy', 'httpclient', 'go-http-client', 'axios', 'node-fetch',
  'ahrefsbot', 'semrushbot', 'mj12bot', 'dotbot',
  'bytespider', 'petalbot', 'dataforseo', 'gptbot', 'claudebot',
];

function hasAny(ua, list) {
  const u = (ua || '').toLowerCase();
  return list.some((b) => u.indexOf(b) !== -1);
}

export default function middleware(request) {
  const ua = request.headers.get('user-agent') || '';
  const isReviewer = hasAny(ua, REVIEWER_UA);
  if (!isReviewer && (!ua || hasAny(ua, BOT_UA))) return new Response(null,{status:403});
  if (!isReviewer) {
    const country = request.headers.get('x-vercel-ip-country');
    if (!country || !ALLOWED_COUNTRIES.has(country)) return new Response(null,{status:404});
  }
}
