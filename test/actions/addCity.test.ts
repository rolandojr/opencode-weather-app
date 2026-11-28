import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { addCity } from "../../src/actions/addCity.ts";
import { loadCities } from "../../src/storage/citiesStorage.ts";
import { geocodingPayload, MADRID, makeSettings } from "../helpers/fixtures.ts";
import { cleanConfig, mockConsoleLog, mockFetch, mockPrompt, restoreAll, seedConfig } from "../helpers/mocks.ts";

beforeEach(async () => {
  await cleanConfig();
});
afterEach(restoreAll);

describe("addCity", () => {
  test("cancelar sin escribir nada no consulta la API ni guarda", async () => {
    const promptMock = mockPrompt([]);
    const consoleMock = mockConsoleLog();
    const fetchMock = mockFetch(() => geocodingPayload([MADRID]));
    await addCity();
    expect(fetchMock.calls).toEqual([]);
    expect(consoleMock.lines).toEqual([]);
    expect(await loadCities()).toEqual([]);
    expect(promptMock.prompts).toEqual(["  Nombre de la ciudad: "]);
  });

  test("avisa si la ciudad no se encuentra", async () => {
    mockPrompt(["Narnia"]);
    const consoleMock = mockConsoleLog();
    mockFetch(() => geocodingPayload(null));
    await addCity();
    expect(consoleMock.lines).toEqual(["  Ciudad no encontrada."]);
    expect(await loadCities()).toEqual([]);
  });

  test("rechaza una ciudad ya guardada", async () => {
    await seedConfig([MADRID], makeSettings());
    mockPrompt(["Madrid"]);
    const consoleMock = mockConsoleLog();
    mockFetch(() => geocodingPayload([MADRID]));
    await addCity();
    expect(consoleMock.lines).toEqual(["  Madrid, Comunidad de Madrid, España ya está guardada."]);
    expect(await loadCities()).toEqual([MADRID]);
  });

  test("guarda una ciudad nueva y la persiste", async () => {
    mockPrompt(["Madrid"]);
    const consoleMock = mockConsoleLog();
    const fetchMock = mockFetch(() => geocodingPayload([MADRID]));
    await addCity();
    expect(fetchMock.calls[0]).toContain("name=Madrid");
    expect(consoleMock.lines).toEqual(["  Guardada: Madrid, Comunidad de Madrid, España"]);
    expect(await loadCities()).toEqual([MADRID]);
  });
});
