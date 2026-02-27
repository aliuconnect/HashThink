import { NextResponse } from "next/server";
import receiverData from "@/data/receiver.json";

export async function GET() {
  return NextResponse.json(receiverData);
}
