export async function fetchJson<T>(url: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new Error("no se pudo conectar con la API de OpenMeteo");
  }
  if (!res.ok) {
    throw new Error(`la API respondió HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}
