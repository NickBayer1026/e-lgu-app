/* ------------------------------------------------------------------ */
/* LABORATORY EXERCISE 5 — PROJECT RESOURCE AND BUDGET PLAN            */
/* ------------------------------------------------------------------ */

const roundCurrency = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

export const formatPesoAmount = (value: number) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

/* ------------------------------- 1 --------------------------------- */
/* HUMAN RESOURCES                                                    */
/* ------------------------------- 1 --------------------------------- */

export interface HumanResourceBudgetItem {
  id: string;
  member: string;
  role: string;
  costBasis: string;
  amount: number;
}

export const HUMAN_RESOURCES_BUDGET: HumanResourceBudgetItem[] = [
  {
    id: "hr1",
    member: "Nicholas Orlino P. Bayron",
    role: "Project Manager & Programmer",
    costBasis: "Project allowance",
    amount: 3000,
  },
  {
    id: "hr2",
    member: "Bon Barry Brioso",
    role: "System Analyst",
    costBasis: "Project allowance",
    amount: 3000,
  },
  {
    id: "hr3",
    member: "Cipreano Mellomida",
    role: "UI/UX Designer",
    costBasis: "Project allowance",
    amount: 3000,
  },
  {
    id: "hr4",
    member: "Regie Inding",
    role: "Web Developer / Programmer",
    costBasis: "Project allowance",
    amount: 3000,
  },
  {
    id: "hr5",
    member: "Christian Mark Baje",
    role: "Database / Technical Role",
    costBasis: "Project allowance",
    amount: 3000,
  },
];

/* ------------------------------- 2 --------------------------------- */
/* CONSUMABLES AND MATERIALS                                          */
/* ------------------------------- 2 --------------------------------- */

export interface ConsumableBudgetItem {
  id: string;
  item: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
  priceReference: string;
}

const CONSUMABLE_LINES: Omit<ConsumableBudgetItem, "total">[] = [
  {
    id: "cm1",
    item: "A4 bond paper (500 sheets)",
    unit: "ream",
    quantity: 2,
    unitPrice: 217,
    priceReference: "Office Warehouse",
  },
  {
    id: "cm2",
    item: "HP 680 ink cartridge (black)",
    unit: "piece",
    quantity: 2,
    unitPrice: 597,
    priceReference: "Office Warehouse",
  },
  {
    id: "cm3",
    item: "32GB USB flash drive",
    unit: "piece",
    quantity: 2,
    unitPrice: 655,
    priceReference: "Office Warehouse",
  },
];

export const CONSUMABLES_BUDGET: ConsumableBudgetItem[] = CONSUMABLE_LINES.map(
  (line) => ({
    ...line,
    total: roundCurrency(line.quantity * line.unitPrice),
  }),
);

/* ------------------------------- 3 --------------------------------- */
/* EQUIPMENT AND TOOLS                                                */
/* ------------------------------- 3 --------------------------------- */

export interface EquipmentBudgetItem {
  id: string;
  equipment: string;
  purpose: string;
  quantity: number;
  unitPrice: number;
  total: number;
  priceReference: string;
}

const EQUIPMENT_LINES: Omit<EquipmentBudgetItem, "total">[] = [
  {
    id: "eq1",
    equipment: "Desktop computer",
    purpose: "For coding, testing, and system development",
    quantity: 1,
    unitPrice: 42390.4,
    priceReference: "DOH-ISMC ICT procurement reference",
  },
  {
    id: "eq2",
    equipment: "Ink-tank printer",
    purpose: "For printing project documents and reports",
    quantity: 1,
    unitPrice: 5800,
    priceReference: "Office Warehouse",
  },
  {
    id: "eq3",
    equipment: "Wi-Fi router",
    purpose: "For local network and connectivity testing",
    quantity: 1,
    unitPrice: 2500,
    priceReference: "Planning estimate; verify with local supplier",
  },
];

export const EQUIPMENT_BUDGET: EquipmentBudgetItem[] = EQUIPMENT_LINES.map(
  (line) => ({
    ...line,
    total: roundCurrency(line.quantity * line.unitPrice),
  }),
);

/* ------------------------------- 4 --------------------------------- */
/* UTILITIES AND SUBSCRIPTIONS                                        */
/* ------------------------------- 4 --------------------------------- */

export interface UtilityBudgetItem {
  id: string;
  service: string;
  purpose: string;
  period: string;
  quantity: number;
  rate: number;
  rateUnit: "month" | "year";
  total: number;
  priceReference: string;
}

const UTILITY_LINES: Omit<UtilityBudgetItem, "total">[] = [
  {
    id: "ut1",
    service: "Cloud hosting plan",
    purpose: "Cloud hosting for deployment and database",
    period: "12 months",
    quantity: 12,
    rate: 409,
    rateUnit: "month",
    priceReference: "Hostinger Philippines",
  },
  {
    id: "ut2",
    service: "Internet service",
    purpose: "Internet access for development and testing",
    period: "3 months",
    quantity: 3,
    rate: 1500,
    rateUnit: "month",
    priceReference: "Planning estimate; depends on provider/plan",
  },
  {
    id: "ut3",
    service: "Domain registration",
    purpose: "Website domain name for one year",
    period: "1 year",
    quantity: 1,
    rate: 609,
    rateUnit: "year",
    priceReference: "Hostinger Philippines (listed domain value)",
  },
];

export const UTILITIES_BUDGET: UtilityBudgetItem[] = UTILITY_LINES.map(
  (line) => ({
    ...line,
    total: roundCurrency(line.quantity * line.rate),
  }),
);

