export interface Rota {
  pagina: string;
  id: string;
  consulta: URLSearchParams;
}

function decodificar(parte: string): string {
  try {
    return decodeURIComponent(parte);
  } catch {
    return "";
  }
}

export function lerRota(hash: string): Rota {
  const [caminho = "", consulta = ""] = hash.replace(/^#\/?/, "").split("?", 2);
  const [pagina = "", id = ""] = caminho.split("/").map(decodificar);
  return { pagina: pagina || "inicio", id, consulta: new URLSearchParams(consulta) };
}
