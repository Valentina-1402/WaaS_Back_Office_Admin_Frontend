// /app/api/kyc/route.ts

import { NextResponse } from "next/server";
import { mockKycData } from "@/lib/mock-data/kyc";

export async function GET() {
    return NextResponse.json({ data: mockKycData });
}
