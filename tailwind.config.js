import { TailwindConfig } from "./config/theme";

export default {
  ...TailwindConfig,
  corePlugins: {
    preflight: process.env.TARO_ENV === "h5",
  },
};
