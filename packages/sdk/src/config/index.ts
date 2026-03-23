export type {
  MicrofrontendsConfig,
  ApplicationConfig,
  ResolvedApplication,
} from "./types.js";
export { getApplicationForPath, getApplicationByName } from "./resolve.js";
export { parseConfig } from "./load-config.js";
