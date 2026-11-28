import Image, { type ImageProps } from "next/image";

/** Renders the official `public/logo.svg` (from project root asset). */
export function MarspanelMark({
  title,
  className,
  width,
  height,
  style,
  ...props
}: Omit<ImageProps, "src" | "alt"> & { title?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt={title ?? "Marspanel logo"}
      width={typeof width === "number" ? width : 661}
      height={typeof height === "number" ? height : 502}
      className={className}
      style={style}
      unoptimized
      {...props}
    />
  );
}