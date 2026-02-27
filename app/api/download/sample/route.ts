import { NextResponse } from "next/server";

export async function GET() {
  const content =
    "Sample document content.\n\nTransaction receipt placeholder.";
  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "application/msword",
      "Content-Disposition": 'attachment; filename="sample.doc"',
    },
  });
}
