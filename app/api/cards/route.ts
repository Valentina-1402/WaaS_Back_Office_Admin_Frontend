import { NextRequest, NextResponse } from "next/server";

// Mock data for cards
const mockCardsData = [
  {
    id: "CUS723WAL64",
    organization: "Sterling Finfinance",
    noOfCards: "459",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "09 Nov. 2023 | 11:59am",
    status: "Active",
  },
  {
    id: "CUS723WAL64",
    organization: "Aku Microfinance",
    noOfCards: "459",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "09 Nov. 2023 | 11:59am",
    status: "Active",
  },
  {
    id: "CUS723WAL64",
    organization: "Piggy Vest",
    noOfCards: "459",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "09 Nov. 2023 | 11:59am",
    status: "Active",
  },
  {
    id: "CUS723WAL64",
    organization: "Carbon Finance",
    noOfCards: "0",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "N/A",
    status: "Pending",
  },
  {
    id: "CUS723WAL64",
    organization: "FairMoney",
    noOfCards: "0",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "N/A",
    status: "Sent",
  },
  {
    id: "CUS723WAL64",
    organization: "Kuda Bank",
    noOfCards: "0",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "N/A",
    status: "Sent",
  },
  {
    id: "CUS723WAL64",
    organization: "Branch International",
    noOfCards: "0",
    dateInvited: "09 Nov. 2023 | 11:59am",
    dateJoined: "N/A",
    status: "Expired",
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("Page") || "1");
    const pageSize = parseInt(searchParams.get("PageSize") || "10");
    const search = searchParams.get("Search") || "";
    const status = searchParams.get("status") || "";

    // Filter by status if provided
    let filteredData = mockCardsData;
    if (status && status !== "all") {
      filteredData = mockCardsData.filter(
        (card) => card.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Filter by search if provided
    if (search) {
      filteredData = filteredData.filter(
        (card) =>
          card.organization.toLowerCase().includes(search.toLowerCase()) ||
          card.id.toLowerCase().includes(search.toLowerCase())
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
      { success: false, error: "Failed to fetch cards" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
      success: true,
      message: "Card created successfully",
      data: {
        id: `CUS${Date.now()}`,
        ...body,
        dateCreated: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to create card" },
      { status: 500 }
    );
  }
}
