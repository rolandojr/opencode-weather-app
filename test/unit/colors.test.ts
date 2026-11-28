import { describe, expect, test } from "bun:test";
import { bold, cyan, dim, green, red, yellow } from "../../src/utils/colors.ts";
import { join } from "node:path";

describe("colores", () => {
  test("sin color: las funciones devuelven el texto sin cambios", () => {
    expect(process.env.NO_COLOR).toBe("1");
    expect(bold("x")).toBe("x");
    expect(dim("x")).toBe("x");
    expect(red("x")).toBe("x");
    expect(green("x")).toBe("x");
    expect(yellow("x")).toBe("x");
    expect(cyan("x")).toBe("x");
  });

  test("con FORCE_COLOR: las funciones envuelven el texto en códigos ANSI", async () => {
    const env = { ...process.env };
    delete env.NO_COLOR;
    env.FORCE_COLOR = "1";
    const proc = Bun.spawn({
      cmd: [process.execPath, join(import.meta.dir, "..", "helpers", "colorProbe.ts")],
      env,
      stdin: "ignore",
      stdout: "pipe",
      stderr: "pipe",
    });
    const code = await proc.exited;
    expect(code).toBe(0);
    const colors = JSON.parse(await new Response(proc.stdout).text()) as Record<string, string>;
    expect(colors.bold).toBe("\x1b[1mx\x1b[0m");
    expect(colors.dim).toBe("\x1b[2mx\x1b[0m");
    expect(colors.red).toBe("\x1b[31mx\x1b[0m");
    expect(colors.green).toBe("\x1b[32mx\x1b[0m");
    expect(colors.yellow).toBe("\x1b[33mx\x1b[0m");
    expect(colors.cyan).toBe("\x1b[36mx\x1b[0m");
  });
});
