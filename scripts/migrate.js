// Converts the legacy Bootstrap service pages into Tailwind-classed HTML fragments
// usage: node migrate.js <legacySiteDir> <nextProjectDir>
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const [SRC, DEST] = process.argv.slice(2);

// legacy file -> new route slug
const PAGES = {
  'Application.html': 'application-design',
  'BULKSMS.html': 'bulk-sms',
  'CRMDevelopment.html': 'crm-design',
  'Content-Writing.html': 'content-writing',
  'DyanamicWebDesign.html': 'dynamic-web-design',
  'Ecommerce.html': 'ecommerce-portal',
  'Email.html': 'email-marketing',
  'GoogleAds.html': 'google-ads',
  'GraphicDesign.html': 'graphic-design',
  'IVR.html': 'ivr-services',
  'MobileApplication.html': 'mobile-application',
  'OffPage.html': 'off-page-optimization',
  'OnPage.html': 'on-page-optimization',
  'PromotionSms.html': 'promotional-sms',
  'SEO.html': 'seo',
  'SocialMediaAds.html': 'social-media-ads',
  'SoftwareDevelopment.html': 'software-design',
  'VedioEdition.html': 'video-editing',
  'Website-Designing.html': 'website-designing',
  'Website-development.html': 'website-development',
  'blog.html': 'blog',
  'content-pageOptimization.html': 'content-optimization',
  'customize.html': 'customised-portal',
  'privacy-policy.html': 'certificates',
  'socialmediamaeketing.html': 'social-media-marketing',
  'transtion.html': 'transactional-sms',
  'whatsapp.html': 'whatsapp-marketing',
};

// any legacy link -> new route
const LINKS = {
  ...Object.fromEntries(Object.entries(PAGES).map(([f, s]) => [f.toLowerCase(), '/' + s])),
  'index.html': '/',
  'contactus.html': '/contact',
  'aboutus.html': '/about',
  'staticwebdesign .html': '/website-designing',
  'staticwebdesign.html': '/website-designing',
  'socialmediamaeketng.html': '/social-media-marketing',
  'ivr-services.html': '/ivr-services',
};

