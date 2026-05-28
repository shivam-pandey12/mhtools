export const MAX_IMAGE_FILE_SIZE = 8 * 1024 * 1024;

export const SUPPORTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export type LoadedImageFile = {
  file: File;
  dataUrl: string;
  width: number;
  height: number;
  type: string;
  size: number;
};

export function copyText(value: string) {
  return navigator.clipboard.writeText(value);
}

export function safeFileName(value: string, fallback = "mh-tools-file") {
  const clean = value
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return clean || fallback;
}

export function formatFileSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 600);
}

export function downloadTextFile(filename: string, content: string, mimeType = "text/plain;charset=utf-8") {
  downloadBlob(new Blob([content], { type: mimeType }), filename);
}

export function downloadJsonFile(filename: string, value: unknown) {
  downloadTextFile(filename, JSON.stringify(value, null, 2), "application/json;charset=utf-8");
}

export function canvasToBlob(canvas: HTMLCanvasElement, mimeType = "image/png", quality = 0.9) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Canvas export failed. Try a smaller image or a different format."));
      },
      mimeType,
      quality
    );
  });
}

export async function downloadImageFromCanvas(
  canvas: HTMLCanvasElement,
  filename: string,
  mimeType = "image/png",
  quality = 0.9
) {
  const blob = await canvasToBlob(canvas, mimeType, quality);
  downloadBlob(blob, filename);
}

export function readFileAsDataURL(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Could not read this file."));
    reader.readAsDataURL(file);
  });
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load this image."));
    image.src = src;
  });
}

export function validateFileSize(file: File, maxBytes = MAX_IMAGE_FILE_SIZE) {
  if (file.size > maxBytes) {
    return `This file is ${formatFileSize(file.size)}. Please use an image under ${formatFileSize(maxBytes)}.`;
  }
  return "";
}

export function validateImageType(file: File, allowedTypes = SUPPORTED_IMAGE_TYPES) {
  if (!allowedTypes.includes(file.type)) {
    return "Unsupported image type. Please use JPG, PNG, or WebP if your browser supports it.";
  }
  return "";
}

export async function readImageFile(file: File, maxBytes = MAX_IMAGE_FILE_SIZE): Promise<LoadedImageFile> {
  const sizeError = validateFileSize(file, maxBytes);
  if (sizeError) throw new Error(sizeError);
  const typeError = validateImageType(file);
  if (typeError) throw new Error(typeError);
  const dataUrl = await readFileAsDataURL(file);
  const image = await loadImage(dataUrl);
  return {
    file,
    dataUrl,
    width: image.naturalWidth || image.width,
    height: image.naturalHeight || image.height,
    type: file.type,
    size: file.size
  };
}

export function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  return canvas;
}

export function drawImageToCanvas(image: HTMLImageElement, width: number, height: number) {
  const canvas = createCanvas(width, height);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not supported in this browser.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export function canExportImageType(mimeType: string) {
  if (mimeType === "image/png") return true;
  const canvas = createCanvas(1, 1);
  return canvas.toDataURL(mimeType).startsWith(`data:${mimeType}`);
}