/* ------------------------------- 5 --------------------------------- */
/* TOTAL BUDGET SUMMARY                                               */
/* ------------------------------- 5 --------------------------------- */

const sumAmounts = <T,>(items: T[], getAmount: (item: T) => number) =>
  roundCurrency(items.reduce((sum, item) => sum + getAmount(item), 0));

export interface BudgetCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  amount: number;
  lineCount: number;
}

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  {
    id: "human-resources",
    name: "Human Resources",
    shortName: "Human Resources",
    description:
      "Estimated project allowances for the five members of the e-LGU team.",
    amount: sumAmounts(HUMAN_RESOURCES_BUDGET, (item) => item.amount),
    lineCount: HUMAN_RESOURCES_BUDGET.length,
  },
  {
    id: "consumables",
    name: "Consumables and Materials",
    shortName: "Consumables",
    description:
      "Office supplies and removable storage used during documentation, printing, and turnover.",
    amount: sumAmounts(CONSUMABLES_BUDGET, (item) => item.total),
    lineCount: CONSUMABLES_BUDGET.length,
  },
  {
    id: "equipment",
    name: "Equipment and Tools",
    shortName: "Equipment",
    description:
      "Computing, printing, and networking equipment needed for development and testing.",
    amount: sumAmounts(EQUIPMENT_BUDGET, (item) => item.total),
    lineCount: EQUIPMENT_BUDGET.length,
  },
  {
    id: "utilities",
    name: "Utilities and Subscriptions",
    shortName: "Utilities",
    description:
      "Hosting, internet access, and domain registration for deployment and testing.",
    amount: sumAmounts(UTILITIES_BUDGET, (item) => item.total),
    lineCount: UTILITIES_BUDGET.length,
  },
];

export const ITEMIZED_BUDGET_SUBTOTAL = roundCurrency(
  BUDGET_CATEGORIES.reduce((sum, category) => sum + category.amount, 0),
);

/* Additional / contingency amount required to reach the corrected target
   total. The submission-ready document does not assign it to a category. */
export const BUDGET_ADJUSTMENT = 18500;

export const TOTAL_PROJECT_BUDGET = roundCurrency(
  ITEMIZED_BUDGET_SUBTOTAL + BUDGET_ADJUSTMENT,
);

export const categoryShare = (amount: number) =>
  TOTAL_PROJECT_BUDGET > 0 ? (amount / TOTAL_PROJECT_BUDGET) * 100 : 0;

/* ------------------------------- 6 --------------------------------- */
/* NOTES AND PRICE SOURCES                                            */
/* ------------------------------- 6 --------------------------------- */

export const BUDGET_SOURCE_NOTE =
  "Amounts are prepared for classroom planning only. Verify current supplier prices, subscription conditions, and renewal rates before purchasing.";

export const BUDGET_METHOD_NOTE =
  "Every line total is generated from quantity multiplied by unit price or rate. The four itemized category subtotals are added, then the additional/contingency budget adjustment is applied to reach the target grand total.";

export const BUDGET_ADJUSTMENT_NOTE =
  `The four itemized categories total ${formatPesoAmount(
    ITEMIZED_BUDGET_SUBTOTAL,
  )}. The target total of ${formatPesoAmount(
    TOTAL_PROJECT_BUDGET,
  )} requires an additional ${formatPesoAmount(
    BUDGET_ADJUSTMENT,
  )}. Since no detailed breakdown was supplied, it is shown separately as an additional/contingency budget adjustment and is not assigned to an existing item. Please confirm its classification with the instructor.`;

export const BUDGET_ASSUMPTIONS = [
  "All amounts are in Philippine Pesos (PHP).",
  "Project allowances are assigned equally to the five team members.",
  "Consumable and equipment totals use quantity × unit price.",
  "Utility totals use the number of months or years × the listed rate.",
  `A separate ${formatPesoAmount(
    BUDGET_ADJUSTMENT,
  )} additional/contingency adjustment reconciles the itemized subtotal with the target grand total.`,
  "Prices are estimates and may change without prior notice.",
];

export interface BudgetPriceSource {
  id: string;
  label: string;
  url: string;
  note: string;
}

export const BUDGET_PRICE_SOURCES: BudgetPriceSource[] = [
  {
    id: "ps1",
    label: "Office Warehouse",
    url: "https://www.officewarehouse.com.ph/",
    note: "Price reference for bond paper, ink cartridge, USB flash drive, and ink-tank printer.",
  },
  {
    id: "ps2",
    label: "Office Warehouse Technology",
    url: "https://www.officewarehouse.com.ph/departments/technology/",
    note: "Technology department reference for computer-related supplies and equipment.",
  },
  {
    id: "ps3",
    label: "DOH-ISMC ICT Procurement Reference",
    url: "https://ismc.doh.gov.ph/wp-content/uploads/2025/10/PB-023-Various-ICT-Supplies-and-Equipment-_compressed.pdf",
    note: "Philippine government ICT procurement reference used for the desktop computer estimate.",
  },
  {
    id: "ps4",
    label: "Hostinger Philippines",
    url: "https://www.hostinger.com/ph/pricing",
    note: "Listed pricing reference for cloud hosting and domain registration.",
  },
];

export const BUDGET_PLANNING_NOTE =
  "Internet service and the Wi-Fi router are planning estimates. Request current quotations from the selected provider or supplier before purchasing.";
