"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type ReactNode } from "react";

type ResilientImageProps = Omit<ImageProps, "onError"> & {
  fallback: ReactNode;
};

export default function ResilientImage({
  fallback,
  ...imageProps
}: ResilientImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) return <>{fallback}</>;

  return <Image {...imageProps} alt={imageProps.alt} onError={() => setErrored(true)} />;
}
