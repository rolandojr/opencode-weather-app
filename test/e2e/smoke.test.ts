import { readdir } from "node:fs/promises";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, test } from "bun:test";

const ROOT = join(import.meta.dir, "..", "..");

function withTimeout(promise: Promise<number>, ms: number, onTimeout: () => void): Promise<number> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      onTimeout();
      reject(new Error(`el CLI no terminó en ${ms} ms`));
    }, ms);
    promise.then(
      (code) => {
        clearTimeout(timer);
        resolve(code);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

async function runCli(input: string, configDir: string): Promise<{ code: number; stdout: string }> {
  const proc = Bun.spawn({
    cmd: [process.execPath, join(ROOT, "src", "index.ts")],
    cwd: ROOT,
    env: { ...process.env, WEATHER_CLI_CONFIG_DIR: configDir },
    stdin: "pipe",
    stdout: "pipe",
    stderr: "pipe",
  });
  await proc.stdin.write(input);
  await proc.stdin.end();
  const code = await withTimeout(proc.exited, 30_000, () => proc.kill());
  const stdout = await new Response(proc.stdout).text();
  return { code, stdout };
}

describe("CLI de humo (e2e)", () => {
  test("muestra el menú y sale con la opción 9", async () => {
    const configDir = mkdtempSync(join(tmpdir(), "weather-cli-e2e-"));
    const { code, stdout } = await runCli("9\n", configDir);
    expect(code).toBe(0);
    expect(stdout).toContain("WEATHER CLI");
    expect(stdout).toContain("1. Clima de ciudad default");
    expect(stdout).toContain("9. Salir");
    expect(stdout).toContain("¡Hasta luego!");
    expect(stdout).not.toContain("Opción no válida.");
    expect(await readdir(configDir)).toEqual([]);
  });

  test("una opción no válida avisa y luego se puede salir", async () => {
    const configDir = mkdtempSync(join(tmpdir(), "weather-cli-e2e-"));
    const { code, stdout } = await runCli("abc\n9\n", configDir);
    expect(code).toBe(0);
    expect(stdout).toContain("Opción no válida.");
    expect(stdout).toContain("¡Hasta luego!");
    expect(stdout.split("WEATHER CLI")).toHaveLength(3);
  });
});
