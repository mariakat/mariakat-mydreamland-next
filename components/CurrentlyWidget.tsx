import { getCurrently, type CurrentlyKind } from "@/lib/strapi";

const LABELS: Record<CurrentlyKind, string> = {
  reading: "Διαβάζω",
  watching: "Βλέπω",
  listening: "Ακούω",
  writing: "Γράφω",
  playing: "Παίζω",
};

// 24px grid, 1.6 stroke: same look as components/icons.tsx.
function Glyph({ kind }: { kind: CurrentlyKind }) {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "reading" && (
        <>
          <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
          <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
        </>
      )}
      {kind === "watching" && (
        <>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M10 9l5 3-5 3z" />
        </>
      )}
      {kind === "listening" && (
        <>
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </>
      )}
      {kind === "writing" && (
        <>
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </>
      )}
      {kind === "playing" && (
        <>
          <rect x="2" y="7" width="20" height="11" rx="5" />
          <path d="M7 10.5v4M5 12.5h4" />
          <circle cx="16" cy="11.5" r="0.8" fill="currentColor" />
          <circle cx="18.5" cy="13.5" r="0.8" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

// The "Αυτή τη στιγμή" card. Content comes from the CMS ("Αυτή τη στιγμή" in
// the menu); with no rows it renders nothing.
export async function CurrentlyWidget({
  title = "Αυτή τη στιγμή",
  className = "",
}: {
  title?: string;
  className?: string;
}) {
  const items = await getCurrently();
  if (items.length === 0) return null;

  return (
    <section
      aria-label={title}
      className={`flex flex-col gap-5 rounded-[18px] bg-white p-7 shadow-card ${className}`}
    >
      <h2 className="m-0 font-serif text-[26px] font-bold text-burgundy">
        <span aria-hidden="true" className="text-rose-star">✦</span> {title}
      </h2>
      <ul className="m-0 flex list-none flex-col gap-4 p-0">
        {items.map((item, index) => (
          <li key={item.id} className="flex items-center gap-3.5">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-burgundy ${
                index % 2 === 0 ? "bg-blush" : "bg-sage-soft"
              }`}
            >
              <Glyph kind={item.kind} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-sans text-sm text-burgundy-deep">
                {LABELS[item.kind] ?? LABELS.reading}
              </span>
              <span className="text-lg leading-snug">{item.title}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
