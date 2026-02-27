import { NextRequest, NextResponse } from "next/server";
import { statusOverrides } from "@/lib/transaction-store";

export async function PATCH(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const idNum = parseInt(id, 10);
  if (Number.isNaN(idNum)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  let body: { status?: string };
  try {
    body = await _request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const status = body.status;
  if (status !== "approved" && status !== "pending") {
    return NextResponse.json(
      { error: "Status must be approved or pending" },
      { status: 400 },
    );
  }

  statusOverrides.set(idNum, status);
  return NextResponse.json({ id: idNum, status });
}