const COL_W = { 1: '1/12', 2: '2/12', 3: '3/12', 4: '4/12', 5: '5/12', 6: '6/12', 7: '7/12', 8: '8/12', 9: '9/12', 10: '10/12', 11: '11/12', 12: 'full' };
const BP = { sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' };
const SPACE = (n) => ({ 0: '0', 1: '1', 2: '2', 3: '4', 4: '6', 5: '12' }[n] ?? '4');

function mapClasses(cls, tag) {
  const out = new Set();
  let hasCol = false;
  for (const c of (cls || '').split(/\s+/).filter(Boolean)) {
    let m;
    if (c === 'container' || c === 'container-fluid' || c === 'contain') out.add('mx-auto w-full max-w-6xl');
    else if (c === 'row') { out.add('flex flex-wrap -mx-3'); }
    else if (c === 'col') { out.add('flex-1 min-w-0 px-3'); hasCol = true; }
    else if ((m = c.match(/^col-(\d+)$/))) { out.add(`w-${COL_W[m[1]]} px-3`); hasCol = true; }
    else if ((m = c.match(/^col-(sm|md|lg|xl)-(\d+)$/))) { out.add(`${BP[m[1]]}:w-${COL_W[m[2]]}`); hasCol = true; }
    else if (c === 'img-fluid' || c === 'img-responsive') out.add('max-w-full h-auto');
    else if (c === 'text-center') out.add('text-center');
    else if (c === 'text-start' || c === 'text-left') out.add('text-left');
    else if ((m = c.match(/^(m|p)([tbxy]?)-(\d)$/))) out.add(`${m[1]}${m[2]}-${SPACE(+m[3])}`);
    else if (c === 'd-flex') out.add('flex');
    else if (c === 'justify-content-center') out.add('justify-center');
    else if (c === 'align-items-center') out.add('items-center');
    else if (c === 'w-100') out.add('w-full');
    else if (c === 'table') out.add('w-full');
  }
  if (hasCol && ![...out].some((x) => /^w-/.test(x))) out.add('w-full');
  if (hasCol) out.add('px-3');
  return [...out].join(' ');
}

function fixUrl(u, kind) {
  if (!u) return u;
  u = u.trim();
  if (/^(https?:|mailto:|tel:|#|data:)/i.test(u)) return u;
  if (kind === 'img') {
    const clean = u.replace(/^\.?\//, '');
    return '/' + clean.split('/').map(encodeURIComponent).join('/');
  }
  const key = decodeURIComponent(u.replace(/^\.?\//, '')).toLowerCase();
  return LINKS[key] || (key.endsWith('.html') ? '/' : u);
}

const report = [];
const manifest = [];
fs.mkdirSync(path.join(DEST, 'content', 'pages'), { recursive: true });

for (const [file, slug] of Object.entries(PAGES)) {
  const html = fs.readFileSync(path.join(SRC, file), 'utf8');
  const $ = cheerio.load(html, { decodeEntities: false });
  const title = $('head title').first().text().trim();
  const description = $('meta[name="description"]').attr('content') || '';

  const body = $('body');
  // drop chrome: header, footer section, scripts
  body.find('script, style, link, noscript').remove();
  body.find('header').remove();
  body.find('.footer2').closest('section').remove();
  body.find('.footer2').remove();
  // drop the legacy "request a quote" block; the template renders its own
  let hadQuote = false;
  body.find('.StaticWebDesign1').each((_, el) => { hadQuote = true; $(el).closest('section').remove(); });
  body.find('form').each((_, el) => { hadQuote = true; $(el).remove(); });
  body.find('.first-nav, nav, .whataap').remove();
  // remove comments
  body.find('*').contents().filter((_, n) => n.type === 'comment').remove();
  // drop media hotlinked from other companies' sites, and third-party embedded forms
  body.find('img').each((_, el) => { const s = ($(el).attr('src') || '').trim(); if (!s || /^https?:/i.test(s)) return $(el).remove();
    // drop images that were already broken on the old site (file missing)
    let local; try { local = decodeURIComponent(s.replace(/^\.?\//, '')); } catch { local = s; }
    if (!fs.existsSync(path.join(SRC, local))) $(el).remove(); });
  body.find('video, iframe, source').each((_, el) => { const s = $(el).attr('src') || $(el).find('source').attr('src') || ''; if (!/youtube\.com|youtu\.be/.test(s)) $(el).remove(); });
  // SEO page text was copied from another agency; use this company's name instead
  body.find('*').contents().filter((_, n) => n.type === 'text').each((_, n) => { n.data = n.data.replace(/Techmagnate|Vispan Solutions|Vispan/g, 'The Brands Door'); });

  // rewrite attributes
  body.find('*').each((_, el) => {
    const $el = $(el);
    const tag = el.tagName;
    const mapped = mapClasses($el.attr('class'), tag);
    if (mapped) $el.attr('class', mapped); else $el.removeAttr('class');
    const style = $el.attr('style');
    if (style) {
      const keep = style.split(';').map((s) => s.trim()).filter((s) => /^color\s*:/i.test(s) || /^font-weight\s*:/i.test(s));
      if (keep.length) $el.attr('style', keep.join(';')); else $el.removeAttr('style');
    }
    for (const a of Object.keys(el.attribs || {})) {
      if (/^(data-|aria-|id$|role$|onclick|onload|height$|type$)/.test(a)) $el.removeAttr(a);
    }
    if (tag === 'img') {
      $el.attr('src', fixUrl($el.attr('src'), 'img'));
      $el.attr('loading', 'lazy');
      if (!$el.attr('alt')) $el.attr('alt', '');
      $el.removeAttr('width');
    }
    if (tag === 'a') {
      const href = fixUrl($el.attr('href'), 'link');
      $el.attr('href', href || '#');
      if (/^https?:/i.test(href || '')) { $el.attr('target', '_blank'); $el.attr('rel', 'noopener noreferrer'); }
      if ((!$el.text().trim() && !$el.find('img').length)) $el.remove();
    }
    if (tag === 'center') el.tagName = 'div';
  });

  // collapse runs of <br>
  let out = body.html() || '';
  out = out.replace(/(\s*<br\s*\/?>\s*){3,}/gi, '<br><br>').replace(/\n\s*\n+/g, '\n').trim();

  // first heading becomes the page title
  const $c = cheerio.load(out, { decodeEntities: false }, false);
  const firstH = $c('h1, h2, h3').first();
  let heading = firstH.text().replace(/\s+/g, ' ').replace(/[-–:\s]+$/, '').trim();
  if (firstH.length && firstH.is('h1')) firstH.remove();
  // drop wrappers left empty after removals
  for (let i = 0; i < 4; i++) $c('div, section, p, span').each((_, el) => { const e = $c(el); if (!e.text().trim() && !e.find('img, iframe, video').length) e.remove(); });
  out = $c.html().trim();

  fs.writeFileSync(path.join(DEST, 'content', 'pages', slug + '.html'), out);
  manifest.push({ slug, legacy: file, title, description, heading, quote: hadQuote });
  report.push(`${slug.padEnd(24)} ${String(out.length).padStart(7)}B  quote:${hadQuote}  h:"${heading.slice(0, 50)}"`);
}

fs.writeFileSync(path.join(DEST, 'content', 'pages.json'), JSON.stringify(manifest, null, 2));
console.log(report.join('\n'));
