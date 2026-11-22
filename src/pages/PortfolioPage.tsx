import { useEffect } from "react";
import { ClientProjectsSection } from "../components/ClientProjectsSection";
import { ComplementarySkillsSection } from "../components/ComplementarySkillsSection";
import { resolvePortfolioAnchor } from "../components/navigation/navigation.config";
import { PageHeroSection } from "../components/PageHeroSection";
import { PrincipalProjectSection } from "../components/PrincipalProjectSection";
import { ProfileOverviewSection } from "../components/ProfileOverviewSection";
import { PersonalProjectsSection } from "../components/PersonalProjectsSection";

export function PortfolioPage() {
  useEffect(() => {
    const scrollToAnchor = () => {
      const id = resolvePortfolioAnchor(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView();
    };

    // React mounts after native fragment navigation on initial load.
    scrollToAnchor();
    const handleHashChange = () => {
      const id = window.location.hash.slice(1);
      if (resolvePortfolioAnchor(id) !== id) scrollToAnchor();
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <>
      <PageHeroSection />
      <ProfileOverviewSection />
      <PrincipalProjectSection />
      <PersonalProjectsSection />
      <ClientProjectsSection />
      <ComplementarySkillsSection />
    </>
  );
}
