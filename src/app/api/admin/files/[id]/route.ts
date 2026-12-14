import { NextResponse } from "next/server";
import { logAudit, requireAdminApi } from "@/lib/auth";
import { readStoredFile } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Serves a stored file (candidate resume) to signed-in staff only.
 * Files live outside the public folder, so this route is the only way to
 * retrieve them and every download is written to the audit log.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await requireAdminApi();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const found = await readStoredFile(id);

  if (!found) {
    return new NextResponse("File not found", { status: 404 });
  }

  await logAudit(user.id, "FILE_DOWNLOAD", "StoredFile", found.record.id, {
    originalName: found.record.originalName,
    kind: found.record.kind,
  });

  const safeName = found.record.originalName.replace(/[^\w.\- ]/g, "_");

  return new NextResponse(new Uint8Array(found.buffer), {
    headers: {
      "Content-Type": found.record.mimeType,
      "Content-Length": String(found.buffer.length),
      "Content-Disposition": `attachment; filename="${safeName}"; filename*=UTF-8''${encodeURIComponent(
        found.record.originalName,
      )}`,
      "Cache-Control": "private, no-store, max-age=0",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
