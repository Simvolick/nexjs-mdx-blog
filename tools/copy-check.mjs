#!/usr/bin/env node
/**
 * Reads the site's copy and marks lines that sound generated or like marketing filler.
 *
 *   pnpm check:copy                  every article and page
 *   pnpm check:copy path/to/file     one or more files
 *   pnpm check:copy --all            also print the notes that don't fail a file
 *
 * It can't tell who wrote something. A pass means no known tell was found, and a person still
 * has to read it aloud. Limits were set by comparing posts Klim wrote in 2020 to 2022 with
 * generated drafts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Any of these fails the file. */
const TELLS = [
  ["stock phrase", /\b(here[’']s the (thing|kicker|catch|truth)|the (truth|reality|bottom line) is|let[’']s (dive|dig|break it|unpack|explore)|at the end of the day|when it comes to|in today[’']s (world|landscape|market)|the good news\b|needless to say|it[’']s (worth noting|important to note)|that said,|in short,|simply put|think of it (as|like)|the result\?|the takeaway|key takeaway|long story short|in a nutshell|look no further|rest assured|whether you[’']re|more than just|not all .{3,30} are created equal)/gi],
  ["marketing word", /\b(unlock|elevate|leverag(e|es|ing)|seamless(ly)?|robust|delve|supercharge|skyrocket|game[- ]chang(er|ing)|cutting[- ]edge|tailored|bespoke solution|holistic|synerg(y|ies)|empower(s|ing)?|streamlin(e|ed|ing)|transformative|unleash|boost your|take your .{3,25} to the next level|results[- ]driven|data[- ]driven|world[- ]class|best[- ]in[- ]class|proven (system|framework|strateg)|actionable|crucial|pivotal|landscape|realm|testament|tapestry|navigat(e|ing) the)\b/gi],
  ["not X but Y", /\b(it|this|that|they|these|he|she)(?:[’']s| is| are| was| were)(?:n[’']t| not) (?:just |only |merely |simply |about )?[^.?!;:]{2,60}[.;,:–—] ?(?:it|they|this|that|he|she)(?:[’']s|[’']re| is| are| was)\b/gi],
  ["not X but Y", /\bnot (just|only|merely|simply)\b[^.?!]{2,70}\b(but|also)\b/gi],
  ["em dash", /—/g],
  ["question used as a drumroll", /(?:^|[.!?] )(?:The (?:result|problem|catch|fix|answer|lesson|solution)|Why|So what|The best part|Sound familiar|Guess what)\?\s+[A-Z]/g],
  ["tidy moral", /\b(is where the (magic|money|real)|speaks? for itself|makes? all the difference|is (only )?half the battle|worth its weight|pays? for itself|the rest (will )?follows?|tells? you everything|that[’']s the (point|difference|whole point|job|trick)|and that[’']s (it|okay|fine)|nothing more, nothing less)\b/gi],
  ["emoji", /\p{Extended_Pictographic}/gu],
];

/**
 * Rhythm and habits. Plain numbers are per 1,000 words; `share` marks a proportion.
 * Klim's 2020 to 2022 posts: variety 0.41 to 0.66, short endings 0.10 to 0.36, one-line
 * paragraphs 0.35 to 0.72, If/When openings 0.00 to 0.15, I'd/I would 0 to 3.6, bold labels
 * almost never. One-line paragraphs get a lower floor here, because these pages explain more
 * than his posts did. Copy that has been over-edited falls out of these ranges as surely as hype does.
 */
export const LIMITS = {
  variety: { min: 0.42, share: true, label: "variation in sentence length" },
  punch: { max: 0.36, share: true, label: "paragraphs that end on a line of six words or fewer" },
  single: { min: 0.15, share: true, label: "paragraphs of a single sentence" },
  tiny: { max: 0.1, share: true, label: "one-line paragraphs of six words or fewer, used as punchlines" },
  quiz: { max: 1.7, label: "questions followed by a clipped answer" },
  weekdays: { max: 1.9, label: "weekdays (a made-up detail such as “by Tuesday” is a common tell)" },
  conditional: { max: 0.12, share: true, label: "sentences that open with If or When" },
  would: { max: 4, label: "I’d / I would / I wouldn’t" },
  hedges: { max: 5, label: "probably, may, might, usually, tends to" },
  bold: { max: 6, label: "paragraphs or bullets that open with a bold label" },
  triads: { max: 7.5, label: "lists of three in one sentence (a, b and c)" },
  balanced: { max: 3, label: "short sentences split in two matching halves" },
};

const strip = (s) => s
  .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, " ").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();

/** Splits an MDX article into lines of prose, with their line numbers. */
export function proseOf(text) {
  const out = []; let skip = false, tag = false;
  text.replace(/^---[\s\S]*?\n---/, (m) => m.replace(/[^\n]/g, "")).split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (/^```/.test(line)) { skip = !skip; return; }
    if (/^<(Bars|Figure|BreakEven|blockquote|iframe)\b/.test(line)) tag = !/\/>\s*$|<\/(Figure|blockquote|iframe)>/.test(line);
    else if (tag) { if (/\/>\s*$|<\/(Figure|blockquote|iframe)>/.test(line)) tag = false; return; }
    if (skip || tag || !line || /^(<(Bars|Figure|BreakEven|iframe|blockquote|\/|KeyPoints|br)|\||!\[|import |export )/.test(line)) return;
    const kind = /^#/.test(line) ? "heading" : /^([-*]|\d+\.)\s/.test(line) ? "item" : "para";
    const body = strip(line.replace(/^(#+|[-*]|\d+\.|>+)\s*/, ""));
    if (body) out.push({ n: i + 1, kind, text: body, bold: /^([-*]\s|\d+\.\s)?\*\*[^*]+\*\*/.test(line) });
  });
  return out;
}

/** Pulls visible sentences out of a .tsx or .ts file. */
export function copyOf(text) {
  const out = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    if (/^\s*(import|credit:|\/\/|\*|\/\*)/.test(raw)) return; // credits name artworks
    for (const [, a, b] of raw.matchAll(/>([^<>{}]{12,})<|"([^"\\]{18,})"/g)) {
      const s = strip(a ?? b).replace(/&amp;/g, "&");
      if (/ .* /.test(s) && !/^[a-z-]+: |\bvar\(|100vw|=>|className/.test(s)) out.push({ n: i + 1, kind: "para", text: s, bold: false });
    }
  });
  return out;
}

const sentences = (s) => s.split(/(?<=[.!?][”"’)]?)\s+(?=[“"‘(]?[A-Z0-9£$])/).filter(Boolean);
const count = (s) => (s.match(/[\p{L}\p{N}’'%$£.,-]+/gu) ?? []).length;

export function measure(lines) {
  const paras = lines.filter((l) => l.kind === "para"), body = lines.filter((l) => l.kind !== "heading");
  const all = paras.flatMap((l) => sentences(l.text)), lengths = all.map(count);
  const words = body.reduce((n, l) => n + count(l.text), 0) || 1, per = (n) => (n / words) * 1000;
  const mean = lengths.reduce((a, b) => a + b, 0) / (lengths.length || 1);
  const long = paras.filter((l) => sentences(l.text).length > 1);
  const quiz = paras.reduce((n, l, i) => {
    const s = [...sentences(l.text), ...sentences(paras[i + 1]?.text ?? "").slice(0, 1)];
    return n + s.filter((x, j) => j < s.length - 1 && x.endsWith("?") && count(s[j + 1]) <= 7 && !s[j + 1].endsWith("?")).length;
  }, 0);
  const everything = body.map((l) => l.text).join("\n");
  return {
    words,
    triads: per((everything.match(/\b[\p{L}’'-]+(?: [\p{L}’'-]+){0,3}, [\p{L}’'-]+(?: [\p{L}’'-]+){0,3},? (?:and|or) [\p{L}’'-]+/gu) ?? []).length),
    balanced: per(all.filter((s) => count(s) <= 16 && /^([\p{L}’']+) .*(, (and|but) (the|your|it|they|you|a) |; )/iu.test(s)).length),
    punch: long.filter((l) => count(sentences(l.text).at(-1)) <= 6).length / (long.length || 1),
    conditional: all.filter((s) => /^(If|When)\b/.test(s)).length / (all.length || 1),
    would: per((everything.match(/\bI(?:[’']d| would| wouldn[’']t)\b/g) ?? []).length),
    bold: per(body.filter((l) => l.bold).length),
    tiny: paras.filter((l) => count(l.text) <= 6).length / (paras.length || 1),
    quiz: per(quiz),
    weekdays: per((everything.match(/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/g) ?? []).length),
    hedges: per((everything.match(/\b(probably|may|might|usually|perhaps|tends? to)\b/gi) ?? []).length),
    single: paras.filter((l) => sentences(l.text).length === 1).length / (paras.length || 1),
    variety: Math.sqrt(lengths.reduce((a, b) => a + (b - mean) ** 2, 0) / (lengths.length || 1)) / (mean || 1),
  };
}

export function check(file, text = fs.readFileSync(file, "utf8")) {
  const article = /\.mdx?$/.test(file), lines = article ? proseOf(text) : copyOf(text);
  const fails = [], notes = [];
  for (const l of lines) for (const [name, pattern] of TELLS)
    for (const hit of l.text.matchAll(pattern)) fails.push({ n: l.n, name, text: hit[0].trim() });
  // Three short sentences in a row read as a drum beat.
  for (const l of lines) {
    const s = sentences(l.text);
    for (let i = 0; i + 2 < s.length; i++)
      if (s.slice(i, i + 3).every((x) => count(x) <= 7)) { fails.push({ n: l.n, name: "three clipped sentences in a row", text: s.slice(i, i + 3).join(" ") }); break; }
  }
  const m = measure(lines);
  if (article && m.words > 250) for (const [key, limit] of Object.entries(LIMITS)) {
    const show = limit.share ? m[key].toFixed(2) : `${m[key].toFixed(1)} per 1,000 words`;
    if (limit.max !== undefined && m[key] > limit.max) fails.push({ n: 0, name: limit.label, text: `${show}, limit ${limit.max}` });
    if (limit.min !== undefined && m[key] < limit.min) fails.push({ n: 0, name: limit.label, text: `${show}, at least ${limit.min}` });
    notes.push(`${limit.label}: ${show}`);
  }
  return { file, lines, fails, notes, m };
}

/** Wording that turns up in several articles makes them look stamped from one template. */
export function repeats(results, size = 7) {
  const seen = new Map();
  for (const { file, lines } of results) for (const l of lines.filter((x) => x.kind !== "heading")) {
    const w = l.text.toLowerCase().replace(/[^\p{L}\p{N}’' $£%.]/gu, " ").split(/\s+/).filter(Boolean);
    for (let i = 0; i + size <= w.length; i++) {
      const key = w.slice(i, i + size).join(" "), at = seen.get(key) ?? new Map();
      if (!at.has(file)) at.set(file, l.n); seen.set(key, at);
    }
  }
  const out = []; let last = "";
  for (const [key, at] of seen) if (at.size > 1) {
    const where = [...at].map(([f, n]) => `${path.basename(f)}:${n}`).join(", ");
    if (where !== last) out.push({ key, where }); last = where;
  }
  return out;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(path.join(dir, d.name)) : path.join(dir, d.name));
export const siteFiles = () => walk(path.join(root, "src")).filter((f) => /\.(mdx|tsx?)$/.test(f) && !f.endsWith(".d.ts"));

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), all = args.includes("--all"), named = args.filter((a) => !a.startsWith("--"));
  const results = (named.length ? named : siteFiles()).map((f) => check(f));
  let bad = 0;
  for (const r of results) {
    if (!r.lines.length) continue;
    if (r.fails.length) bad++;
    if (r.fails.length || all || /\.mdx?$/.test(r.file)) console.log(`${r.fails.length ? "FIX " : "ok  "} ${path.relative(root, path.resolve(r.file))}`);
    for (const f of r.fails) console.log(`      ${f.n ? `line ${f.n}` : "overall"}  ${f.name}: ${f.text}`);
    if (all) for (const n of r.notes) console.log(`      ${n}`);
  }
  const same = repeats(results.filter((r) => /\.mdx?$/.test(r.file)));
  if (same.length) { bad++; console.log("FIX  wording shared between articles"); for (const s of same) console.log(`      “${s.key}…”  ${s.where}`); }
  console.log(bad ? `\n${bad} to fix.` : "\nNo known tells. Now read it aloud: this can't tell who wrote it.");
  process.exitCode = bad ? 1 : 0;
}
