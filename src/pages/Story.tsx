import { PageHeader } from "../components/PageHeader";
import { StorySection } from "../sections/StorySection";

export function StoryPage() {
  return (
    <main className="canvas">
      <PageHeader />
      <StorySection variant="solo" />
    </main>
  );
}
