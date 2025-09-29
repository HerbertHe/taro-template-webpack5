import { Config } from "tailwindcss";
import TailwindTheme from "tailwindcss/defaultTheme";

import { SpecificationColors, SpecificationSize } from "../specification";

/**
 * tailwind 配置
 */
export const TailwindConfig: Config = {
  content: ["./src/**/*.{ts,less,tsx}"],
  theme: {
    extend: {
      // 规范颜色
      colors: {
        ...TailwindTheme.colors,
        // 规范颜色
        ...SpecificationColors,
      },
      // 规范尺寸
      size: {
        ...SpecificationSize,
      },
    },
  },
  plugins: [],
};
