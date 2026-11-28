import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.WEATHER_CLI_CONFIG_DIR = mkdtempSync(join(tmpdir(), "weather-cli-test-"));
process.env.NO_COLOR = "1";
delete process.env.FORCE_COLOR;
