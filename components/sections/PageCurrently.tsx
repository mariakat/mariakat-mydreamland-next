import { CurrentlyWidget } from "@/components/CurrentlyWidget";
import type { PageBlock } from "@/lib/strapi";

type Block = Extract<PageBlock, { __component: "sections.currently-widget" }>;

const container = "mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-20";

// The "Αυτή τη στιγμή" widget as a section of a page. Its rows are edited in
// the CMS menu "Αυτή τη στιγμή", not here.
export function PageCurrently({ block }: { block: Block }) {
  return (
    <div className={`${container} py-8`}>
      <CurrentlyWidget
        title={block.title || undefined}
        className="mx-auto max-w-[520px]"
      />
    </div>
  );
}
