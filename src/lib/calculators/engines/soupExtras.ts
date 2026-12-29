import { fmt, type CalcResult } from "@/lib/stats/format";
import { DAY_MS, isoDate, parseClock, parseDate, today } from "./dates";
import { randInt, shuffle } from "./random";

type Input = Record<string, string>;

function ok(fields: CalcResult["fields"], steps: CalcResult["steps"]): CalcResult {
  return { fields, steps };
}

function num(input: Input, key: string, fallback?: number) {
  const v = Number(input[key] ?? fallback);
  if (!Number.isFinite(v)) throw new Error(`Enter a valid ${key}.`);
  return v;
}

/** IUPAC abridged standard atomic weights; mass number of the longest-lived isotope where none is defined. */
const ATOMIC: Record<string, number> = {
  H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999,
  F: 18.998, Ne: 20.18, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06,
  Cl: 35.45, Ar: 39.95, K: 39.098, Ca: 40.078, Sc: 44.956, Ti: 47.867, V: 50.942, Cr: 51.996,
  Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Ga: 69.723,
  Ge: 72.63, As: 74.922, Se: 78.971, Br: 79.904, Kr: 83.798, Rb: 85.468, Sr: 87.62,
  Y: 88.906, Zr: 91.224, Nb: 92.906, Mo: 95.95, Tc: 98, Ru: 101.07, Rh: 102.91, Pd: 106.42,
  Ag: 107.87, Cd: 112.41, In: 114.82, Sn: 118.71, Sb: 121.76, Te: 127.6, I: 126.9,
  Xe: 131.29, Cs: 132.91, Ba: 137.33, La: 138.91, Ce: 140.12, Pr: 140.91, Nd: 144.24,
  Pm: 145, Sm: 150.36, Eu: 151.96, Gd: 157.25, Tb: 158.93, Dy: 162.5, Ho: 164.93, Er: 167.26,
  Tm: 168.93, Yb: 173.05, Lu: 174.97, Hf: 178.49, Ta: 180.95, W: 183.84, Re: 186.21,
  Os: 190.23, Ir: 192.22, Pt: 195.08, Au: 196.97, Hg: 200.59, Tl: 204.38, Pb: 207.2,
  Bi: 208.98, Po: 209, At: 210, Rn: 222, Fr: 223, Ra: 226, Ac: 227, Th: 232.04, Pa: 231.04,
  U: 238.03, Np: 237, Pu: 244, Am: 243, Cm: 247, Bk: 247, Cf: 251, Es: 252, Fm: 257, Md: 258,
  No: 259, Lr: 262, Rf: 267, Db: 268, Sg: 269, Bh: 270, Hs: 269, Mt: 278, Ds: 281, Rg: 282,
  Cn: 285, Nh: 286, Fl: 289, Mc: 290, Lv: 293, Ts: 294, Og: 294,
};

/** Parse formulas with optional parentheses, e.g. Ca(OH)2 → Ca:1 O:2 H:2 */
function parseFormula(formula: string, multiplier = 1, counts = new Map<string, number>()): Map<string, number> {
  let i = 0;
  let matched = false;
  while (i < formula.length) {
    if (formula[i] === "(") {
      let depth = 1;
      let j = i + 1;
      while (j < formula.length && depth > 0) {
        if (formula[j] === "(") depth++;
        else if (formula[j] === ")") depth--;
        j++;
      }
      if (depth !== 0) throw new Error("Unbalanced parentheses in formula.");
      const inner = formula.slice(i + 1, j - 1);
      let k = j;
      let multStr = "";
      while (k < formula.length && /\d/.test(formula[k])) {
        multStr += formula[k];
        k++;
      }
      const mult = multStr ? Number(multStr) : 1;
      parseFormula(inner, multiplier * mult, counts);
      matched = true;
      i = k;
      continue;
    }
    const elMatch = formula.slice(i).match(/^([A-Z][a-z]?)/);
    if (!elMatch) throw new Error(`Unexpected character in formula near “${formula.slice(i)}”.`);
    const el = elMatch[1];
    i += el.length;
    let nStr = "";
    while (i < formula.length && /\d/.test(formula[i])) {
      nStr += formula[i];
      i++;
    }
    const n = (nStr ? Number(nStr) : 1) * multiplier;
    if (!(el in ATOMIC)) throw new Error(`Unknown element: ${el}`);
    counts.set(el, (counts.get(el) ?? 0) + n);
    matched = true;
  }
  if (!matched) throw new Error("Enter a formula like H2O, C6H12O6, or Ca(OH)2.");
  return counts;
}

