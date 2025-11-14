import html2canvas from "html2canvas-pro";

const exportHTMLToPNG = async (
  element: HTMLElement,
  filename: string = "export.png"
) => {
  const canvas = await html2canvas(element, {
    scale: 2, // Higher scale for better quality
    useCORS: true,
  });

  const ctx = canvas.getContext("2d");
  const logo = new Image();
  logo.crossOrigin = "anonymous";
  // logo.src = '/embedly.png';

  await new Promise((resolve) => {
    logo.onload = () => {
      const x = (canvas.width - logo.width) / 2;
      const y = (canvas.height - logo.height) / 2;
      if (ctx) {
        ctx.globalAlpha = 0.05;
        ctx.drawImage(logo, x, y, logo.width, logo.height);
        ctx.globalAlpha = 1;
      }
      resolve(true);
    };
  });

  const image = canvas.toDataURL("image/png");

  const link = document.createElement("a");
  link.href = image;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default exportHTMLToPNG;
