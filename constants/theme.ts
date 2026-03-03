/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

const palette = {
  light: {
    background: "#F5F6FA", // soft cool mist
    surface: "#FFFFFF", // cards
    primary: "#5B4BDB", // twilight indigo (magical, mature)
    heat: "#C65A2E", // ember warning
    border: "#E5E7EB", // light gray border
  },
  dark: {
    background: "#0E111A", // deep night
    surface: "#171B27", // raised dark card
    primary: "#8A7CFF", // luminous violet
    heat: "#FF8A5B", // warm alert ember
    border: "#2C2F3A", // dark gray border
  },
};

export const Colors = {
  light: {
    text: "#111827",
    background: palette.light.background,
    surface: palette.light.surface,
    primary: palette.light.primary,
    heat: palette.light.heat,
    border: palette.light.border,

    tint: tintColorLight,
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: palette.dark.background,
    surface: palette.dark.surface,
    primary: palette.dark.primary,
    heat: palette.dark.heat,
    border: palette.dark.border,

    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
