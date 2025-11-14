import { NextRequest, NextResponse } from "next/server";
import { mockCorporateCustomersAPI } from "@/lib/mock-data/corporate-customers";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const params = Object.fromEntries(searchParams.entries());

    const result = await mockCorporateCustomersAPI.getCorporateCustomers(
      params
    );

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch corporate customers" },
      { status: 500 }
    );
  }
}
