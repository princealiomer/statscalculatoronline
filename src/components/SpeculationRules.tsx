/** Progressive enhancement: Chrome/Edge prefetch likely next pages on hover/pointer. */
export function SpeculationRules() {
  const rules = {
    prefetch: [
      {
        where: {
          and: [{ href_matches: "/*" }, { not: { selector_matches: "[rel~=nofollow]" } }],
        },
        eagerness: "moderate",
      },
    ],
  };

  return (
    <script
      type="speculationrules"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(rules) }}
    />
  );
}
