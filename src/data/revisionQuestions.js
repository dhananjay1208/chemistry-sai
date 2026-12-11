// The reserve is separate from the ordinary chapter and paper question lists.
// Each choice includes its own feedback. An empty feedback string marks the verified key.
const groups = [
  {
    id: 'charge-sum', title: 'Balance the charge on the whole species before finding one atom’s oxidation state',
    next: 'Multiply each oxidation number by its atom count and make the total equal the written charge.',
    book: 'Redox Reactions', section: '7.3, Oxidation Number and Stock notation', page: 7,
    items: [
      {
        id: 'tin-phosphate', stem: 'A neutral solid has the formula Sn₃(PO₄)₂. Both phosphate ions are PO₄³⁻. Which name gives the oxidation state of each tin atom?',
        choices: [['Tin(I) phosphate','Three tin atoms together must offset six negative charges.'],['Tin(II) phosphate',''],['Tin(III) phosphate','The subscript 3 counts tin atoms. Use the charge balance to find the numeral.'],['Tin(VI) phosphate','+6 belongs to all three tin atoms combined.']],
        steps: ['Two phosphate ions contribute a charge of −6.','Three tin atoms must supply +6. Each tin is +2, so the name is tin(II) phosphate.'],
      },
      {
        id: 'two-ions', stem: 'The iron oxidation numbers in [Fe(CN)₆]⁴⁻ and [Fe(CN)₆]³⁻ are sought in that order. Each CN⁻ has charge −1. Which pair is correct?',
        choices: [['+4, +3','The superscripts describe the complete ions. Account for the six ligands first.'],['+2, +2','The ligand charges stay fixed while the charge of the second ion changes.'],['+3, +2','The ion with the more negative total charge has the lower iron oxidation number.'],['+2, +3','']],
        steps: ['Six cyanide ions contribute −6 in each case.','For the first ion, x − 6 = −4 gives +2. For the second, x − 6 = −3 gives +3.'],
      },
    ],
  },
  {
    id: 'oxygen-rule', title: 'Check bonding partners before assigning oxygen or hydrogen its usual oxidation number',
    next: 'Look for a peroxide group, fluorine bonded to oxygen, or hydrogen bonded to an electropositive metal.',
    book: 'Redox Reactions', section: '7.3, oxidation-number rules and exceptions', page: 6,
    items: [
      {
        id: 'peroxide-ratio', stem: 'In one formula unit of Na₂O₂, two oxygen atoms form a peroxide group. What is the sum of their oxidation numbers, followed by the oxidation number of just one oxygen?',
        choices: [['−2, −1',''],['−4, −2','That treats the two oxygen atoms as separate oxide ions.'],['−1, −1','Two atoms each assigned −1 contribute a total of −2.'],['0, 0','The two Na atoms supply +2, which the oxygen group must balance.']],
        steps: ['Two sodium atoms supply +2. The oxygen group therefore contributes −2.','The two equivalent oxygens share this equally, giving −1 per atom.'],
      },
      {
        id: 'hydrides', stem: 'Compare hydrogen in CaH₂ with hydrogen in H₂O. In which substance is its oxidation number negative, and what value does it have?',
        choices: [['H₂O, −1','Oxygen attracts bonding electrons more strongly than hydrogen.'],['Both substances, −1','In water, oxygen has oxidation number −2 and each hydrogen is +1.'],['CaH₂, −1',''],['CaH₂, −2','Two hydrogen atoms together balance Ca²⁺. Divide their total by two.']],
        steps: ['Calcium supplies +2 in CaH₂. Two hydrogens balance it, so each is −1.','In water, oxygen is −2. Each of the two hydrogens is +1.'],
      },
    ],
  },
  {
    id: 'electron-balance', title: 'Count all the electrons exchanged per formula unit and per mole',
    next: 'Find the oxidation-number change per atom, multiply by the atom count, then match total electrons lost and gained.',
    book: 'Redox Reactions', section: '7.3.2, Balancing of Redox Reactions', page: 13,
    items: [
      {
        id: 'iron-iodine', stem: 'Fe³⁺ gains one electron to become Fe²⁺. Iodide ions form I₂. If 0.18 mol of Fe³⁺ is reduced completely, how many moles of I₂ form?',
        choices: [['0.36 mol','This multiplies by two. Making one I₂ molecule releases two electrons.'],['0.18 mol','This is the number of moles of iodide atoms oxidised. Two atoms form one I₂.'],['0.09 mol',''],['0.045 mol','Only two electrons, one from each iodide ion, are released per I₂.']],
        steps: ['The iron ions gain a total of 0.18 mol electrons.','Two iodide ions form I₂ and release two electrons. The amount of I₂ is 0.18 ÷ 2 = 0.09 mol.'],
      },
      {
        id: 'two-metals', stem: 'A mixture contains 0.12 mol of Al atoms and 0.06 mol of Mg atoms. All form Al³⁺ and Mg²⁺. How many moles of electrons leave the metals?',
        choices: [['0.18 mol','That adds the moles of atoms before accounting for charge changes.'],['0.48 mol',''],['0.36 mol','This counts only the electrons supplied by aluminium.'],['0.24 mol','Both metals lose electrons. Add the two contributions.']],
        steps: ['Aluminium loses 0.12 × 3 = 0.36 mol electrons.','Magnesium loses 0.06 × 2 = 0.12 mol. Together they release 0.48 mol.'],
      },
    ],
  },
  {
    id: 'medium-product', title: 'Read the manganese product and the reaction medium together',
    next: 'Write the actual product before calculating how far the oxidation state changes.',
    book: 'Redox Reactions', section: '7.3.2, balancing redox half-reactions', page: 14,
    items: [
      {
        id: 'two-endpoints', stem: 'Two written half-reactions start with MnO₄⁻. One ends at MnO₂ and the other ends at Mn²⁺. For equal amounts of permanganate, what is the ratio of electrons gained in the first reaction to the second?',
        choices: [['5 : 3','Put MnO₂ first, as the question specifies.'],['1 : 1','Equal starting moles do not fix the change in oxidation number.'],['4 : 2','These are the final Mn oxidation numbers. Measure the decrease from +7.'],['3 : 5','']],
        steps: ['Mn starts at +7. In MnO₂ it is +4, a gain of three electrons per Mn.','The Mn²⁺ end point requires five electrons per Mn. The requested ratio is 3 : 5.'],
      },
      {
        id: 'product-from-charge', stem: 'In a basic medium, each MnO₄⁻ accepts exactly one electron, and the product retains all four oxygen atoms. Which product fits this half-reaction?',
        choices: [['MnO₄²⁻',''],['MnO₂','This product contains two oxygens and Mn at +4.'],['Mn²⁺','Reaching +2 from +7 requires five electrons.'],['MnO₄','Addition of an electron makes the ion more negative.']],
        steps: ['The starting ion has charge −1. Its elemental composition stays the same.','After one electron is gained its charge is −2, giving MnO₄²⁻ with Mn at +6.'],
      },
    ],
  },
  {
    id: 'redox-direction', title: 'Use oxidation-state changes to identify the process and the agent',
    next: 'Follow one element on both sides. A fall means that species accepts electrons and acts as the oxidant.',
    book: 'Redox Reactions', section: '7.3–7.3.1, oxidation numbers and types of redox reactions', page: 8,
    items: [
      {
        id: 'agent-from-change', stem: 'Consider 2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺. Which species supplies electrons and how many does each of its ions supply?',
        choices: [['Fe³⁺, one','Fe³⁺ gains an electron as its charge falls.'],['Sn²⁺, two',''],['Sn⁴⁺, two','Sn⁴⁺ is the product after electron loss. Identify the starting ion.'],['Fe²⁺, one','Fe²⁺ is formed when Fe³⁺ gains an electron.']],
        steps: ['Tin starts at +2 and finishes at +4, so one tin ion loses two electrons.','Each Fe³⁺ accepts one electron. The two iron ions account for both electrons.'],
      },
      {
        id: 'same-intermediate', stem: 'Copper(I) ions change according to 2Cu⁺ → Cu²⁺ + Cu. What observation identifies disproportionation?',
        choices: [['Two copper atoms appear on each side.','Atom balance holds in ordinary reactions too.'],['The products include a neutral metal.','Formation of a metal shows reduction, but a second change is needed.'],['One Cu⁺ loses an electron while another Cu⁺ gains one.',''],['The charges add to +2 on either side.','Charge is conserved in all balanced ionic equations.']],
        steps: ['The copper starts in one oxidation state, +1.','One portion reaches +2 while another reaches 0. The same initial species undergoes oxidation and reduction.'],
      },
    ],
  },
  {
    id: "weak-ion", title: "Distinguish a weak electrolyte’s concentration from the concentration of free ions",
    next: "Write the amount ionised as the analytical concentration times the fraction ionised.",
    book: 'Equilibrium', section: "6.11.3, Ionization Constants of Weak Acids", page: 28,
    items: [
      {
        id: "fraction-volume", stem: "A weak monoprotic acid is 2.0% ionised at an analytical concentration of 0.050 mol L⁻¹. Neglect water autoionisation. How many moles of H₃O⁺ are present in 250 mL?",
        choices: [["2.5 × 10⁻⁴ mol",""],["1.0 × 10⁻³ mol","This is the hydronium concentration. Multiply by the solution volume in litres."],["1.25 × 10⁻² mol","That counts every acid molecule as ionised."],["2.5 × 10⁻² mol","Use the fraction 0.020 when converting a percentage to a mole fraction ionised."]],
        steps: ["The hydronium concentration is 0.050 × 0.020 = 0.0010 mol L⁻¹.","In 0.250 L there are 0.0010 × 0.250 = 2.5 × 10⁻⁴ mol."],
      },
      {
        id: "dilution-two-changes", stem: "At fixed temperature a weak monoprotic acid is diluted from 0.090 M to 0.010 M. The small-ionisation approximation holds before and after. Compared with its initial value, what happens to the fraction ionised and to [H₃O⁺]?",
        choices: [["Both increase threefold.","The fraction grows, but there is much less acid in each litre."],["The fraction triples and [H₃O⁺] falls to one-third.",""],["The fraction falls to one-third and [H₃O⁺] triples.","The dilution favours ionisation while reducing the number of hydronium ions per litre."],["Both fall ninefold.","Apply the square-root dependence for a weak acid."]],
        steps: ["At fixed Kₐ, α ≈ √(Kₐ/C). Reducing C by nine increases the fraction ionised threefold.","[H₃O⁺] ≈ Cα. Its new value is (1/9) × 3 = 1/3 of its original value."],
      },
    ],
  },
  {
    id: "proton-pair", title: "Follow the transfer of exactly one proton when identifying a conjugate pair",
    next: "Compare atom counts and charges. Removing one H⁺ lowers the charge by one.",
    book: 'Equilibrium', section: "6.10.2, the Brønsted–Lowry acids and bases", page: 23,
    items: [
      {
        id: "two-carbonates", stem: "Which pair could be a conjugate acid and base in a single proton-transfer step?",
        choices: [["H₂CO₃ and CO₃²⁻","Two protons separate these species."],["H₂SO₄ and SO₄²⁻","Removing two protons would require two acid dissociation steps."],["H₃PO₄ and HPO₄²⁻","The phosphorus species differ by two H atoms and two units of charge."],["HCO₃⁻ and CO₃²⁻",""]],
        steps: ["Remove one H⁺ from HCO₃⁻. The formula becomes CO₃²⁻.","The other pairs each differ by two protons."],
      },
      {
        id: "water-role", stem: "In HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺, which species is the conjugate acid formed from the base?",
        choices: [["SO₄²⁻","Sulfate is formed by proton loss, so it is a conjugate base."],["HSO₄⁻","HSO₄⁻ is the initial proton donor."],["H₃O⁺",""],["H₂O","Water is the base before it accepts a proton."]],
        steps: ["H₂O becomes H₃O⁺, showing that water accepts one H⁺.","A base after accepting a proton is its conjugate acid. Here that is H₃O⁺."],
      },
    ],
  },
  {
    id: "water-scale", title: "Match pH or pOH to the ion named and the given temperature",
    next: "Write pH for H₃O⁺ and pOH for OH⁻. Their sum is pKw at that temperature.",
    book: 'Equilibrium', section: "6.11.1–6.11.2, ionisation of water and the pH scale", page: 26,
    items: [
      {
        id: "unknown-temp", stem: "At a temperature where pKw = 13.0, a dilute solution has pH 8.0. What is [OH⁻] in mol L⁻¹?",
        choices: [["10⁻⁸","10⁻⁸ is the hydronium concentration."],["10⁻⁶","Using a sum of 14 ignores the stated temperature."],["10⁻⁵",""],["10⁻¹³","10⁻¹³ is the product of the two ion concentrations."]],
        steps: ["pOH = 13.0 − 8.0 = 5.0.","[OH⁻] = 10⁻⁵ mol L⁻¹."],
      },
      {
        id: "log-reverse", stem: "At 25 °C a solution changes from pOH 4 to pOH 2. By what factor does its hydronium concentration change?",
        choices: [["It rises by 100.","The hydroxide concentration rises by 100. Hydronium changes in the opposite direction."],["It falls to 1/100 of its initial value.",""],["It falls to one-half.","pOH is logarithmic. A two-unit difference is a factor of 100."],["It rises by 2.","The difference in pOH is not a concentration factor."]],
        steps: ["Hydroxide rises from 10⁻⁴ to 10⁻² mol L⁻¹, a hundredfold increase.","At the same temperature the ion product is fixed, so hydronium must fall a hundredfold."],
      },
    ],
  },
  {
    id: "buffer-pair", title: "Check for appreciable amounts of both members of a weak conjugate pair",
    next: "After any neutralisation, list which weak acid and base species remain.",
    book: 'Equilibrium', section: "6.12, Buffer Solutions", page: 35,
    items: [
      {
        id: "residual-pair", stem: "Which mixture leaves both NH₃ and NH₄⁺ in appreciable amounts after the acid–base reaction?",
        choices: [["10 mmol NH₃ + 10 mmol HCl","At equivalence nearly all the added NH₃ has been converted to NH₄⁺."],["10 mmol NH₃ + 15 mmol HCl","Excess strong acid remains after all the added NH₃ reacts."],["10 mmol NaCl + 5 mmol HCl","Sodium chloride supplies no ammonia conjugate pair."],["10 mmol NH₃ + 4 mmol HCl",""]],
        steps: ["Each mmol HCl converts one mmol NH₃ into NH₄⁺.","With 4 mmol HCl, 6 mmol NH₃ remain and 4 mmol NH₄⁺ form. Both partners are present."],
      },
      {
        id: "capacity-acid", stem: "A buffer contains 2.0 mmol of HA and 0.40 mmol of A⁻. Which addition would exhaust the A⁻ that initially consumes added acid?",
        choices: [["0.60 mmol HCl",""],["0.20 mmol HCl","This leaves 0.20 mmol A⁻ able to accept more H⁺."],["0.20 mmol NaOH","Hydroxide reacts with HA, producing more A⁻."],["0.60 mmol NaOH","Added base uses the acid component, so it does not exhaust A⁻."]],
        steps: ["Each H⁺ converts one A⁻ into HA. The original A⁻ can consume 0.40 mmol H⁺.","Adding 0.60 mmol strong acid exceeds this supply."],
      },
    ],
  },
  {
    id: "buffer-ratio", title: "Use the ratio of conjugate base to weak acid after any neutralisation",
    next: "Count the moles remaining after reaction. Compare conjugate base with acid in the final mixture.",
    book: 'Equilibrium', section: "6.12, Henderson–Hasselbalch equation", page: 36,
    items: [
      {
        id: "buffer-after-acid", stem: "An HA/A⁻ buffer initially has 6 mmol HA and 9 mmol A⁻. Adding HCl supplies 3 mmol H⁺. Take pKₐ = 5.00 and log₁₀(1.5) = 0.18. What is the final pH?",
        choices: [["5.18","This keeps the original ratio or inverts the final one."],["4.82",""],["5.00","Equal partners would give 5.00. Count how much of each remains."],["4.52","Only three of the nine mmol A⁻ react and these same three become HA."]],
        steps: ["H⁺ converts A⁻ to HA, leaving 6 mmol A⁻ and 9 mmol HA.","pH = 5.00 + log(6/9) = 5.00 − 0.18 = 4.82."],
      },
      {
        id: "infer-ratio", stem: "Two buffers contain the same weak acid at the same temperature. Buffer P has pH = pKₐ; buffer Q has pH = pKₐ + 1. How does the ratio [A⁻]/[HA] in Q compare with the ratio in P?",
        choices: [["One-tenth as large","A smaller proportion of conjugate base would lower the pH."],["The same","Only a unit ratio gives pH = pKₐ."],["Two times as large","Use a base-ten logarithm to convert a pH difference to a ratio."],["Ten times as large",""]],
        steps: ["In P, log([A⁻]/[HA]) = 0 and the ratio is 1.","In Q the logarithm is 1, so the ratio is 10."],
      },
    ],
  },
  {
    id: "hydrolysis-ion", title: "Identify which salt ion exchanges a proton with water",
    next: "Split the salt into ions. Identify the conjugate partner of a weak acid or weak base.",
    book: 'Equilibrium', section: "6.11.9, Hydrolysis of Salts and the pH of their Solutions", page: 34,
    items: [
      {
        id: "fluoride-solution", stem: "An aqueous solution contains KF at 25 °C. KOH is a strong base and HF is a weak acid. Which ionic reaction explains the expected pH?",
        choices: [["F⁻ + H₂O ⇌ HF + OH⁻",""],["K⁺ + H₂O ⇌ KOH + H⁺","K⁺ comes from a strong base and is the spectator in this comparison."],["F⁻ + H⁺ ⇌ HF produces OH⁻ directly","That equation shows capture of H⁺ without showing water producing OH⁻."],["Neither ion reacts appreciably, so pH = 7","Fluoride is the conjugate base of a weak acid and can accept a proton from water."]],
        steps: ["F⁻ can accept a proton from water. This forms HF and OH⁻.","Hydroxide is produced, so the solution is basic."],
      },
      {
        id: "two-salts", stem: "At 25 °C compare aqueous NaNO₃ and NH₄NO₃. Which gives pH below 7 and which ion accounts for it?",
        choices: [["NaNO₃, through Na⁺","Na⁺ comes from the strong base NaOH."],["Both, through NO₃⁻","Nitrate is common to both and is the conjugate base of strong HNO₃."],["NH₄NO₃, through NH₄⁺",""],["Neither, because both salts are electrically neutral","An electrically neutral solution can contain unequal concentrations of H₃O⁺ and OH⁻. Other ions maintain charge balance."]],
        steps: ["NH₄⁺ is the conjugate acid of weak NH₃ and can transfer H⁺ to water.","Na⁺ and nitrate have negligible hydrolysis here. Only NH₄NO₃ gives an acidic solution."],
      },
    ],
  },
  {
    id: "common-ion", title: "Identify the common ion and check how equilibrium shifts",
    next: "Write the dissociation equation and mark the ion whose concentration rises. At fixed temperature the equilibrium constant stays fixed.",
    book: 'Equilibrium', section: "6.11.8 and 6.13.2, common ion effects", page: 33,
    items: [
      {
        id: "common-acetate", stem: "At fixed temperature, sodium acetate is added to dilute acetic acid with negligible volume change. Which pair describes the acid’s fraction ionised and its Kₐ?",
        choices: [["Fraction rises, Kₐ falls","Adding a dissociation product favours the undissociated acid."],["Fraction falls, Kₐ is unchanged",""],["Both fall","Kₐ for this acid is fixed at the same temperature."],["Both are unchanged","The equilibrium composition changes when acetate is added."]],
        steps: ["Acetate is a product of acid dissociation. Its addition shifts the equilibrium towards undissociated acetic acid.","A smaller fraction ionises. This shift restores the same Kₐ."],
      },
      {
        id: "common-removal", stem: "Solid AgCl is at equilibrium with its saturated solution. A ligand binds some dissolved Ag⁺, lowering the free [Ag⁺]. Temperature stays fixed and solid remains available. What happens next?",
        choices: [["More AgCl precipitates.","Lowering free Ag⁺ puts the free-ion product below Ksp."],["The solubility product falls.","The ligand changes free [Ag⁺]. The temperature and Ksp are unchanged."],["No additional solid can dissolve in a saturated mixture.","A solution saturated before the disturbance can dissolve more salt after free ions are removed."],["More AgCl dissolves.",""]],
        steps: ["For AgCl, the free-ion product is [Ag⁺][Cl⁻]. It drops when Ag⁺ is bound.","Solid dissolves to restore equilibrium, so more AgCl enters solution."],
      },
    ],
  },
  {
    id: "ksp-count", title: "Convert molar solubility into each ion concentration before applying the powers",
    next: "Begin with one mole of solid. Count the moles of each free ion it releases.",
    book: 'Equilibrium', section: "6.13.1, Solubility Product Constant", page: 37,
    items: [
      {
        id: "ksp-from-ion", stem: "A saturated solution of an idealised salt M₂X has free [M⁺] = 4.0 × 10⁻⁴ M. The solid is the only ion source. What is Ksp?",
        choices: [["6.4 × 10⁻¹¹","That uses [M⁺] for [X²⁻] too."],["1.6 × 10⁻⁷","This squares [M⁺] but leaves out [X²⁻]."],["3.2 × 10⁻¹¹",""],["8.0 × 10⁻¹²","That cubes the molar solubility without the factor from the two metal ions."]],
        steps: ["Each M₂X supplies two M⁺ per X²⁻, so [X²⁻] is 2.0 × 10⁻⁴ M.","Ksp = [M⁺]²[X²⁻] = (4.0 × 10⁻⁴)²(2.0 × 10⁻⁴) = 3.2 × 10⁻¹¹."],
      },
      {
        id: "compare-stoich", stem: "At the same temperature salts AB and CD₂ have ideal molar solubilities of 10⁻³ M each in pure water. What are their respective Ksp values using concentration expressions?",
        choices: [["10⁻⁶ and 4 × 10⁻⁹",""],["10⁻⁶ and 10⁻⁶","Equal molar solubility gives different ion products when the dissociation ratios differ."],["10⁻³ and 2 × 10⁻³","Those are concentrations, not their equilibrium products."],["10⁻⁶ and 10⁻⁹","In CD₂ the D concentration is 2s, giving a factor of four after squaring."]],
        steps: ["AB releases s of each ion, giving Ksp = s² = 10⁻⁶.","CD₂ releases s of C and 2s of D, giving s(2s)² = 4 × 10⁻⁹."],
      },
    ],
  },
  {
    id: "precipitation", title: "Compare the ion product after mixing with Ksp",
    next: "Recalculate both free-ion concentrations in the combined volume. Precipitation begins only above the solubility product.",
    book: 'Equilibrium', section: "6.13.1, Solubility Product Constant and precipitation", page: 38,
    items: [
      {
        id: "mix-dilute", stem: "Equal volumes of 4.0 × 10⁻⁵ M AgNO₃ and 8.0 × 10⁻⁶ M NaCl are mixed. Ksp(AgCl) = 1.6 × 10⁻¹⁰. Before precipitation, what is the ion product and will a precipitate form?",
        choices: [["3.2 × 10⁻¹⁰, yes","That uses the original concentrations before their volumes are combined."],["8.0 × 10⁻¹¹, no",""],["1.6 × 10⁻¹⁰, yes","Equal volumes halve both concentrations, so the product becomes one-quarter of the initial product."],["8.0 × 10⁻¹¹, yes","The calculated product is below Ksp, so the ions stay dissolved."]],
        steps: ["The mixed concentrations are 2.0 × 10⁻⁵ M and 4.0 × 10⁻⁶ M.","Their product is 8.0 × 10⁻¹¹, below Ksp. No precipitate forms."],
      },
      {
        id: "first-solid", stem: "For an ideal solution containing 1.0 × 10⁻³ M Ba²⁺, Ksp(BaSO₄) = 1.0 × 10⁻¹⁰. Which sulfate concentration is just sufficient for saturation before any net precipitation?",
        choices: [["1.0 × 10⁻¹³ M","Divide Ksp by the barium concentration to isolate sulfate."],["1.0 × 10⁻¹⁰ M","Ksp is the product of two ion concentrations."],["1.0 × 10⁻⁵ M","The square-root rule assumes equal concentrations of barium and sulfate. Here barium is specified independently."],["1.0 × 10⁻⁷ M",""]],
        steps: ["At the threshold, [Ba²⁺][SO₄²⁻] = Ksp.","[SO₄²⁻] = 10⁻¹⁰/10⁻³ = 10⁻⁷ M. Above this threshold the solution is supersaturated."],
      },
    ],
  },
]

export const clues = groups.map(({ id, title }) => ({ id: 'chem.' + id, title }))
export const nextByClue = Object.fromEntries(groups.map(group => [group.id, group.next]))
export const reserve = groups.flatMap(group => group.items.map(item => ({
  id: 'rev.chem.' + item.id,
  clue: 'chem.' + group.id,
  stem: item.stem,
  options: item.choices.map(([text]) => text),
  answer: item.choices.findIndex(([, feedback]) => feedback === ''),
  miss: item.choices.map(([, feedback]) => feedback),
  steps: item.steps,
  transfer: group.next,
  reference: 'NCERT Class XI Chemistry, ' + group.book + ', §' + group.section,
  url: 'https://ncert.nic.in/textbook/pdf/' + (group.book === 'Equilibrium' ? 'kech106' : 'kech201') + '.pdf#page=' + group.page,
})))
