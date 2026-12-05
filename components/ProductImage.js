'use client';

import { useState } from 'react';
import Image from 'next/image';
import GemPlaceholder from './GemPlaceholder';

export default function ProductImage({ src, alt, accent }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <GemPlaceholder accent={accent} />;
  }

  return (
    <Image
      src={src}
      alt={alt || ''}
      fill
      sizes="(max-width: 768px) 50vw, 25vw"
      style={{ objectFit: 'cover' }}
      onError={() => setFailed(true)}
    />
  );
}
