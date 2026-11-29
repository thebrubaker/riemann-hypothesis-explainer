/** cn, the class-merge helper, with the named sizes in tailwind-merge's font-size group and the
 *  phone's press utilities and its arrive animation known, so a caller's classes merge with them. */
import type { CSSProperties } from "react";
import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

export type CSSVarStyle = CSSProperties & Record<`--${string}`, string | number>;

// A named size missing from this list is read as a colour, and merging it drops the
// colour beside it. Keep it in step with the --text-* keys in styles.css and tokens.css.
const twMerge = extendTailwindMerge<"press">({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "title", "body", "caption", "meta", "control", "stat", "display", "headline", "label", "prose",
            "phone-headline", "phone-stat", "phone-title", "phone-body", "phone-control", "phone-caption", "phone-meta", "phone-tab",
          ],
        },
      ],
      press: ["press", "press-row"],
      animate: [{ animate: ["arrive"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
