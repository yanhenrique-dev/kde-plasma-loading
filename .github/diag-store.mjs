// Diagnóstico temporário: mostra apenas a ESTRUTURA da página de edição da KDE Store
// (nomes de campos, atributos data-*, variáveis e endpoints), sem cookies/senhas/tokens.
import { OpenDesktop } from "/tmp/op/src/opendesktop.js";
import { Session } from "/tmp/op/src/session.js";

const base = "https://www.opendesktop.org";
const productId = "2385083";
const session = new Session({
  userAgent: "opendesktop-publish-action/1 (+https://github.com/LabyStudio/opendesktop-publish)",
});
session.jar.set(new URL(base).hostname, "verified", "1");

const od = new OpenDesktop({ session, baseUrl: base, productId });
await od.login(process.env.OD_USER, process.env.OD_PASS);
const res = await session.request({ url: `${base}/p/${productId}/edit` });
const html = res.text;
console.log("DIAG status", res.status, "finalPath", new URL(res.url).pathname, "len", html.length);
console.log("DIAG title", (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim());

let ctx;
try {
  ctx = await od.openProduct();
  const safeCtx = {};
  for (const [k, v] of Object.entries(ctx)) {
    if (k === "formEntries") safeCtx.formEntries = v.map((e) => `${e.name}:${e.type ?? ""}`).slice(0, 150);
    else if (k === "editUrl" || k === "formAction") safeCtx[k] = v ? new URL(v).pathname : v;
    else safeCtx[k] = typeof v === "string" && v.length > 300 ? v.slice(0, 300) + "…" : v;
  }
  console.log("DIAG ctx", JSON.stringify(safeCtx));
} catch (e) {
  console.log("DIAG openProduct error", e.message);
}

for (const m of html.matchAll(/<form\b[^>]*>/gi)) {
  console.log("DIAG FORM", m[0].replace(/\s+/g, " ").slice(0, 260));
}
const fields = new Set();
for (const m of html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
  const attrs = m[2];
  const name = (attrs.match(/\bname\s*=\s*["']([^"']+)["']/i) || [])[1];
  const type = (attrs.match(/\btype\s*=\s*["']([^"']+)["']/i) || [])[1];
  if (name) fields.add(`${m[1].toLowerCase()}:${name}${type ? ":" + type : ""}`);
}
console.log("DIAG FIELDS", [...fields].slice(0, 160).join(", "));

const dataAttrs = {};
for (const m of html.matchAll(/\b(data-[a-z0-9_-]+)\s*=\s*["']([^"']*)["']/gi)) {
  const k = m[1].toLowerCase();
  const v = m[2];
  if (/ppload|file|upload|collection|uri|ajax|project|product|edit/.test(k)) {
    dataAttrs[k] = v.length > 200 ? v.slice(0, 200) + "…" : v;
  }
}
console.log("DIAG DATA", JSON.stringify(dataAttrs));

const varNames = new Set();
for (const m of html.matchAll(/\b(?:var|let|const)\s+([A-Za-z_$][\w$]*)\s*=/g)) varNames.add(m[1]);
for (const m of html.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=/g)) varNames.add("window." + m[1]);
console.log("DIAG VARS", [...varNames].filter((n) => /file|upload|client|owner|ppload|collection|api|uri|url/i.test(n)).join(", "));

for (const name of ["fileUri", "client_id", "owner_id", "file_uri", "uploadUri", "upload_uri"]) {
  const re = new RegExp(`\\b(?:var|let|const)\\s+${name}\\s*=\\s*["']([^"']*)["']`);
  const mm = html.match(re);
  if (mm) console.log("DIAG VAR", name, "=>", mm[1].slice(0, 120));
}
for (const m of html.matchAll(/\.append\(\s*["']([^"']+)["']\s*,\s*["']([^"']*)["']\s*\)/g)) {
  console.log("DIAG APPEND", m[1], "=>", m[2].slice(0, 80));
}

const srcs = [...html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1]);
console.log("DIAG SCRIPTS", srcs.map((s) => { try { return new URL(s, res.url).pathname; } catch { return s; } }).join(", "));

