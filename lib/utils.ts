export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatInteger(value: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export function downloadCsvFile(filename: string, rows: Array<Record<string, string | number>>): void {
  if (rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const escapeCell = (val: string | number): string => {
    const str = String(val ?? "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = [
    headers.join(","),
    ...rows.map((row) => headers.map((h) => escapeCell(row[h])).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportSvgChartAsPng(container: HTMLElement | null, filename: string): boolean {
  if (!container) return false;
  const svg = container.querySelector("svg");
  if (!svg) return false;

  const serializer = new XMLSerializer();
  const rect = svg.getBoundingClientRect();
  const width = Math.max(600, Math.round(rect.width) * 2);
  const height = Math.max(360, Math.round(rect.height) * 2);

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));

  const svgData = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);

  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      const pngUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
  return true;
}

export async function copySvgChartAsPng(
  container: HTMLElement | null,
  fallbackFilename: string
): Promise<"copied" | "downloaded" | "failed"> {
  if (!container) return "failed";
  const svg = container.querySelector("svg");
  if (!svg) return "failed";

  const serializer = new XMLSerializer();
  const rect = svg.getBoundingClientRect();
  const width = Math.max(600, Math.round(rect.width) * 2);
  const height = Math.max(360, Math.round(rect.height) * 2);

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));

  const svgData = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        resolve("failed");
        return;
      }
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(async (blob) => {
        URL.revokeObjectURL(url);
        if (!blob) {
          resolve("failed");
          return;
        }
        try {
          if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
            await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
            resolve("copied");
            return;
          }
        } catch {
          // Fall back to file download when clipboard permission is denied
        }
        const dlUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = dlUrl;
        link.download = fallbackFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(dlUrl);
        resolve("downloaded");
      }, "image/png");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("failed");
    };
    img.src = url;
  });
}
