import { type ClassNameValue, extendTailwindMerge } from "tailwind-merge";

const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "label",
        "body",
        "button",
        "glyph-sm",
        "glyph",
        "item-sm",
        "title-sm",
        "display",
      ],
      spacing: [
        "gutter",
        "control",
        "side",
        "side-sm",
        "split-start",
        "split-end",
      ],
      container: ["page"],
      radius: ["bento", "card", "control"],
      shadow: ["bento"],
      blur: ["bento"],
    },
  },
});

export const cn = (...classes: ClassNameValue[]) => merge(classes);
