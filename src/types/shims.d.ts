// src/types/shims.d.ts
// Shims to satisfy TS module resolution in editors while node_modules/types are loading.
// Safe to keep; real package types take precedence when available.

declare module "react-i18next" {
    export * from "react-i18next/dist/types";
    import * as m from "react-i18next";
    export default m;
  }
  
  declare module "i18next-browser-languagedetector" {
    const Detector: any;
    export default Detector;
  }
  