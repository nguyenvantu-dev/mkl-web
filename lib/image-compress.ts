/**
 * Image compression utility for article editor
 * Compresses images to target size (default 250kb)
 */

interface CompressOptions {
  maxSizeKB?: number; // Target max size in KB (default: 250)
  maxWidth?: number; // Max width in pixels (default: 1200)
  quality?: number; // Initial quality 0-1 (default: 0.8)
}

/**
 * Compress an image file to a target size
 * Returns a base64 data URL
 */
export async function compressImage(
  file: File,
  options: CompressOptions = {},
): Promise<string> {
  const {
    maxSizeKB = 250,
    maxWidth = 1200,
    quality: initialQuality = 0.8,
  } = options;
  const maxSizeBytes = maxSizeKB * 1024;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = (e) => {
      img.src = e.target?.result as string;
    };

    reader.onerror = reject;

    img.onload = () => {
      // Calculate new dimensions
      let { width, height } = img;
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      // Create canvas
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }

      // Draw image
      ctx.drawImage(img, 0, 0, width, height);

      // Compress with decreasing quality until target size
      let quality = initialQuality;
      let result = canvas.toDataURL("image/jpeg", quality);

      // Iteratively reduce quality if still too large
      while (result.length > maxSizeBytes && quality > 0.1) {
        quality -= 0.1;
        result = canvas.toDataURL("image/jpeg", quality);
      }

      // If still too large, reduce dimensions
      if (result.length > maxSizeBytes) {
        const scale = Math.sqrt(maxSizeBytes / result.length);
        canvas.width = width * scale;
        canvas.height = height * scale;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        result = canvas.toDataURL("image/jpeg", 0.7);
      }

      console.log(
        `Image compressed: ${(file.size / 1024).toFixed(1)}KB -> ${(result.length / 1024).toFixed(1)}KB`,
      );
      resolve(result);
    };

    img.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Check if file needs compression (larger than threshold)
 */
export function needsCompression(file: File, thresholdKB = 300): boolean {
  return file.size > thresholdKB * 1024;
}

/**
 * Compress image if needed, otherwise return original as base64
 */
export async function compressImageIfNeeded(
  file: File,
  options: CompressOptions = {},
): Promise<string> {
  if (needsCompression(file, options.maxSizeKB || 250)) {
    return compressImage(file, options);
  }

  // Return original as base64
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