const hints = new Set();
for (const m of html.matchAll(/["']([^"']*(?:ppload|file\/?server|upload|addppload|updateppload|deleteppload|fileUri|client_id|owner_id)[^"']*)["']/gi)) {
  const s = m[1];
  if (s.length < 180 && !/token|csrf|secret|password/i.test(s)) hints.add(s);
}
console.log("DIAG HINTS\n" + [...hints].slice(0, 60).join("\n"));

// --- diagnóstico 2: valores de variáveis e trechos de scripts inline ligados ao upload ---
const safeValue = (s) => String(s).replace(/[A-Za-z0-9+/_=-]{32,}/g, "<REDACTED>").replace(/\?[^"'\s<>]+/g, "?<query>").slice(0, 300);
for (const name of ["pploadApiUri", "ticketUrl", "collectionId", "maxFiles", "cntFiles", "uploadFile", "url", "fileId", "uploadId", "fileVersion"]) {
  const re = new RegExp(`\\b(?:var|let|const)\\s+${name}\\s*=\\s*([^;\\n]+)`);
  const mm = html.match(re);
  if (mm) console.log("DIAG2 VAR", name, "=>", safeValue(mm[1].trim()));
}
const inlineScripts = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
const keywords = ["uploadticket", "pploadApiUri", "ticketUrl", "ppload-api-uri", "uploadticket-uri", "addpploadfile", "client_id", "owner_id", "collection_id"];
inlineScripts.forEach((s, idx) => {
  const hits = keywords.filter((k) => s.includes(k));
  if (!hits.length) return;
  console.log(`DIAG2 SCRIPT#${idx} len=${s.length} hits=${hits.join(",")}`);
  for (const k of hits.slice(0, 3)) {
    const pos = s.indexOf(k);
    const chunk = s.slice(Math.max(0, pos - 600), Math.min(s.length, pos + 900));
    console.log(`DIAG2 CHUNK[${k}]`, safeValue(chunk).replace(/\s+/g, " "));
  }
});

// --- diagnóstico 3: contexto maior ao redor do fluxo de uploadticket ---
const clean = (s) => String(s).replace(/[A-Za-z0-9+/_=-]{40,}/g, "<REDACTED>").replace(/\?[^"'\s<>]+/g, "?<query>").replace(/\s+/g, " ");
const s5 = inlineScripts[5] ?? "";
for (const k of ["ticketUrl", "pploadApiUri", "client_id", "owner_id", "addpploadfile", "uploadticket", "createUpload", "api/"]) {
  let from = 0;
  let count = 0;
  while (count < 4) {
    const pos = s5.indexOf(k, from);
    if (pos < 0) break;
    count++;
    from = pos + k.length;
    console.log(`DIAG3 [${k}#${count}@${pos}]`, clean(s5.slice(Math.max(0, pos - 500), pos + 1100)).slice(0, 1700));
  }
}

// --- diagnóstico 4: trecho do fluxo de ticket/upload/registro ---
for (const k of ["pploadApiUri +", "ticket.", "upload_url", "form.append('file'", "addpploadfile", "updatepploadfile"]) {
  let from = 0, count = 0;
  while (count < 6) {
    const pos = s5.indexOf(k, from);
    if (pos < 0) break;
    count++; from = pos + k.length;
    console.log(`DIAG4 [${k}#${count}@${pos}]`, clean(s5.slice(Math.max(0, pos - 250), pos + 750)).slice(0, 1100));
  }
}
for (let start = 41400; start < 47200; start += 2100) {
  console.log(`DIAG4 SLICE ${start}`, clean(s5.slice(start, start + 2100)));
}

// --- diagnóstico 5: endpoints de metadata/tags/changelog no HTML novo ---
for (const k of ["updatepploadfile", "ocs_compatible", "updatefiletag", "saveupdateajax", "deletepploadfile", "file_version", "file_description", "tag_id", "getupdatesajax", "uploadticket"]) {
  let from = 0, count = 0;
  const seen = new Set();
  while (count < 5) {
    const pos = s5.indexOf(k, from);
    if (pos < 0) break;
    count++; from = pos + k.length;
    const snippet = clean(s5.slice(Math.max(0, pos - 220), pos + 620)).slice(0, 860);
    if (seen.has(snippet)) continue;
    seen.add(snippet);
    console.log(`DIAG5 [${k}#${count}@${pos}]`, snippet);
  }
}
// outros scripts inline (não o #5) que mencionem updatepploadfile/ocs_compatible/saveupdateajax
inlineScripts.forEach((s, idx) => {
  if (idx === 5) return;
  for (const k of ["updatepploadfile", "ocs_compatible", "saveupdateajax", "update-text", "file_description"]) {
    const pos = s.indexOf(k);
    if (pos >= 0) console.log(`DIAG5 SCRIPT#${idx} [${k}@${pos}]`, clean(s.slice(Math.max(0, pos - 250), pos + 650)).slice(0, 900));
  }
});
// procurar também em todos os scripts da página (não só inline) via bundles referenciados
const bundleUrls = srcs.map((s) => { try { return new URL(s, res.url).toString(); } catch { return null; } }).filter(Boolean).filter((u) => /bundle|script2|\.js/.test(u));
for (const bu of bundleUrls) {
  try {
    const r = await session.request({ url: bu });
    if (r.status !== 200) continue;
    const t = r.text;
    for (const k of ["updatepploadfile", "ocs_compatible", "uploadticket", "saveupdateajax"]) {
      const pos = t.indexOf(k);
      if (pos >= 0) console.log(`DIAG5 BUNDLE ${new URL(bu).pathname} [${k}@${pos}]`, clean(t.slice(Math.max(0, pos - 220), pos + 520)).slice(0, 760));
    }
  } catch {}
}

// --- diagnóstico 6: OCS compatible e estrutura de getfilesajax/uploadticket ---
for (const re of [/ocs[_ -]?compat/gi]) {
  let m, c = 0;
  while ((m = re.exec(html)) && c < 8) {
    c++;
    const pos = m.index;
    console.log(`DIAG6 HTML[${m[0]}@${pos}]`, clean(html.slice(Math.max(0, pos - 220), pos + 420)).slice(0, 660));
  }
}
for (const bu of bundleUrls) {
  try {
    const r = await session.request({ url: bu });
    if (r.status !== 200) continue;
    const t = r.text;
    const re = /ocs[_ -]?compat/gi;
    let m, c = 0;
    while ((m = re.exec(t)) && c < 4) {
      c++;
      const pos = m.index;
      console.log(`DIAG6 BUNDLE ${new URL(bu).pathname}[${m[0]}@${pos}]`, clean(t.slice(Math.max(0, pos - 220), pos + 420)).slice(0, 660));
    }
  } catch {}
}
// keys of data attributes / inputs mentioning ocs
for (const m of html.matchAll(/(?:name|id|data-[a-z0-9_-]+)\s*=\s*["'][^"']*ocs[^"']*["']/gi)) console.log("DIAG6 ATTR", m[0].slice(0, 160));

// --- diagnóstico 7: tag groups, getfilesajax e formato do uploadticket ---
const AJ = { "X-Requested-With": "XMLHttpRequest", Accept: "application/json, text/javascript, */*; q=0.01", Referer: `${base}/p/${productId}/edit` };
try {
  const tg = await session.request({ url: `${base}/p/${productId}/gettaggroupsforcatajax?project_cat_id=716`, headers: AJ });
  console.log("DIAG7 TAGGROUPS status", tg.status, "len", tg.text.length, "head", clean(tg.text).slice(0, 500));
} catch (e) { console.log("DIAG7 TAGGROUPS err", e.message); }
for (const qs of ["format=json&perpage=1000&status=active&ignore_status_code=0", "format=json&perpage=1000&status=all&ignore_status_code=1"]) {
  try {
    const gf = await session.request({ url: `${base}/p/${productId}/getfilesajax?${qs}`, headers: AJ });
    console.log(`DIAG7 FILES[${qs.slice(0,40)}] status`, gf.status, "body", clean(gf.text).slice(0, 700));
  } catch (e) { console.log("DIAG7 FILES err", e.message); }
}
try {
  const tk = await session.request({ method: "POST", url: `${base}/p/${productId}/uploadticket/`, headers: { ...AJ, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" }, body: { type: "form", fields: [["file_id", ""]] } });
  let j; try { j = JSON.parse(tk.text); } catch {}
  console.log("DIAG7 TICKET status", tk.status, "json?", !!j, "keys", j ? Object.keys(j).join(",") : clean(tk.text).slice(0, 300));
  if (j) {
    const info = {};
    for (const k of Object.keys(j)) {
      const v = j[k];
      if (["url"].includes(k)) info[k] = typeof v === "string" ? `string(host=${(() => { try { return new URL(v).host; } catch { return "?"; } })()})` : typeof v;
      else if (["method", "file_id", "collection_id", "status"].includes(k)) info[k] = v;
      else info[k] = typeof v + (typeof v === "string" ? `(len=${v.length})` : "");
    }
    console.log("DIAG7 TICKET info", JSON.stringify(info));
  }
} catch (e) { console.log("DIAG7 TICKET err", e.message); }
