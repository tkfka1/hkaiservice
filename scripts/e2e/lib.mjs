// Shared e2e harness: one Chromium instance, a check() collector per suite, a summary.
/** @typedef {{ b: import("playwright").Browser, ok: (cond: unknown, msg: string) => void, BASE: string, SHOTS: string }} Suite */
export const BASE = process.env.BASE_URL || "http://localhost:4173";
export const SHOTS = process.env.SHOTS_DIR || "screenshots";
