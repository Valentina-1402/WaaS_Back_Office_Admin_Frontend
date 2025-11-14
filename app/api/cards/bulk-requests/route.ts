import { NextRequest, NextResponse } from "next/server";
import { mockBulkRequestsData } from "@/lib/mock-data/bulk-requests";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("Page") || "1");
    const pageSize = parseInt(searchParams.get("PageSize") || "10");
    const search = searchParams.get("Search") || "";
    const status = searchParams.get("status") || "";

    // Filter by status if provided
    let filteredData = mockBulkRequestsData;
    if (status && status !== "all") {
      filteredData = mockBulkRequestsData.filter(
        (request) => request.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Filter by search if provided
    if (search) {
      filteredData = filteredData.filter(
        (request) =>
          request.organization.toLowerCase().includes(search.toLowerCase()) ||
          request.organizationId.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Pagination
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
      success: true,
      data: {
        data: paginatedData,
        totalPages: Math.ceil(filteredData.length / pageSize),
        totalCount: filteredData.length,
        page: page,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch bulk requests" },
      { status: 500 }
    );
  }
}
