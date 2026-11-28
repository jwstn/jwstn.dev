import type { Img } from "vite-imagetools";

interface RemoteImage {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
}

type ResponsiveImageSource = Img | RemoteImage;

interface ResponsiveImageProps {
  image: ResponsiveImageSource | undefined;
  alt: string;
  sizes?: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function ResponsiveImage({ image, alt, sizes, className, loading = "lazy" }: ResponsiveImageProps) {
  if (!image || typeof image !== "object" || !image.src) {
    throw new Error(`Missing image source for "${alt}"`);
  }

  const srcSet = "w" in image ? image.srcset : image.srcSet;
  const width = "w" in image ? image.w : image.width;
  const height = "w" in image ? image.h : image.height;

  return (
    <img
      src={image.src}
      srcSet={srcSet}
      width={width}
      height={height}
      sizes={sizes}
      loading={loading}
      decoding="async"
      alt={alt}
      className={className}
    />
  );
}
