import type { FieldDef } from "@/lib/calculators/fields";

/** Show these fields only while the select `field` has one of `values`. */
export const when = (field: string, values: string[], ...defs: FieldDef[]): FieldDef[] =>
  defs.map((d) => ({ ...d, showIf: { field, in: values } }));

/** Fields that apply to the current choices; hidden ones are neither shown nor calculated. */
export function visibleFields(fields: FieldDef[], values: Record<string, string>): FieldDef[] {
  return fields.filter((f) => {
    if (!f.showIf) return true;
    const controller = fields.find((c) => c.name === f.showIf!.field);
    return f.showIf.in.includes(values[f.showIf.field] ?? controller?.defaultValue ?? "");
  });
}

export const isOptional = (f: FieldDef): boolean =>
  /optional|blank/i.test(`${f.label} ${f.placeholder ?? ""}`);

/** Free-form lists of numbers, where stray text is skipped with a notice. */
export const isNumberList = (f: FieldDef): boolean =>
  f.type === "textarea" &&
  (f.label === "Data" ||
    ["values", "probs", "dataA", "dataB", "pvalues", "counts", "expected"].includes(f.name) ||
    /^(integers|vote counts|process data|differences)/i.test(f.label));
