import { DateFormatterOptions, useDateFormatter } from "react-aria";

export const useDateformat = (options?: DateFormatterOptions) =>
  useDateFormatter({
    ...options,
    timeZone: TIME_ZONE,
  });

export const TIME_ZONE = "Asia/Manila";
