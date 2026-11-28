import { afterEach, describe, expect, test } from "bun:test";
import { fetchJson } from "../../src/api/client.ts";
import { mockFetch, restoreAll } from "../helpers/mocks.ts";

afterEach(restoreAll);

describe("fetchJson", () => {
  test("devuelve el JSON de la respuesta", async () => {
    mockFetch(() => ({ value: 42 }));
    expect(await fetchJson<{ value: number }>("https://example.com/api")).toEqual({ value: 42 });
  });

  test("lanza error en español si el HTTP responde con error", () => {
    mockFetch(() => new Response("boom", { status: 500 }));
    expect(fetchJson("https://example.com/api")).rejects.toThrow("la API respondió HTTP 500");
  });

  test("lanza error en español si la conexión falla", () => {
    mockFetch(() => {
      throw new Error("network down");
    });
    expect(fetchJson("https://example.com/api")).rejects.toThrow(
      "no se pudo conectar con la API de OpenMeteo",
    );
  });
});
