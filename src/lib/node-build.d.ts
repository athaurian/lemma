// The build runs in Node, but the project keeps no @types/node. Declare only
// the pieces the payload cache uses.
declare module "node:crypto" {
  export function createHash(algorithm: string): {
    update(data: string): void;
    digest(encoding: "hex"): string;
  };
}

declare module "node:fs" {
  export function existsSync(path: string): boolean;
  export function mkdirSync(path: string, options: { recursive: boolean }): void;
  export function readFileSync(path: string, encoding: "utf8"): string;
  export function renameSync(from: string, to: string): void;
  export function writeFileSync(path: string, data: string): void;
}

declare module "node:path" {
  export function join(...parts: string[]): string;
}
