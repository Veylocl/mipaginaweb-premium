import { readFileSync, writeFileSync, existsSync, unlinkSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const blogDir = join(root, 'blog');
const draftsDir = join(blogDir, 'drafts');
const manifestFile = join(blogDir, 'manifest.json');
const templateFile = join(blogDir, 'index.template.html');
const indexFile = join(blogDir, 'index.html');
const siteUrl = 'https://mipaginaweb-premium.vercel.app';

// Ensure drafts dir exists
mkdirSync(draftsDir, { recursive: true });

// Read manifest
const manifest = JSON.parse(readFileSync(manifestFile, 'utf-8'));

// Find unpublished drafts that have files
const drafts = manifest.filter(p =>
  !p.published && p.file && existsSync(join(draftsDir, p.file))
);

// Sort by creation order (oldest first)
drafts.sort((a, b) => {
  const aTime = a.createdAt ? new Date(a.createdAt) : new Date(0);
  const bTime = b.createdAt ? new Date(b.createdAt) : new Date(0);
  return aTime - bTime;
});

// Take up to 3
const toPublish = drafts.slice(0, 3);
const today = new Date();
const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const dateDisplay = `${months[today.getMonth()]} ${today.getFullYear()}`;
const isoDate = today.toISOString().split('T')[0];

// Publish each draft
for (const post of toPublish) {
  const draftPath = join(draftsDir, post.file);
  let html = readFileSync(draftPath, 'utf-8');

  // Update article:published_time
  html = html.replace(
    /<meta property="article:published_time" content="[^"]*"/,
    `<meta property="article:published_time" content="${isoDate}T12:00:00-04:00"`
  );

  // Update datePublished in JSON-LD
  html = html.replace(
    /"datePublished":\s*"[^"]*"/,
    `"datePublished": "${isoDate}"`
  );

  // Update modified_time too
  html = html.replace(
    /<meta property="article:modified_time" content="[^"]*"/,
    `<meta property="article:modified_time" content="${isoDate}T12:00:00-04:00"`
  );

  // Write to blog/
  writeFileSync(join(blogDir, post.file), html);

  // Remove draft
  unlinkSync(draftPath);

  // Update manifest
  post.published = true;
  post.date = dateDisplay;
  post.publishedAt = isoDate;

  console.log(`[OK] Published: ${post.title}`);
}

if (toPublish.length === 0) {
  console.log('No drafts to publish');
}

// Save updated manifest
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');

// Generate blog index
const template = readFileSync(templateFile, 'utf-8');
const published = manifest.filter(p => p.published);

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Generate blog cards HTML
const cards = published.map((post, i) =>
  `    <article class="blog-card" data-reveal data-tilt style="--i:${i}">
      <div class="blog-card-image">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
      </div>
      <div class="blog-card-body">
        <span class="blog-card-category">${esc(post.category)}</span>
        <h2><a href="/blog/${post.slug}">${esc(post.title)}</a></h2>
        <p>${esc(post.excerpt)}</p>
        <a href="/blog/${post.slug}" class="blog-card-read">
          Leer m\u00e1s <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
        <div class="blog-card-meta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          ${esc(post.date)}
        </div>
      </div>
    </article>`
).join('\n');

// Generate JSON-LD schema entries
const schemaPosts = published.map(post =>
  `    {
      "@type": "BlogPosting",
      "headline": ${JSON.stringify(post.title)},
      "url": "${siteUrl}/blog/${post.slug}"
    }`
).join(',\n');

// Replace placeholders
let result = template
  .replace('<!--BLOG_GRID-->', cards)
  .replace('<!--BLOG_SCHEMA_POSTS-->', schemaPosts);

writeFileSync(indexFile, result);

console.log(`[OK] Blog index updated with ${published.length} posts`);
