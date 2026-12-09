// Next's compiler replaces process.env.__NEXT_* at build time. In the
// design-system bundle there is no Next compiler, so give those reads an
// object to land on before any next/* module is evaluated.
const g = globalThis as unknown as { process?: { env: Record<string, unknown> } };
g.process ??= { env: {} };
g.process.env ??= {};
export {};
