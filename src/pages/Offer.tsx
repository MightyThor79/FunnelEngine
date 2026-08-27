import { PageHeader } from "../components/PageHeader";
import { OfferSection } from "../sections/OfferSection";

export function OfferPage() {
  return (
    <main className="canvas">
      <PageHeader />
      <OfferSection variant="solo" />
    </main>
  );
}
