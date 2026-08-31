import type { ComponentType } from "react";
import { AndroidServerIllustration } from "./AndroidServerIllustration";
import { ReadlerIllustration } from "./ReadlerIllustration";
import { TusMcpIllustration } from "./TusMcpIllustration";
import type { IllustrationProps } from "./shared";

const illustrations: Record<string, ComponentType<IllustrationProps>> = {
  "/tus-mcp": TusMcpIllustration,
  "https://github.com/NullTrisp/readler": ReadlerIllustration,
};

export function ProjectIllustration({ href, className }: IllustrationProps & { href: string }) {
  const Illustration = illustrations[href] ?? AndroidServerIllustration;
  return <Illustration className={className} />;
}
