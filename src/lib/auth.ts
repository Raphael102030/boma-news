/* eslint-disable @typescript-eslint/no-unused-vars */
import type { CategoryId } from "./constants";

export type ActionResult = { ok: true } | { ok: false; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Numéros RDC : +243 8x/9x xxx xxxx (ou 08x / 09x, ou sans indicatif)
const PHONE_RE = /^(\+243|243|0)?[89]\d{8}$/;

export function isValidIdentifier(value: string): boolean {
  const v = value.trim();
  if (EMAIL_RE.test(v)) return true;
  return PHONE_RE.test(v.replace(/[\s.-]/g, ""));
}

export const isValidEmail = (value: string) => EMAIL_RE.test(value.trim());
export const isValidPhone = (value: string) =>
  PHONE_RE.test(value.replace(/[\s.-]/g, ""));

/** Simule un appel réseau tant que l'API n'est pas branchée. */
const wait = (ms = 900) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* ------------------------------------------------------------------ */
/* À brancher sur l'API / la base de données (une fonction = un appel) */
/* ------------------------------------------------------------------ */

export async function loginHabitant(_p: {
  identifier: string;
  password: string;
}): Promise<ActionResult> {
  await wait();
  return { ok: true };
}

export async function requestLoginCode(_p: { identifier: string }): Promise<ActionResult> {
  await wait();
  return { ok: true };
}

export async function verifyLoginCode(_p: {
  identifier: string;
  code: string;
}): Promise<ActionResult> {
  await wait();
  return { ok: true };
}

export async function requestPasswordReset(_p: { identifier: string }): Promise<ActionResult> {
  await wait();
  return { ok: true };
}

export type RegisterPayload = {
  identifier: string;
  password: string;
  displayName: string;
  quartier: string;
  interests: CategoryId[];
  receiveNews: boolean;
  avatar: File | null;
  acceptedDocuments: { id: string; version: string }[];
};

export async function registerHabitant(_p: RegisterPayload): Promise<ActionResult> {
  await wait(1100);
  return { ok: true };
}
