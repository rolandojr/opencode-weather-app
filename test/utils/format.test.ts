import { describe, expect, test } from "bun:test";
import { cityLabel, formatDayLabel, unitSymbol } from "../../src/utils/format.ts";
import { MADRID } from "../helpers/fixtures.ts";

describe("cityLabel", () => {
  test("combina nombre, admin1 y país", () => {
    expect(cityLabel(MADRID)).toBe("Madrid, Comunidad de Madrid, España");
  });

  test("omite admin1 ausente", () => {
    expect(cityLabel({ ...MADRID, admin1: undefined })).toBe("Madrid, España");
  });

  test("omite país vacío", () => {
    expect(cityLabel({ ...MADRID, country: "" })).toBe("Madrid, Comunidad de Madrid");
  });

  test("solo el nombre si todo lo demás falta", () => {
    expect(cityLabel({ ...MADRID, admin1: undefined, country: "" })).toBe("Madrid");
  });
});

describe("unitSymbol", () => {
  test("celsius → °C", () => {
    expect(unitSymbol("celsius")).toBe("°C");
  });

  test("fahrenheit → °F", () => {
    expect(unitSymbol("fahrenheit")).toBe("°F");
  });
});

describe("formatDayLabel", () => {
  test("devuelve la fecha original si es inválida", () => {
    expect(formatDayLabel("no-es-fecha")).toBe("no-es-fecha");
  });

  test("formatea una fecha válida en día y mes", () => {
    const label = formatDayLabel("2026-11-28");
    expect(label).toContain("28");
    expect(label).toContain("nov");
    expect(label).not.toBe("2026-11-28");
  });
});
