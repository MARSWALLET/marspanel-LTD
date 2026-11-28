import {
  Brain,
  Cloud,
  Code,
  HardDrives,
  Handshake,
  Megaphone,
  RocketLaunch,
} from "@phosphor-icons/react/dist/ssr";
import type { ServiceIconKey } from "./site-config";

export function ServiceIcon({
  iconKey,
  size = 22,
  className,
}: {
  iconKey: ServiceIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    size,
    weight: "bold" as const,
    className,
    "aria-hidden": true as const,
  };

  switch (iconKey) {
    case "code":
      return <Code {...props} />;
    case "cloud":
      return <Cloud {...props} />;
    case "rocket":
      return <RocketLaunch {...props} />;
    case "brain":
      return <Brain {...props} />;
    case "megaphone":
      return <Megaphone {...props} />;
    case "hardDrives":
      return <HardDrives {...props} />;
    case "handshake":
      return <Handshake {...props} />;
  }
}
