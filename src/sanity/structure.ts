import type { StructureResolver } from "sanity/structure";

// Left-hand menu of the Studio. Lists every document type for now;
// singletons (e.g. "Nastavení webu") can be pinned here later.
export const structure: StructureResolver = (S) =>
  S.list().title("Cesta z obezity").items(S.documentTypeListItems());
