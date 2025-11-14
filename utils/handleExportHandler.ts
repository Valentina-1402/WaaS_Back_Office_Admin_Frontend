export async function handleFileExport(
  response: Response,
  exportName: string,
  fileType: string = "csv"
): Promise<void> {
  const contentDisposition = response.headers.get("content-disposition");
  const contentType = response.headers.get("content-type");

  const isFileResponse =
    contentDisposition?.includes("attachment") ||
    contentType?.includes("application/pdf") ||
    contentType?.includes("text/csv") ||
    contentType?.includes("excel") ||
    contentType?.includes("spreadsheet");

  if (isFileResponse) {
    const blob = await response.blob();

    // Extract filename if available
    let fileName = exportName;
    const filenameMatch = contentDisposition?.match(
      /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/
    );
    if (filenameMatch && filenameMatch[1]) {
      fileName = filenameMatch[1].replace(/['"]/g, "");
    } else {
      fileName = `${exportName}.${fileType}`;
    }

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);

    return;
  }

  // Fallback for CSV text responses without headers
  const text = await response.text();
  if (text.includes(",") && !text.trim().startsWith("{")) {
    const blob = new Blob([text], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${exportName}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    return;
  }

  throw new Error("Unsupported export format");
}
