"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  Calculator,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Info,
  Monitor,
  ShieldCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { NewIndicator } from "@/components/new-indicator";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BUDGET_ADJUSTMENT,
  BUDGET_ADJUSTMENT_NOTE,
  BUDGET_ASSUMPTIONS,
  BUDGET_CATEGORIES,
  BUDGET_METHOD_NOTE,
  BUDGET_PLANNING_NOTE,
  BUDGET_PRICE_SOURCES,
  BUDGET_SOURCE_NOTE,
  CONSUMABLES_BUDGET,
  EQUIPMENT_BUDGET,
  HUMAN_RESOURCES_BUDGET,
  ITEMIZED_BUDGET_SUBTOTAL,
  TOTAL_PROJECT_BUDGET,
  UTILITIES_BUDGET,
  categoryShare,
  formatPesoAmount,
} from "@/lib/budget-data";
import { PROJECT_OVERVIEW } from "@/lib/project-data";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "human-resources": Users,
  consumables: Boxes,
  equipment: Monitor,
  utilities: Cloud,
};

const CATEGORY_BAR_COLORS = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
];

const BUDGET_SECTIONS = [
  { id: "budget-overview", label: "Overview" },
  { id: "project-team", label: "Project Team" },
  { id: "human-resources", label: "Human Resources" },
  { id: "consumables", label: "Consumables" },
  { id: "equipment", label: "Equipment & Tools" },
  { id: "utilities", label: "Utilities" },
  { id: "budget-summary", label: "Total Budget" },
  { id: "price-sources", label: "Price Sources" },
];

const TOTAL_LINE_ITEMS = BUDGET_CATEGORIES.reduce(
  (sum, category) => sum + category.lineCount,
  0,
);

interface BudgetViewProps {
  onBackToProject?: () => void;
  onViewDemo?: () => void;
}

function SectionHeading({
  eyebrow,
  title,
  description,
  badge,
}: {
  eyebrow: string;
  title: string;
  description: string;
  badge?: ReactNode;
}) {
  return (
    <div className="mb-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        {badge}
      </div>
      <p className="mx-auto mt-3 max-w-2xl text-balance text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function CategoryHeading({
  category,
  index,
}: {
  category: (typeof BUDGET_CATEGORIES)[number];
  index: number;
}) {
  const Icon = CATEGORY_ICONS[category.id] ?? Calculator;

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground">
          {index}
        </span>
        <div>
          <p className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <Icon className="size-3.5" />
            Budget Category {index}
            <NewIndicator
              label={`New: ${category.name} section`}
              className="px-1.5 py-0 text-[8px] tracking-[0.12em]"
            />
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            {category.name}
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {category.description}
          </p>
        </div>
      </div>
      <div className="shrink-0 rounded-xl border bg-card px-4 py-3 text-right shadow-sm">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Subtotal
        </p>
        <p className="text-xl font-bold tabular-nums text-primary">
          {formatPesoAmount(category.amount)}
        </p>
        <p className="text-xs text-muted-foreground">
          {category.lineCount} line items
        </p>
      </div>
    </div>
  );
}

