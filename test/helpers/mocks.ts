import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { CONFIG_DIR } from "../../src/utils/constants.ts";
import { CITIES_PATH } from "../../src/storage/citiesStorage.ts";
import { SETTINGS_PATH } from "../../src/storage/settingsStorage.ts";
import type { City } from "../../src/types/City.ts";
import type { Settings } from "../../src/types/Settings.ts";

export const LEGACY_PATH = join(CONFIG_DIR, "config.json");

const restoreQueue: Array<() => void> = [];

export function restoreAll(): void {
  while (restoreQueue.length > 0) {
    restoreQueue.pop()?.();
  }
}

export interface ConsoleMock {
  lines: string[];
}

export function mockConsoleLog(): ConsoleMock {
  const lines: string[] = [];
  const original = console.log;
  console.log = (...args: unknown[]): void => {
    lines.push(args.join(" "));
  };
  restoreQueue.push(() => {
    console.log = original;
  });
  return { lines };
}

export interface PromptMock {
  prompts: string[];
}

export function mockPrompt(answers: ReadonlyArray<string | null>): PromptMock {
  const queue = [...answers];
  const prompts: string[] = [];
  const original = globalThis.prompt;
  globalThis.prompt = (message?: string): string | null => {
    prompts.push(message ?? "");
    const answer = queue.shift();
    return answer === undefined ? null : answer;
  };
  restoreQueue.push(() => {
    globalThis.prompt = original;
  });
  return { prompts };
}

export interface FetchMock {
  calls: string[];
}

export function mockFetch(handler: (url: string) => unknown): FetchMock {
  const calls: string[] = [];
  const original = globalThis.fetch;
  const fake = (input: string | URL | Request): Promise<Response> => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push(url);
    let body: unknown;
    try {
      body = handler(url);
    } catch (error) {
      return Promise.reject(error instanceof Error ? error : new Error("fetch mock error"));
    }
    const response =
      body instanceof Response
        ? body
        : new Response(JSON.stringify(body), { headers: { "content-type": "application/json" } });
    return Promise.resolve(response);
  };
  globalThis.fetch = fake as unknown as typeof fetch;
  restoreQueue.push(() => {
    globalThis.fetch = original;
  });
  return { calls };
}

export async function cleanConfig(): Promise<void> {
  await rm(CONFIG_DIR, { recursive: true, force: true });
  await mkdir(CONFIG_DIR, { recursive: true });
}

export async function seedCities(cities: City[]): Promise<void> {
  await Bun.write(CITIES_PATH, JSON.stringify(cities, null, 2));
}

export async function seedSettings(settings: Settings): Promise<void> {
  await Bun.write(SETTINGS_PATH, JSON.stringify(settings, null, 2));
}

export async function seedConfig(cities: City[], settings: Settings): Promise<void> {
  await cleanConfig();
  await seedCities(cities);
  await seedSettings(settings);
}

export async function readJson(path: string): Promise<unknown> {
  return JSON.parse(await Bun.file(path).text());
}
