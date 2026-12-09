import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { REGIONS } from "@/config/regions";
import { PASSES } from "@/config/scrape.config";
import { mergeCsvs } from "@/lib/clean";
import { outputDir } from "@/lib/paths";

export const dynamic = "force-dynamic";

/** One CSV for the whole state and pass, named after the state. */
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const pass = Number(params.get("pass"));
  const region = REGIONS.find((r) => r.slug === (params.get("state") ?? "new-york"));
  if (!PASSES[pass] || !region) return new NextResponse("Not found", { status: 404 });

  const dir = outputDir(region.slug, pass);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".csv")).sort() : [];
  if (files.length === 0) return new NextResponse("No CSV files yet", { status: 404 });

  const { csv, rows, duplicates } = mergeCsvs(files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")));
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${region.slug}.csv"`,
      "X-Rows": String(rows),
      "X-Duplicates-Removed": String(duplicates),
    },
  });
}
