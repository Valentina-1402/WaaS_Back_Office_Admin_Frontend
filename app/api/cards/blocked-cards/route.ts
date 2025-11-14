import { NextRequest, NextResponse } from "next/server";
import { mockBlockedCardsData } from "@/lib/mock-data/blocked-cards";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("Page") || "1");
    const pageSize = parseInt(searchParams.get("PageSize") || "10");
    const search = searchParams.get("Search") || "";
    const status = searchParams.get("status") || "";

    // Filter by status if provided
    let filteredData = mockBlockedCardsData;
    if (status && status !== "all") {
      filteredData = mockBlockedCardsData.filter(
        (card) => card.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Filter by search if provided
    if (search) {
      filteredData = filteredData.filter(
        (card) =>
          card.fullName.toLowerCase().includes(search.toLowerCase()) ||
          card.accountNumber.toLowerCase().includes(search.toLowerCase()) ||
          card.cardPAN.toLowerCase().includes(search.toLowerCase())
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
      { success: false, error: "Failed to fetch blocked cards" },
      { status: 500 }
    );
  }
}
