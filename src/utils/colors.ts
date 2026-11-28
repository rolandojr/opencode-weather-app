const noColor = process.env.NO_COLOR !== undefined && process.env.NO_COLOR !== "";
const forceColor = process.env.FORCE_COLOR !== undefined && process.env.FORCE_COLOR !== "";
const enabled = forceColor || (process.stdout.isTTY === true && !noColor);

function wrap(code: string): (text: string) => string {
  return (text: string): string => (enabled ? `\x1b[${code}m${text}\x1b[0m` : text);
}

export const bold = wrap("1");
export const dim = wrap("2");
export const red = wrap("31");
export const green = wrap("32");
export const yellow = wrap("33");
export const cyan = wrap("36");
