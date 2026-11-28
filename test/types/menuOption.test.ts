import { describe, expect, test } from "bun:test";
import { EXIT_OPTION, MENU_OPTIONS, isMenuOption } from "../../src/types/MenuOption.ts";

describe("MENU_OPTIONS", () => {
  test("contiene las opciones 1 a 9", () => {
    expect([...MENU_OPTIONS]).toEqual(["1", "2", "3", "4", "5", "6", "7", "8", "9"]);
  });

  test("EXIT_OPTION es la opción 9", () => {
    expect(EXIT_OPTION).toBe("9");
  });
});

describe("isMenuOption", () => {
  test("acepta todas las opciones del menú", () => {
    for (const option of MENU_OPTIONS) {
      expect(isMenuOption(option)).toBe(true);
    }
  });

  test("rechaza valores fuera del menú", () => {
    for (const value of ["", "0", "10", "abc", "9 ", "-1"]) {
      expect(isMenuOption(value)).toBe(false);
    }
  });
});
