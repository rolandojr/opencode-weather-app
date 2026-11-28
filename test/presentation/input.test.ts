import { afterEach, describe, expect, test } from "bun:test";
import { askCity, askMenuOption, askText } from "../../src/presentation/input.ts";
import { mockPrompt, restoreAll } from "../helpers/mocks.ts";
import { BARCELONA, MADRID } from "../helpers/fixtures.ts";

const CITIES = [MADRID, BARCELONA];

afterEach(restoreAll);

describe("askText", () => {
  test("recorta espacios alrededor del texto", () => {
    mockPrompt(["  Madrid  "]);
    expect(askText("Nombre: ")).toBe("Madrid");
  });

  test("devuelve null con texto vacío", () => {
    mockPrompt(["   "]);
    expect(askText("Nombre: ")).toBeNull();
  });

  test("devuelve null en EOF", () => {
    mockPrompt([]);
    expect(askText("Nombre: ")).toBeNull();
  });

  test("muestra el mensaje al usuario", () => {
    const promptMock = mockPrompt(["Madrid"]);
    askText("Nombre: ");
    expect(promptMock.prompts).toEqual(["Nombre: "]);
  });
});

describe("askCity", () => {
  test("devuelve la ciudad según su número (1-based)", () => {
    mockPrompt(["2"]);
    expect(askCity("Número: ", CITIES)).toBe(BARCELONA);
  });

  test("devuelve null si el número está fuera de rango", () => {
    mockPrompt(["0", "3", "-1"]);
    expect(askCity("Número: ", CITIES)).toBeNull();
    expect(askCity("Número: ", CITIES)).toBeNull();
    expect(askCity("Número: ", CITIES)).toBeNull();
  });

  test("devuelve null si no es un entero válido", () => {
    mockPrompt(["abc", "1.5", ""]);
    expect(askCity("Número: ", CITIES)).toBeNull();
    expect(askCity("Número: ", CITIES)).toBeNull();
    expect(askCity("Número: ", CITIES)).toBeNull();
  });

  test("devuelve null en EOF", () => {
    mockPrompt([]);
    expect(askCity("Número: ", CITIES)).toBeNull();
  });
});

describe("askMenuOption", () => {
  test("devuelve la opción elegida", () => {
    mockPrompt(["4"]);
    expect(askMenuOption("Opción: ")).toBe("4");
  });

  test("recorta espacios alrededor de la opción", () => {
    mockPrompt([" 7 "]);
    expect(askMenuOption("Opción: ")).toBe("7");
  });

  test("devuelve null con una opción no válida", () => {
    mockPrompt(["abc"]);
    expect(askMenuOption("Opción: ")).toBeNull();
  });

  test("devuelve EXIT_OPTION en EOF", () => {
    mockPrompt([]);
    expect(askMenuOption("Opción: ")).toBe("9");
  });
});