export function BudgetView({
  onBackToProject,
  onViewDemo,
}: BudgetViewProps) {
  const [activeSection, setActiveSection] = useState(BUDGET_SECTIONS[0].id);

  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const activationOffset = 110;
      let current = BUDGET_SECTIONS[0].id;

      for (const section of BUDGET_SECTIONS) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= activationOffset) {
          current = section.id;
        }
      }

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atPageBottom) {
        current = BUDGET_SECTIONS[BUDGET_SECTIONS.length - 1].id;
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const humanResourcesTotal = BUDGET_CATEGORIES.find(
    (category) => category.id === "human-resources",
  )?.amount ?? 0;
  const consumablesTotal = BUDGET_CATEGORIES.find(
    (category) => category.id === "consumables",
  )?.amount ?? 0;
  const equipmentTotal = BUDGET_CATEGORIES.find(
    (category) => category.id === "equipment",
  )?.amount ?? 0;
  const utilitiesTotal = BUDGET_CATEGORIES.find(
    (category) => category.id === "utilities",
  )?.amount ?? 0;

  return (
    <div className="relative z-10">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-24 pb-16 text-center">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur animate-fade-in-up">
            <Calculator className="size-3.5 text-primary" />
            Laboratory Exercise 5 · Project Resource and Budget Plan
            <NewIndicator
              label="New: Project Budget page"
              className="ml-0.5 px-1.5 py-0 text-[8px] tracking-[0.12em]"
            />
          </div>
          <h1 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight animate-fade-in-up [animation-delay:0.1s] sm:text-5xl">
            Project Resource &amp;{" "}
            <span className="text-primary">Budget Plan</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted-foreground animate-fade-in-up [animation-delay:0.2s]">
            {PROJECT_OVERVIEW.title}
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 animate-fade-in-up [animation-delay:0.3s]">
            {[
              {
                icon: Wallet,
                label: "Total Project Budget",
                value: formatPesoAmount(TOTAL_PROJECT_BUDGET),
              },
              {
                icon: Calculator,
                label: "Budget Categories",
                value: `${BUDGET_CATEGORIES.length} categories`,
              },
              {
                icon: Users,
                label: "Team Members",
                value: `${HUMAN_RESOURCES_BUDGET.length} members`,
              },
              {
                icon: ShieldCheck,
                label: "Contingency Adjustment",
                value: formatPesoAmount(BUDGET_ADJUSTMENT),
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border bg-card p-4 text-left shadow-sm"
              >
                <stat.icon className="mb-2 size-4 text-primary" />
                <p className="text-base font-semibold leading-tight tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-in-up [animation-delay:0.4s]">
            {onBackToProject && (
              <Button variant="outline" size="lg" onClick={onBackToProject}>
                <ArrowLeft className="mr-2 size-4" />
                Back to Project Plan
              </Button>
            )}
            {onViewDemo && (
              <Button size="lg" onClick={onViewDemo} className="group">
                View Live Demo
                <ArrowRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION NAV */}
      <nav className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="smooth-scrollbar mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {BUDGET_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={activeSection === section.id ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(section.id);
                e.currentTarget.blur();
              }}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-300",
                activeSection === section.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {section.label}
            </a>
          ))}
        </div>
      </nav>

      {/* OVERVIEW */}
      <section id="budget-overview" className="scroll-mt-16 bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Budget at a Glance"
            title="Four Itemized Categories, One Target Total"
            description="The plan groups project costs into four itemized categories, then applies a separate additional/contingency adjustment. Every amount below rolls up into the target grand total automatically."
            badge={<NewIndicator label="New: budget overview" />}
          />

          <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Reveal>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Budget Components</CardTitle>
                  <CardDescription>
                    Select a category to jump directly to its detailed table.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {BUDGET_CATEGORIES.map((category) => {
                      const Icon = CATEGORY_ICONS[category.id] ?? Calculator;

                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => scrollToSection(category.id)}
                          className="group flex items-start gap-3 rounded-xl border bg-background p-4 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon className="size-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold leading-tight">
                              {category.shortName}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {category.lineCount} line items
                            </p>
                            <p className="mt-1 text-sm font-bold tabular-nums text-primary">
                              {formatPesoAmount(category.amount)}
                            </p>
                          </div>
                          <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-lg border bg-muted/40 p-4">
                    <p className="text-sm font-semibold">
                      How the total is calculated
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {BUDGET_METHOD_NOTE}
                    </p>
                    <dl className="mt-3 space-y-1.5 border-t pt-3 text-sm">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-foreground">
                          Itemized categories subtotal
                        </dt>
                        <dd className="font-medium tabular-nums">
                          {formatPesoAmount(ITEMIZED_BUDGET_SUBTOTAL)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-muted-foreground">
                          Additional / contingency adjustment
                        </dt>
                        <dd className="font-medium tabular-nums">
                          + {formatPesoAmount(BUDGET_ADJUSTMENT)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t pt-1.5">
                        <dt className="font-semibold">Target grand total</dt>
                        <dd className="font-bold tabular-nums text-primary">
                          {formatPesoAmount(TOTAL_PROJECT_BUDGET)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={80}>
              <Card className="h-full border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-base">
                    Planning reminders
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2">
                    {BUDGET_ASSUMPTIONS.map((assumption) => (
                      <li
                        key={assumption}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        {assumption}
                      </li>
                    ))}
                  </ul>
                  <Separator />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {BUDGET_SOURCE_NOTE}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECT TEAM */}
      <section
        id="project-team"
        className="scroll-mt-16 border-t bg-background py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Project Team"
            title="The Five-Member e-LGU Team"
            description="The people responsible for planning, designing, developing, and maintaining the system, together with their project assignments."
            badge={<NewIndicator label="New: project team card" />}
          />

          <Reveal>
            <Card className="mx-auto max-w-4xl">
              <CardHeader className="border-b">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Users className="size-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <CardTitle>Project Team</CardTitle>
                        <NewIndicator
                          label="New: project team card"
                          className="px-1.5 py-0 text-[8px] tracking-[0.12em]"
                        />
                      </div>
                      <CardDescription>
                        Name of member and project assignment
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    {HUMAN_RESOURCES_BUDGET.length} members
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Table className="min-w-[560px]">
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="w-14">No.</TableHead>
                      <TableHead>Name of Member</TableHead>
                      <TableHead>Project Assignment</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {HUMAN_RESOURCES_BUDGET.map((member, index) => (
                      <TableRow key={member.id}>
                        <TableCell className="tabular-nums">
                          {index + 1}
                        </TableCell>
                        <TableCell className="whitespace-normal font-semibold">
                          {member.member}
                        </TableCell>
                        <TableCell className="whitespace-normal">
                          <Badge variant="secondary" className="font-normal">
                            {member.role}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* 1 · HUMAN RESOURCES */}
      <section
        id="human-resources"
        className="scroll-mt-16 border-t bg-muted/40 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <CategoryHeading category={BUDGET_CATEGORIES[0]} index={1} />

            <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
              <Table className="min-w-[820px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-14">No.</TableHead>
                    <TableHead className="min-w-56">Team Member</TableHead>
                    <TableHead className="min-w-56">Role</TableHead>
                    <TableHead className="min-w-40">Cost Basis</TableHead>
                    <TableHead className="w-32 text-right">Amount</TableHead>
                    <TableHead className="w-32 text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {HUMAN_RESOURCES_BUDGET.map((item, index) => (
                    <TableRow key={item.id} className="align-top">
                      <TableCell className="tabular-nums">{index + 1}</TableCell>
                      <TableCell className="whitespace-normal font-semibold">
                        {item.member}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.role}
                      </TableCell>
                      <TableCell className="whitespace-normal">
                        <Badge variant="secondary" className="font-normal">
                          {item.costBasis}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatPesoAmount(item.amount)}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatPesoAmount(item.amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={4} className="font-semibold">
                      Subtotal — Human Resources
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {formatPesoAmount(humanResourcesTotal)}
                    </TableCell>
                    <TableCell className="text-right text-base font-bold tabular-nums">
                      {formatPesoAmount(humanResourcesTotal)}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Estimated project allowances are assigned equally to the five team
              members for classroom budgeting purposes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2 · CONSUMABLES AND MATERIALS */}
      <section
        id="consumables"
        className="scroll-mt-16 bg-background py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <CategoryHeading category={BUDGET_CATEGORIES[1]} index={2} />

            <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
              <Table className="min-w-[940px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-14">No.</TableHead>
                    <TableHead className="min-w-64">Material / Item</TableHead>
                    <TableHead className="w-24">Unit</TableHead>
                    <TableHead className="w-24 text-right">Qty.</TableHead>
                    <TableHead className="w-36 text-right">Unit Price</TableHead>
                    <TableHead className="w-36 text-right">Total Price</TableHead>
                    <TableHead className="min-w-44">Price Reference</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CONSUMABLES_BUDGET.map((item, index) => (
                    <TableRow key={item.id} className="align-top">
                      <TableCell className="tabular-nums">{index + 1}</TableCell>
                      <TableCell className="whitespace-normal font-semibold">
                        {item.item}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.unit}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatPesoAmount(item.unitPrice)}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatPesoAmount(item.total)}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.priceReference}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={5} className="font-semibold">
                      Subtotal — Consumables and Materials
                    </TableCell>
                    <TableCell className="text-right text-base font-bold tabular-nums">
                      {formatPesoAmount(consumablesTotal)}
                    </TableCell>
                    <TableCell />
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Price references: Office Warehouse online store. Prices are
              estimates and may change.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3 · EQUIPMENT AND TOOLS */}
      <section
        id="equipment"
        className="scroll-mt-16 border-t bg-muted/40 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <CategoryHeading category={BUDGET_CATEGORIES[2]} index={3} />

            <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
              <Table className="min-w-[1080px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-14">No.</TableHead>
                    <TableHead className="min-w-44">Equipment</TableHead>
                    <TableHead className="min-w-64">
                      Purpose / Specification
                    </TableHead>
                    <TableHead className="w-20 text-right">Qty.</TableHead>
                    <TableHead className="w-36 text-right">Unit Price</TableHead>
                    <TableHead className="w-36 text-right">Total Price</TableHead>
                    <TableHead className="min-w-56">Price Reference</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {EQUIPMENT_BUDGET.map((item, index) => (
                    <TableRow key={item.id} className="align-top">
                      <TableCell className="tabular-nums">{index + 1}</TableCell>
                      <TableCell className="whitespace-normal font-semibold">
                        {item.equipment}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.purpose}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatPesoAmount(item.unitPrice)}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatPesoAmount(item.total)}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.priceReference}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={5} className="font-semibold">
                      Subtotal — Equipment and Tools
                    </TableCell>
                    <TableCell className="text-right text-base font-bold tabular-nums">
                      {formatPesoAmount(equipmentTotal)}
                    </TableCell>
                    <TableCell />
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              The desktop computer amount is based on a Philippine government ICT
              procurement reference. The router figure is a planning estimate;
              confirm it with a supplier.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4 · UTILITIES AND SUBSCRIPTIONS */}
      <section id="utilities" className="scroll-mt-16 bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <CategoryHeading category={BUDGET_CATEGORIES[3]} index={4} />

            <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
              <Table className="min-w-[1040px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-14">No.</TableHead>
                    <TableHead className="min-w-44">Service</TableHead>
                    <TableHead className="min-w-64">Purpose</TableHead>
                    <TableHead className="w-32">Period</TableHead>
                    <TableHead className="w-40 text-right">Rate</TableHead>
                    <TableHead className="w-36 text-right">Total</TableHead>
                    <TableHead className="min-w-56">Price Reference</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {UTILITIES_BUDGET.map((item, index) => (
                    <TableRow key={item.id} className="align-top">
                      <TableCell className="tabular-nums">{index + 1}</TableCell>
                      <TableCell className="whitespace-normal font-semibold">
                        {item.service}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.purpose}
                      </TableCell>
                      <TableCell className="whitespace-normal">
                        <Badge variant="secondary" className="font-normal">
                          {item.period}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatPesoAmount(item.rate)}
                        <span className="text-muted-foreground">
                          {" "}
                          / {item.rateUnit}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatPesoAmount(item.total)}
                      </TableCell>
                      <TableCell className="whitespace-normal text-muted-foreground">
                        {item.priceReference}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={5} className="font-semibold">
                      Subtotal — Utilities and Subscriptions
                    </TableCell>
                    <TableCell className="text-right text-base font-bold tabular-nums">
                      {formatPesoAmount(utilitiesTotal)}
                    </TableCell>
                    <TableCell />
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Cloud hosting and domain figures are based on listed Hostinger
              Philippines pricing. Internet is a planning estimate and depends on
              the selected provider.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5 · TOTAL BUDGET SUMMARY */}
      <section
        id="budget-summary"
        className="scroll-mt-16 border-t bg-muted/40 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="5 · Total Budget Summary"
            title="Estimated Grand Total"
            description="The summary combines the four itemized categories, adds the separate additional/contingency adjustment, and rolls everything up into the target grand total automatically."
            badge={<NewIndicator label="New: total budget summary" />}
          />

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <div className="rounded-xl border bg-card shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Budget Component</TableHead>
                      <TableHead className="w-40 text-right">
                        Estimated Amount
                      </TableHead>
                      <TableHead className="w-36 text-right">
                        Share of Total
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {BUDGET_CATEGORIES.map((category) => (
                      <TableRow key={category.id}>
                        <TableCell className="whitespace-normal font-medium">
                          {category.name}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatPesoAmount(category.amount)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums text-muted-foreground">
                          {categoryShare(category.amount).toFixed(1)}%
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="border-t bg-muted/30">
                      <TableCell className="whitespace-normal font-semibold">
                        Subtotal – Itemized Categories
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        {formatPesoAmount(ITEMIZED_BUDGET_SUBTOTAL)}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums text-muted-foreground">
                        {categoryShare(ITEMIZED_BUDGET_SUBTOTAL).toFixed(1)}%
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="whitespace-normal">
                        Additional / Contingency Budget Adjustment
                        <span className="ml-1 text-muted-foreground">
                          (unallocated)
                        </span>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatPesoAmount(BUDGET_ADJUSTMENT)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        {categoryShare(BUDGET_ADJUSTMENT).toFixed(1)}%
                      </TableCell>
                    </TableRow>
                  </TableBody>
                  <TableFooter>
                    <TableRow className="hover:bg-transparent">
                      <TableCell className="font-semibold">
                        Target Grand Total
                      </TableCell>
                      <TableCell className="text-right text-base font-bold tabular-nums">
                        {formatPesoAmount(TOTAL_PROJECT_BUDGET)}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        100.0%
                      </TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>

                <div className="border-t p-4">
                  <div className="flex h-3 overflow-hidden rounded-full border bg-muted">
                    {BUDGET_CATEGORIES.map((category, index) => (
                      <div
                        key={category.id}
                        className={cn(
                          "h-full",
                          CATEGORY_BAR_COLORS[index % CATEGORY_BAR_COLORS.length],
                        )}
                        style={{
                          width: `${categoryShare(category.amount)}%`,
                        }}
                        title={`${category.name}: ${formatPesoAmount(
                          category.amount,
                        )}`}
                      />
                    ))}
                    <div
                      className="h-full bg-foreground/25"
                      style={{ width: `${categoryShare(BUDGET_ADJUSTMENT)}%` }}
                      title={`Additional / contingency adjustment: ${formatPesoAmount(
                        BUDGET_ADJUSTMENT,
                      )}`}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {BUDGET_CATEGORIES.map((category, index) => (
                      <div
                        key={category.id}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground"
                      >
                        <span
                          className={cn(
                            "size-2.5 rounded-full",
                            CATEGORY_BAR_COLORS[
                              index % CATEGORY_BAR_COLORS.length
                            ],
                          )}
                        />
                        {category.shortName}
                      </div>
                    ))}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="size-2.5 rounded-full bg-foreground/25" />
                      Adjustment
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <Card className="h-full border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Wallet className="size-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Estimated Grand Total
                      </p>
                      <CardTitle className="text-base">Project Budget</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-3xl font-bold tracking-tight tabular-nums text-primary sm:text-4xl">
                    {formatPesoAmount(TOTAL_PROJECT_BUDGET)}
                  </p>
                  <div className="rounded-lg border bg-background/60 p-3 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted-foreground">
                        Itemized categories
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatPesoAmount(ITEMIZED_BUDGET_SUBTOTAL)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-3">
                      <span className="text-muted-foreground">
                        Additional / contingency
                      </span>
                      <span className="font-medium tabular-nums">
                        + {formatPesoAmount(BUDGET_ADJUSTMENT)}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {BUDGET_METHOD_NOTE}
                  </p>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Categories
                      </p>
                      <p className="text-lg font-bold tabular-nums">
                        {BUDGET_CATEGORIES.length}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Line Items
                      </p>
                      <p className="text-lg font-bold tabular-nums">
                        {TOTAL_LINE_ITEMS}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg border border-primary/20 bg-background/60 p-3">
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                      <Info className="mt-0.5 size-3.5 shrink-0 text-primary" />
                      {BUDGET_SOURCE_NOTE}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
              <Info className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-sm font-semibold">
                  Note on the additional adjustment
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {BUDGET_ADJUSTMENT_NOTE}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PRICE SOURCES */}
      <section
        id="price-sources"
        className="scroll-mt-16 bg-background py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Price Sources"
            title="Where the Estimates Come From"
            description="Reference links used for the equipment, materials, hosting, and domain estimates."
            badge={<NewIndicator label="New: price sources" />}
          />

          <div className="grid gap-4 md:grid-cols-2">
            {BUDGET_PRICE_SOURCES.map((source, index) => (
              <Reveal key={source.id} delay={index * 60}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-start gap-3 rounded-xl border bg-card p-5 shadow-sm transition-colors hover:border-primary/40 hover:bg-primary/5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ExternalLink className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold">
                      {source.label}
                      <ExternalLink className="size-3 text-muted-foreground transition-colors group-hover:text-primary" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {source.note}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <Card className="mt-6 border-primary/20 bg-primary/5">
              <CardContent className="flex items-start gap-3 p-5">
                <Info className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Planning note</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {BUDGET_PLANNING_NOTE}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <footer className="border-t bg-muted/40 pt-10 pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div>
              <p className="text-sm font-medium">{PROJECT_OVERVIEW.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Laboratory Exercise 5 · Project Resource and Budget Plan ·
                Amounts in Philippine Pesos
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {onBackToProject && (
                <Button variant="outline" onClick={onBackToProject}>
                  <ArrowLeft className="mr-2 size-4" />
                  Project Plan
                </Button>
              )}
              {onViewDemo && (
                <Button variant="secondary" onClick={onViewDemo}>
                  View Live Demo
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
