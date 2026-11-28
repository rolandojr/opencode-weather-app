import { afterEach, describe, expect, test } from "bun:test";
import { printMenu } from "../../src/presentation/menu.ts";
import { mockConsoleLog, restoreAll } from "../helpers/mocks.ts";
import { BARCELONA, MADRID, makeSettings } from "../helpers/fixtures.ts";

afterEach(restoreAll);

describe("printMenu", () => {
  test("muestra el título y las 9 opciones numeradas", () => {
    const consoleMock = mockConsoleLog();
    printMenu([], makeSettings());
    const out = consoleMock.lines.join("\n");
    expect(out).toContain("WEATHER CLI");
    expect(out).toContain("Clima de ciudad default");
    expect(out).toContain("Listar ciudades guardadas");
    expect(out).toContain("Buscar y agregar ciudad");
    expect(out).toContain("Eliminar ciudad");
    expect(out).toContain("Establecer ciudad default");
    expect(out).toContain("Pronóstico 7 días");
    expect(out).toContain("9. Salir");
    for (let index = 1; index <= 9; index++) {
      expect(out).toContain(`${index}. `);
    }
  });

  test("muestra el número de ciudades guardadas", () => {
    const consoleMock = mockConsoleLog();
    printMenu([MADRID, BARCELONA], makeSettings());
    expect(consoleMock.lines.join("\n")).toContain("Clima de todas las ciudades (2)");
  });

  test("muestra la unidad actual en Ajustes", () => {
    const consoleMock = mockConsoleLog();
    printMenu([], makeSettings({ unit: "fahrenheit" }));
    expect(consoleMock.lines.join("\n")).toContain("Ajustes (°F)");
  });
});
