import { themeQuartz, iconSetMaterial } from "ag-grid-community";

export const clinicTheme = themeQuartz
  .withPart(iconSetMaterial)
  .withParams({
    accentColor: "#F0FDFA",
    backgroundColor: "#ffffff",
    browserColorScheme: "light",
    chromeBackgroundColor: { ref: "foregroundColor", mix: 0.07, onto: "backgroundColor" },
    fontFamily: { googleFont: "Roboto" },
    fontSize: 13,
    foregroundColor: "#111827",
    headerTextColor: "#ffffff",
    headerBackgroundColor: "#009689",
    headerFontFamily: { googleFont: "IBM Plex Sans" },
    headerFontSize: 13,
    headerFontWeight: 600,
    oddRowBackgroundColor: "#EFFAF2",
    rowHoverColor: "#d1fae5",
    selectedRowBackgroundColor: "#a7f3d0",
  });
