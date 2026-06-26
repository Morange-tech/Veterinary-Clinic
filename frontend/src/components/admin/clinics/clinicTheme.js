import { themeQuartz, iconSetMaterial, AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";

ModuleRegistry.registerModules([AllCommunityModule]);

export const clinicTheme = themeQuartz
  .withPart(iconSetMaterial)
  .withParams({
    accentColor: "#17AE86",
    advancedFilterBuilderButtonBarBorder: true,
    backgroundColor: "#FFFFFF",
    browserColorScheme: "light",
    buttonActiveBorder: true,
    columnBorder: false,
    fontFamily: {
      googleFont: "Roboto",
    },
    fontSize: 15,
    foregroundColor: "#000000",
    headerBackgroundColor: "#99C5A6",
    headerFontFamily: {
      googleFont: "IBM Plex Sans",
    },
    headerFontSize: 15,
    headerFontWeight: 600,
    headerTextColor: "#FFFFFF",
    oddRowBackgroundColor: "#EFFAF2",
    wrapperBorder: true,
  });
