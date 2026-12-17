"use client";

import type { CSSProperties } from "react";
import { RedEnding } from "./RedEnding";

type Props = {
  className?: string;
  style?: CSSProperties;
};

export function AboutMeTitle({ className, style }: Props) {
  return (
    <h2 className={className} style={style}>
      <RedEnding text="About ME." />
    </h2>
  );
}
