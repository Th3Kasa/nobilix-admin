import { NextResponse } from "next/server";

/**
 * TEMP DEBUG ROUTE — identifies which module causes the "Failed to load
 * external module" 500 on the login server action.
 * DELETE THIS FILE once the root cause is fixed.
 */
export const dynamic = "force-dynamic";

async function tryImport(name: string) {
  try {
    await import(/* webpackIgnore: true */ name);
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

export async function GET() {
  const results: Record<string, { ok: boolean; error?: string }> = {};

  results["firebase-admin/app"] = await tryImport("firebase-admin/app");
  results["firebase-admin/firestore"] = await tryImport(
    "firebase-admin/firestore",
  );
  results["firebase-admin/auth"] = await tryImport("firebase-admin/auth");
  results["firebase-admin/messaging"] = await tryImport(
    "firebase-admin/messaging",
  );
  results["bcryptjs"] = await tryImport("bcryptjs");
  results["otplib"] = await tryImport("otplib");
  results["qrcode"] = await tryImport("qrcode");

  const failed = Object.entries(results)
    .filter(([, v]) => !v.ok)
    .map(([k, v]) => ({ module: k, error: v.error }));

  return NextResponse.json({ failed, all: results });
}
