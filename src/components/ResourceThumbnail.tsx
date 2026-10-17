'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ResourceThumbnailProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

export default function ResourceThumbnail({ src, alt, sizes = '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc((100vw - 86px) / 2), (max-width: 1263px) calc((100vw - 108px) / 3), 386px', priority = false }: ResourceThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const supportedSource = /^(https?:\/\/|\/(?!\/)|blob:|data:image\/)/i.test(src);
  const source = !supportedSource || failedSrc === src ? '/placeholder.svg' : src;
  // Preserve support for uploaded previews, SVGs and existing HTTP image URLs.
  const unoptimized = /^(blob:|data:|http:)/i.test(source) || /\.svg(?:[?#]|$)/i.test(source);
  return <Image src={source} alt={alt} fill sizes={sizes} quality={75} priority={priority} unoptimized={unoptimized} onError={() => setFailedSrc(src)} className="resource-thumbnail" />;
}
