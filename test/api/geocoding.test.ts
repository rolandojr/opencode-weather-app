import { afterEach, describe, expect, test } from "bun:test";
import { geocode } from "../../src/api/geocoding.ts";
import { GEOCODING_API_URL } from "../../src/utils/constants.ts";
import { geocodingPayload, MADRID } from "../helpers/fixtures.ts";
import { mockFetch, restoreAll } from "../helpers/mocks.ts";

afterEach(restoreAll);

describe("geocode", () => {
  test("mapea el primer resultado a City", async () => {
    const fetchMock = mockFetch(() => geocodingPayload([MADRID]));
    expect(await geocode("Madrid")).toEqual(MADRID);
    expect(fetchMock.calls[0]).toBe(
      `${GEOCODING_API_URL}?name=Madrid&count=1&language=es&format=json`,
    );
  });

  test("codifica el nombre en la URL", async () => {
    const fetchMock = mockFetch(() => geocodingPayload(null));
    await geocode("Buenos Aires");
    expect(fetchMock.calls[0]).toContain("name=Buenos%20Aires");
  });

  test("devuelve null cuando no hay resultados", async () => {
    mockFetch(() => geocodingPayload(null));
    expect(await geocode("Narnia")).toBeNull();
    mockFetch(() => geocodingPayload([]));
    expect(await geocode("Narnia")).toBeNull();
  });

  test("usa cadena vacía si falta el país y omite admin1 ausente", async () => {
    mockFetch(() => ({
      results: [{ id: 1, name: "X", latitude: 1.5, longitude: -2.5 }],
    }));
    const city = await geocode("X");
    expect(city).toEqual({
      id: 1,
      name: "X",
      country: "",
      admin1: undefined,
      latitude: 1.5,
      longitude: -2.5,
    });
  });
});
