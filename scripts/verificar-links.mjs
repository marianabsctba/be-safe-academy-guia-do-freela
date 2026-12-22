/**
 * Confere os endereços do catálogo com uma requisição por link, sem baixar conteúdo além do necessário.
 * Não tenta contornar bloqueio: 401, 403 e 429 são informados como "bloqueado" para conferência humana.
 * Uso: npm run links
 */
import { readFile } from "node:fs/promises";
import { BUSCAS_PRONTAS, PLATAFORMAS } from "../src/dados/plataformas.ts";

const oportunidades = JSON.parse(await readFile(new URL("../src/dados/oportunidades.json", import.meta.url), "utf8"));
const fontes = PLATAFORMAS.flatMap((p) => Object.values(p).flatMap((c) => c?.fonte ?? []));
const urls = [...new Set([...PLATAFORMAS, ...BUSCAS_PRONTAS, ...oportunidades].map((i) => i.url).concat(fontes))];

async function conferir(url, tentativa = 1) {
  try {
    const r = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15_000), headers: { "user-agent": "Mozilla/5.0 (verificador de links)" } });
    await r.body?.cancel();
    const estado = r.ok ? "ok" : [401, 403, 429].includes(r.status) ? "bloqueado" : "quebrado";
    return { url, estado, detalhe: String(r.status) };
  } catch (e) {
    // Falha de conexão pode ser passageira; recusa do site (403, 429) nunca é repetida.
    if (tentativa === 1) return conferir(url, 2);
    return { url, estado: "sem resposta", detalhe: e.cause?.code ?? e.name };
  }
}

// Até 8 sites ao mesmo tempo; dentro do mesmo site, um endereço por vez.
const filas = [...Map.groupBy(urls, (u) => new URL(u).host).values()];
const resultados = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let fila = filas.shift(); fila; fila = filas.shift())
    for (const url of fila) resultados.push(await conferir(url));
}));

for (const estado of ["ok", "bloqueado", "sem resposta", "quebrado"]) {
  const grupo = resultados.filter((r) => r.estado === estado);
  console.log(`\n${estado}: ${grupo.length}`);
  if (estado !== "ok") for (const r of grupo) console.log(`  ${r.detalhe}  ${r.url}`);
}
process.exitCode = resultados.some((r) => r.estado === "quebrado") ? 1 : 0;
