// What Cloudflare runs: the relay's one door, and nothing else.
//
// The relay itself is worker.js. Cloudflare takes every name a worker's main
// file exports for a door of its own, and won't start one that exports plain
// values too (its limits, which the tests read): "Incorrect type for map
// entry 'LABEL'". So the main file is this one.
export { default } from "./worker.js";
