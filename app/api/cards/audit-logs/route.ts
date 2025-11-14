import { NextRequest, NextResponse } from "next/server";
import { mockAuditLogsData } from "@/lib/mock-data/audit-logs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("Page") || "1");
    const pageSize = parseInt(searchParams.get("PageSize") || "10");
    const search = searchParams.get("Search") || "";
    const action = searchParams.get("action") || "";

    // Filter by action if provided
    let filteredData = mockAuditLogsData;
    if (action && action !== "all") {
      filteredData = mockAuditLogsData.filter((log) =>
        log.action.toLowerCase().includes(action.toLowerCase())
      );
    }

    // Filter by search if provided
    if (search) {
      filteredData = filteredData.filter(
        (log) =>
          log.name.toLowerCase().includes(search.toLowerCase()) ||
          log.userId.toLowerCase().includes(search.toLowerCase()) ||
          log.action.toLowerCase().includes(search.toLowerCase()) ||
          log.affectedUser.toLowerCase().includes(search.toLowerCase()) ||
          log.details.toLowerCase().includes(search.toLowerCase())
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
      { success: false, error: "Failed to fetch audit logs" },
      { status: 500 }
    );
  }
}
