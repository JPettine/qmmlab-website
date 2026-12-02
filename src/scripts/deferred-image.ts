export function loadDeferredImage(image: HTMLImageElement) {
  const { src, srcset } = image.dataset;
  if (!src) return;

  if (srcset) image.srcset = srcset;
  image.src = src;
  delete image.dataset.srcset;
  delete image.dataset.src;
}
