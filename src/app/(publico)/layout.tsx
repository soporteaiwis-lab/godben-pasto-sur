import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { MobileDock } from "@/components/site/MobileDock";
import { TarsOrb } from "@/components/site/TarsOrb";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className="pb-dock lg:pb-0">{children}</main>
      <SiteFooter />
      <MobileDock />
      <TarsOrb />
    </>
  );
}
