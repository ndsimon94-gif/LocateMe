// Rewrites a `next export` folder so it works below any path: root-relative
// URLs in HTML become relative, each page records its root in
// window.__LORE_ROOT, and the runtime loads chunks from that root.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = process.argv[2];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(root);

const fileFor = (p) => {
  const cut = p.search(/[?#]/);
  const path = cut < 0 ? p : p.slice(0, cut);
  const rest = cut < 0 ? "" : p.slice(cut);
  const last = path.split("/").pop();
  const f = path.endsWith("/") ? `${path}index.html` : last.includes(".") ? path : `${path}/index.html`;
  return f.slice(1) + rest;
};

for (const f of files) {
  if (f.endsWith(".html")) {
    const depth = relative(root, f).split(sep).length - 1;
    const up = "../".repeat(depth) || "./";
    let s = readFileSync(f, "utf8");
    // asset paths everywhere, including inline scripts (the RSC payload names chunks to load)
    s = s.replace(/(?<![\w.\/])\/assets\/_next\//g, `${up}assets/_next/`);
    // other root-relative attributes
    s = s.replace(/\b(href|src|poster|action)="(\/(?!\/)[^"]*)"/g, (_, a, p) => `${a}="${up}${fileFor(p)}"`);
    s = s.replace(/\bsrcSet="([^"]*)"/g, (_, v) => `srcSet="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${up}`)}"`);
    const boot = `<script>window.__LORE_ROOT=new URL(${JSON.stringify(up)},location.href).href</script>`;
    s = s.replace(/<head>/, `<head>${boot}`);
    writeFileSync(f, s);
  } else if (f.endsWith(".css")) {
    // CSS lives in assets/_next/static/chunks/
    writeFileSync(f, readFileSync(f, "utf8").replace(/url\(\/assets\/_next\/static\//g, "url(../"));
  } else if (f.endsWith(".js")) {
    const s = readFileSync(f, "utf8");
    if (s.includes('"/assets/_next/"')) writeFileSync(f, s.replaceAll('"/assets/_next/"', '((window.__LORE_ROOT||"/")+"assets/_next/")'));
  }
}
