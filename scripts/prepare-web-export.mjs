#!/usr/bin/env node
/**
 * Ajusta o HTML exportado pelo Expo para o navegador.
 *
 * Por que: o `expo export --platform web` do SDK 54 escreve as tags de
 * script como *classic scripts* (`<script src="..." defer>`), mas o bundle do
 * Metro para web é ESM — ele preserva `import.meta` (o Metro não tem
 * transform para isso). Como dependências como o `zustand/middleware`
 * (devtools) usam `import.meta.env?.MODE`, o navegador estoura
 *
 *     Uncaught SyntaxError: Cannot use 'import.meta' outside a module
 *
 * e a página fica em branco — sem nenhum erro visível na tela.
 *
 * A correção é mínima: marcar os scripts do bundle como `type="module"`.
 * Um módulo não precisa ter `import`/`export` para ser módulo, então o
 * bundle continua válido e o `import.meta` passa a ser legal.
 *
 * (O dev server do Metro já serve o bundle como módulo; só o export static
 * precisa do ajuste.)
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "dist");

async function collectHtml(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtml(full)));
    } else if (extname(entry.name) === ".html") {
      files.push(full);
    }
  }

  return files;
}

/** Marca `<script src=...>` sem `type` como `type="module"`. */
function patch(html) {
  return html.replace(
    /<script(?![^>]*\btype=)([^>]*\bsrc=[^>]*)>/g,
    '<script type="module"$1>'
  );
}

const files = await collectHtml(root);
let patched = 0;

for (const file of files) {
  const original = await readFile(file, "utf8");
  const next = patch(original);
  if (next !== original) {
    await writeFile(file, next, "utf8");
    patched += 1;
    console.log(`[prepare-web-export] ${file}: scripts marcados como module`);
  }
}

console.log(
  `[prepare-web-export] ${files.length} arquivo(s) HTML verificado(s), ${patched} ajustado(s)`
);
