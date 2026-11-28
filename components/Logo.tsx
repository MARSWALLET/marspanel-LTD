import type { ComponentProps } from "react";
import { MarspanelMark } from "@/components/MarspanelMark";
import { logoDimensions } from "@/lib/site-config";

type LogoProps = {
  alt?: string;
  /** Height in CSS pixels; width follows logo aspect ratio */
  size?: number;
  priority?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof MarspanelMark>, "title" | "alt" | "width" | "height">;

export function Logo({
  className = "",
  alt = "Marspanel logo",
  size = 36,
  priority,
  ...props
}: LogoProps) {
  const aspect = logoDimensions.width / logoDimensions.height;
  const height = size;
  const width = Math.round(size * aspect);

  return (
    <MarspanelMark
      title={alt}
      width={width}
      height={height}
      priority={priority}
      className={`shrink-0 ${className}`.trim()}
      style={{ width, height }}
      {...props}
    />
  );
}