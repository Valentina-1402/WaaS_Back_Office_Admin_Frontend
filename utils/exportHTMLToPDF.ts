import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

const exportHTMLToPDF = async (
  element: HTMLElement,
  filename: string = "export.pdf"
) => {
  const canvas = await html2canvas(element, {
    scale: 1.5,
    useCORS: true,
  });

  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  if (!canvasWidth || !canvasHeight) {
    throw new Error("Canvas width or height is invalid.");
  }

  // Optional: Draw watermark
  const ctx = canvas.getContext("2d");
  const logo = new Image();
  logo.crossOrigin = "anonymous";
  // logo.src = '/embedly.png';

  await new Promise((resolve) => {
    logo.onload = () => {
      const x = (canvasWidth - logo.width) / 2;
      const y = (canvasHeight - logo.height) / 2;
      if (ctx) {
        ctx.globalAlpha = 0.05;
        ctx.drawImage(logo, x, y, logo.width, logo.height);
        ctx.globalAlpha = 1;
      }
      resolve(true);
    };
  });

  const imgData = canvas.toDataURL("image/jpeg", 0.9);

  // PDF setup
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgProps = {
    width: canvas.width,
    height: canvas.height,
  };

  const ratio = pdfWidth / imgProps.width;
  const pageHeight = imgProps.height * ratio;
  let heightLeft = pageHeight;
  let position = 0;

  pdf.addImage(imgData, "JPEG", 0, position, pdfWidth, pageHeight);
  heightLeft -= pdfHeight;

  while (heightLeft > 0) {
    position -= pdfHeight;
    pdf.addPage();
    pdf.addImage(imgData, "JPEG", 0, position, pdfWidth, pageHeight);
    heightLeft -= pdfHeight;
  }

  pdf.save(filename);
};

export default exportHTMLToPDF;