function pmt(principal: number, annualRatePct: number, years: number) {
  const n = years * 12;
  const r = annualRatePct / 100 / 12;
  if (n <= 0) throw new Error("Term must be positive.");
  if (r === 0) return principal / n;
  return (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}

export function runSoupExtras(engine: string, input: Input): CalcResult | null {
  switch (engine) {
    case "molar-mass": {
      const formula = (input.formula ?? "H2O")
        .replace(/\s+/g, "")
        .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))
        .replace(/\[/g, "(")
        .replace(/\]/g, ")");
      if (!formula) throw new Error("Enter a formula like H2O, C6H12O6, or Ca(OH)2.");
      // Hydrates: CuSO4·5H2O = CuSO4 + 5 × H2O
      const counts = new Map<string, number>();
      for (const part of formula.split(/[·•*.]/)) {
        const [, coef, body] = part.match(/^(\d*)(.*)$/)!;
        parseFormula(body, coef ? Number(coef) : 1, counts);
      }
      let total = 0;
      const parts: string[] = [];
      for (const [el, n] of counts) {
        const w = ATOMIC[el] * n;
        total += w;
        parts.push(`${el}×${n}: ${fmt(w)}`);
      }
      return ok(
        [
          { label: "Formula", value: formula },
          { label: "Molar mass (g/mol)", value: fmt(total) },
          { label: "Parts", value: parts.join(", ") },
        ],
        [{ title: "Molecular weight", detail: "Sum of atomic masses × counts" }],
      );
    }

    case "cubic-yards": {
      const l = num(input, "length", 10);
      const w = num(input, "width", 10);
      const d = num(input, "depth", 0.5);
      const unit = input.unit ?? "ft";
      const volFt3 = unit === "yd" ? l * w * d * 27 : l * w * d;
      return ok(
        [
          { label: "Cubic feet", value: fmt(volFt3) },
          { label: "Cubic yards", value: fmt(volFt3 / 27) },
        ],
        [{ title: "Cubic yards", detail: `L×W×D converted to yd³` }],
      );
    }

    case "cubic-feet": {
      const l = num(input, "length", 4);
      const w = num(input, "width", 3);
      const h = num(input, "height", 2);
      return ok(
        [
          { label: "Cubic feet", value: fmt(l * w * h) },
          { label: "Cubic yards", value: fmt((l * w * h) / 27) },
        ],
        [{ title: "Cubic feet", detail: `L×W×H` }],
      );
    }

    case "feet-inches": {
      const mode = input.mode ?? "to-inches";
      if (mode === "to-inches") {
        const ft = num(input, "ft", 5);
        const inches = num(input, "inches", 10);
        return ok(
          [
            { label: "Total inches", value: fmt(ft * 12 + inches) },
            { label: "Total feet (decimal)", value: fmt(ft + inches / 12) },
            { label: "Centimeters", value: fmt((ft * 12 + inches) * 2.54) },
          ],
          [{ title: "Feet & inches", detail: "Convert to total inches" }],
        );
      }
      const total = num(input, "totalInches", 70);
      if (total < 0) throw new Error("Enter a length of 0 or more.");
      const ft = Math.floor(total / 12);
      const inches = total - ft * 12;
      return ok(
        [{ label: "Feet & inches", value: `${ft}' ${fmt(inches)}"` }],
        [{ title: "Inches → ft/in", detail: `${fmt(total)} in` }],
      );
    }

    case "gravel":
    case "mulch":
    case "topsoil": {
      const l = num(input, "length", 20);
      const w = num(input, "width", 10);
      const dIn = num(input, "depthIn", 3);
      const cuYd = (l * w * (dIn / 12)) / 27;
      const label = engine === "gravel" ? "Gravel" : engine === "mulch" ? "Mulch" : "Topsoil";
      return ok(
        [
          { label: `${label} cubic yards`, value: fmt(cuYd) },
          { label: "Cubic feet", value: fmt(cuYd * 27) },
        ],
        [{ title: `${label} volume`, detail: `Area × depth / 27` }],
      );
    }

    case "tank-volume": {
      const shape = input.shape ?? "rect";
      if (shape === "cyl") {
        const r = num(input, "r", 2);
        const h = num(input, "h", 5);
        const vol = Math.PI * r * r * h;
        return ok(
          [
            { label: "Volume (ft³)", value: fmt(vol) },
            { label: "Gallons (US)", value: fmt(vol * 7.48052) },
          ],
          [{ title: "Cylindrical tank", detail: `πr²h` }],
        );
      }
      const l = num(input, "length", 4);
      const w = num(input, "width", 3);
      const h = num(input, "height", 2);
      const vol = l * w * h;
      return ok(
        [
          { label: "Volume (ft³)", value: fmt(vol) },
          { label: "Gallons (US)", value: fmt(vol * 7.48052) },
        ],
        [{ title: "Rectangular tank", detail: `L×W×H` }],
      );
    }

    case "dice-roll": {
      const sides = Math.max(2, Math.floor(num(input, "sides", 6)));
      const count = Math.min(100, Math.max(1, Math.floor(num(input, "count", 2))));
      const rolls = Array.from({ length: count }, () => 1 + randInt(sides));
      return ok(
        [
          { label: "Dice", value: `${count}d${sides}` },
          { label: "Rolls", value: rolls.join(", ") },
          { label: "Sum", value: rolls.reduce((a, b) => a + b, 0) },
        ],
        [{ title: "Dice roll", detail: `Uniform 1…${sides}` }],
      );
    }

    case "lottery": {
      const max = Math.max(2, Math.floor(num(input, "max", 49)));
      const picks = Math.max(1, Math.floor(num(input, "picks", 6)));
      if (max > 10000) throw new Error("The highest number can be at most 10,000.");
      if (picks > max) throw new Error("You cannot pick more numbers than the pool contains.");
      const nums = shuffle(Array.from({ length: max }, (_, i) => i + 1)).slice(0, picks).toSorted((a, b) => a - b);
      return ok(
        [{ label: "Numbers", value: nums.join(", ") }],
        [{ title: "Lottery pick", detail: `${picks} unique from 1…${max}` }],
      );
    }

    case "password-gen": {
      const length = Math.min(128, Math.max(4, Math.floor(num(input, "length", 16))));
      const lower = "abcdefghijklmnopqrstuvwxyz";
      const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const digits = "0123456789";
      const symbols = "!@#$%^&*()-_=+[]{}";
      let alphabet = lower + upper + digits;
      if ((input.symbols ?? "yes") === "yes") alphabet += symbols;
      let out = "";
      for (let i = 0; i < length; i++) out += alphabet[randInt(alphabet.length)];
      return ok(
        [
          { label: "Length", value: length },
          { label: "Password", value: out },
          { label: "Strength (bits of entropy)", value: Math.floor(length * Math.log2(alphabet.length)) },
        ],
        [{ title: "Password generator", detail: "Generated in your browser with crypto.getRandomValues; nothing is sent or stored" }],
      );
    }

    case "odds-convert": {
      // Fractional betting odds a/b (e.g. 5/2): profit a on stake b.
      const a = num(input, "a", 5);
      const b = num(input, "b", 2);
      if (a < 0 || b <= 0) throw new Error("Enter fractional odds a/b with b > 0.");
      const implied = b / (a + b);
      const decimal = (a + b) / b;
      return ok(
        [
          { label: "Fractional odds", value: `${fmt(a)}/${fmt(b)}` },
          { label: "Implied probability", value: `${fmt(implied * 100)}%` },
          { label: "Decimal odds", value: fmt(decimal) },
        ],
        [
          {
            title: "Fractional odds",
            detail: `Implied P = b/(a+b); decimal = 1 + a/b = ${fmt(decimal)}`,
          },
        ],
      );
    }

    case "batting-avg": {
      const hits = num(input, "hits", 120);
      const ab = num(input, "ab", 400);
      if (hits < 0 || hits > ab) throw new Error("Hits must be between 0 and at-bats.");
      if (ab <= 0) throw new Error("At-bats must be > 0.");
      return ok(
        [{ label: "Batting average", value: (hits / ab).toFixed(3) }],
        [{ title: "AVG", detail: `hits / at-bats` }],
      );
    }

    case "era-calc": {
      const er = num(input, "er", 25);
      const rawIp = num(input, "ip", 120);
      if (rawIp <= 0) throw new Error("Innings pitched must be > 0.");
      if (er < 0) throw new Error("Earned runs cannot be negative.");
      // Box-score notation: .1 = one out (⅓ inning), .2 = two outs (⅔ inning).
      const outs = Math.round((rawIp % 1) * 10);
      const boxScore = Math.abs((rawIp % 1) * 10 - outs) < 1e-6 && (outs === 1 || outs === 2);
      const ip = boxScore ? Math.floor(rawIp) + outs / 3 : rawIp;
      return ok(
        [
          { label: "ERA", value: fmt((er * 9) / ip, 2) },
          { label: "Innings used", value: fmt(ip) },
        ],
        [{ title: "ERA", detail: `(ER × 9) / IP${boxScore ? `, reading .${outs} as ${outs} out${outs > 1 ? "s" : ""}` : ""}` }],
      );
    }

    case "pregnancy-due": {
      const lmp = parseDate(input.lmp ?? "2026-01-15", "the first day of the last period");
      const now = today();
      if (lmp > now) throw new Error("The last period date is in the future.");
      const due = new Date(lmp.getTime() + 280 * DAY_MS);
      const elapsed = Math.round((now.getTime() - lmp.getTime()) / DAY_MS);
      const remaining = 280 - elapsed;
      return ok(
        [
          { label: "Estimated due date", value: isoDate(due) },
          ...(elapsed <= 301
            ? [
                { label: "Gestational age today", value: `${Math.floor(elapsed / 7)}w ${elapsed % 7}d` },
                { label: remaining >= 0 ? "Days until due date" : "Days past due date", value: Math.abs(remaining) },
              ]
            : [{ label: "Status", value: "This due date has already passed" }]),
        ],
        [{ title: "Naegele’s rule", detail: "LMP + 280 days (estimate only)" }],
      );
    }

    case "period-estimate": {
      const last = parseDate(input.last ?? "2026-03-01", "the last period start");
      const cycle = num(input, "cycle", 28);
      if (!Number.isInteger(cycle) || cycle < 15 || cycle > 60) {
        throw new Error("Cycle length must be a whole number from 15 to 60 days.");
      }
      const next = new Date(last.getTime() + cycle * DAY_MS);
      const ovulation = new Date(next.getTime() - 14 * DAY_MS);
      return ok(
        [
          { label: "Next period (est.)", value: isoDate(next) },
          { label: "Ovulation (est.)", value: isoDate(ovulation) },
          { label: "Cycle length", value: cycle },
        ],
        [{ title: "Cycle estimate", detail: "Educational estimate only, not medical advice" }],
      );
    }

    case "day-of-week": {
      const d = parseDate(input.date ?? "2026-11-10", "the date");
      const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return ok(
        [{ label: "Day", value: names[d.getUTCDay()] }],
        [{ title: "Day of week", detail: input.date ?? "2026-11-10" }],
      );
    }

    case "work-hours": {
      const start = parseClock(input.start ?? "09:00", "the start time");
      const end = parseClock(input.end ?? "17:00", "the end time");
      const breakMin = input.breakMin?.trim() === "" ? 0 : num(input, "breakMin", 30);
      if (breakMin < 0) throw new Error("The break cannot be negative.");
      // An end time earlier than the start means the shift ran past midnight.
      const shift = (end - start + 1440) % 1440;
      const mins = shift - breakMin;
      if (mins < 0) throw new Error("The break is longer than the shift.");
      return ok(
        [
          { label: "Worked minutes", value: mins },
          { label: "Decimal hours", value: fmt(mins / 60) },
          { label: "H:MM", value: `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}` },
        ],
        [{ title: "Work hours", detail: "End − start − break" }],
      );
    }

    case "amortization-schedule": {
      const principal = num(input, "principal", 20000);
      const rate = num(input, "rate", 6);
      const years = num(input, "years", 3);
      if (principal <= 0 || rate < 0) throw new Error("The loan amount must be positive and the rate cannot be negative.");
      const payment = pmt(principal, rate, Math.round(years * 12) / 12);
      const r = rate / 100 / 12;
      const n = Math.round(years * 12);
      if (n > 1200) throw new Error("Enter a term of 100 years or less.");
      let bal = principal;
      const rows: string[] = [];
      let interestTotal = 0;
      for (let i = 1; i <= n; i++) {
        const interest = bal * r;
        const prin = payment - interest;
        bal = Math.max(0, bal - prin);
        interestTotal += interest;
        if (i <= 6 || i > n - 3) {
          rows.push(`#${i}: pay ${fmt(payment, 2)} (int ${fmt(interest, 2)}, prin ${fmt(prin, 2)}, bal ${fmt(bal, 2)})`);
        } else if (i === 7) rows.push("…");
      }
      return ok(
        [
          { label: "Monthly payment", value: fmt(payment, 2) },
          { label: "Payments", value: n },
          { label: "Total interest", value: fmt(interestTotal, 2) },
          { label: "Schedule preview", value: rows.join(" | ") },
        ],
        [{ title: "Amortization", detail: "Standard amortizing loan schedule" }],
      );
    }

    case "straight-line-depr": {
      const cost = num(input, "cost", 10000);
      const salvage = num(input, "salvage", 1000);
      const years = num(input, "years", 5);
      if (years <= 0) throw new Error("Years must be > 0.");
      if (cost < 0 || salvage < 0 || salvage > cost) throw new Error("Salvage value must be between 0 and the cost.");
      const annual = (cost - salvage) / years;
      return ok(
        [
          { label: "Annual depreciation", value: fmt(annual, 2) },
          { label: "Depreciable base", value: fmt(cost - salvage, 2) },
        ],
        [{ title: "Straight-line depreciation", detail: `(cost − salvage) / years` }],
      );
    }

    case "declining-balance": {
      const cost = num(input, "cost", 10000);
      const rate = num(input, "rate", 40);
      const years = num(input, "years", 5);
      if (!Number.isInteger(years) || years < 1 || years > 50) throw new Error("Years must be a whole number from 1 to 50.");
      if (rate <= 0 || rate > 100) throw new Error("The depreciation rate must be above 0% and at most 100%.");
      let book = cost;
      const rows: string[] = [];
      for (let y = 1; y <= years; y++) {
        const dep = book * (rate / 100);
        book -= dep;
        rows.push(`Y${y}: dep ${fmt(dep, 2)}, book ${fmt(book, 2)}`);
      }
      return ok(
        [
          { label: "Ending book value", value: fmt(book, 2) },
          { label: "Schedule", value: rows.join(" | ") },
        ],
        [{ title: "Declining balance", detail: `Book × rate each year` }],
      );
    }

    case "car-afford": {
      const payment = num(input, "payment", 400);
      const rate = num(input, "rate", 6);
      const years = num(input, "years", 5);
      const r = rate / 100 / 12;
      const n = years * 12;
      if (payment <= 0 || n <= 0 || rate < 0) throw new Error("Payment and term must be positive, and the rate cannot be negative.");
      const principal = r === 0 ? payment * n : (payment * ((1 + r) ** n - 1)) / (r * (1 + r) ** n);
      return ok(
        [
          { label: "Affordable loan amount", value: fmt(principal, 2) },
          { label: "Monthly payment", value: fmt(payment, 2) },
        ],
        [{ title: "Loan affordability", detail: "Invert PMT formula for principal" }],
      );
    }

    case "house-afford": {
      const income = num(input, "income", 90000);
      const debts = num(input, "debts", 500);
      const rate = num(input, "rate", 6.5);
      const years = num(input, "years", 30);
      const downPct = num(input, "downPct", 20);
      const maxHousing = (income / 12) * 0.28;
      const maxTotal = (income / 12) * 0.36 - debts;
      const payment = Math.max(0, Math.min(maxHousing, maxTotal));
      const r = rate / 100 / 12;
      const n = years * 12;
      if (income <= 0 || n <= 0 || rate < 0) throw new Error("Income and term must be positive, and the rate cannot be negative.");
      if (downPct < 0 || downPct >= 100) throw new Error("The down payment must be from 0% to below 100%.");
      if (maxTotal <= 0) throw new Error("Existing debts already use the full 36% debt-to-income limit.");
      const loan = r === 0 ? payment * n : (payment * ((1 + r) ** n - 1)) / (r * (1 + r) ** n);
      const price = loan / (1 - downPct / 100);
      return ok(
        [
          { label: "Max monthly housing", value: fmt(payment, 2) },
          { label: "Est. loan amount", value: fmt(loan, 2) },
          { label: "Est. home price", value: fmt(price, 2) },
        ],
        [{ title: "Home affordability", detail: "28/36 rule estimate (simplified)" }],
      );
    }

    case "gas-mileage": {
      const miles = num(input, "miles", 300);
      const gallons = num(input, "gallons", 10);
      const price = num(input, "price", 3.5);
      if (gallons <= 0) throw new Error("Gallons must be > 0.");
      if (miles <= 0) throw new Error("Miles must be > 0.");
      const mpg = miles / gallons;
      return ok(
        [
          { label: "MPG", value: fmt(mpg) },
          { label: "Cost / mile", value: fmt(price / mpg, 3) },
          { label: "Trip fuel cost", value: fmt(gallons * price, 2) },
        ],
        [{ title: "Gas mileage", detail: `miles / gallons` }],
      );
    }

    case "resize-image": {
      const w = num(input, "width", 1920);
      const h = num(input, "height", 1080);
      const mode = input.mode ?? "width";
      if (w <= 0 || h <= 0 || num(input, "target", 800) <= 0) throw new Error("Sizes must be greater than 0.");
      if (mode === "width") {
        const nw = num(input, "target", 800);
        const nh = (h * nw) / w;
        return ok(
          [
            { label: "New size", value: `${Math.round(nw)} × ${Math.round(nh)} px` },
            { label: "Scale", value: `${fmt((nw / w) * 100)}%` },
          ],
          [{ title: "Resize by width", detail: "Keep aspect ratio" }],
        );
      }
      const nh = num(input, "target", 600);
      const nw = (w * nh) / h;
      return ok(
        [
          { label: "New size", value: `${Math.round(nw)} × ${Math.round(nh)} px` },
          { label: "Scale", value: `${fmt((nh / h) * 100)}%` },
        ],
        [{ title: "Resize by height", detail: "Keep aspect ratio" }],
      );
    }

    case "speed-distance-time": {
      const mode = input.solve ?? "speed";
      if (mode === "speed") {
        const d = num(input, "distance", 120);
        const t = num(input, "time", 2);
        if (t === 0) throw new Error("Time cannot be 0.");
        return ok([{ label: "Speed", value: fmt(d / t) }], [{ title: "Speed", detail: `d/t` }]);
      }
      if (mode === "distance") {
        const s = num(input, "speed", 60);
        const t = num(input, "time", 2);
        return ok([{ label: "Distance", value: fmt(s * t) }], [{ title: "Distance", detail: `s·t` }]);
      }
      const s = num(input, "speed", 60);
      const d = num(input, "distance", 120);
      if (s === 0) throw new Error("Speed cannot be 0.");
      return ok([{ label: "Time", value: fmt(d / s) }], [{ title: "Time", detail: `d/s` }]);
    }

    default:
      return null;
  }
}
