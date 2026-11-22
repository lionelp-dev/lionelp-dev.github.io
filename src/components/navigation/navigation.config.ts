export const navigationItems = [
  {
    kind: "anchor",
    label: "À propos",
    sectionId: "profil",
    anchorId: "profil",
  },
  {
    kind: "anchor",
    label: "Projet principal",
    sectionId: "mealo-planner",
    anchorId: "mealo-planner",
  },
  {
    kind: "anchor",
    label: "Projets personnels",
    sectionId: "projets-personnels",
    anchorId: "projets-personnels",
  },
  {
    kind: "anchor",
    label: "Réalisations freelance",
    sectionId: "realisations-freelance",
    anchorId: "realisations-freelance",
  },
  {
    kind: "anchor",
    label: "Me contacter",
    sectionId: "contact",
    anchorId: "contact",
  },
] as const;

export type NavigationItem = (typeof navigationItems)[number];

export function getNavigationKey(item: NavigationItem) {
  return item.sectionId;
}

export function resolvePortfolioAnchor(id: string) {
  return id === "explorations-techniques" ? "projets-personnels" : id;
}
