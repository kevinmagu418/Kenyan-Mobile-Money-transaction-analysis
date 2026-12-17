
import Image from "next/image";
import Link from "next/link";

import {
  Activity,
  BarChart3,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  LayoutDashboard,
  MapPin,
  Settings,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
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
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

/* =========================================
   NAVIGATION
========================================= */

const navigation: {
  label: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Overview",
    href: "#overview",
    icon: LayoutDashboard,
  },
  {
    label: "Transactions",
    href: "#transactions",
    icon: Activity,
  },
  {
    label: "Channels",
    href: "#channels",
    icon: BarChart3,
  },
  {
    label: "Geographic insights",
    href: "#geography",
    icon: MapPin,
  },
  {
    label: "Dataset",
    href: "#dataset",
    icon: Database,
  },
];

/* =========================================
   KPI DEFINITIONS
========================================= */

const metrics: {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Total transactions",
    value: "—",
    description: "Awaiting dataset analysis",
    icon: Activity,
  },
  {
    title: "Transaction value",
    value: "—",
    description: "Total value in KES",
    icon: Wallet,
  },
  {
    title: "Successful transactions",
    value: "—",
    description: "Success rate pending",
    icon: CheckCircle2,
  },
  {
    title: "Active counties",
    value: "—",
    description: "Geographic coverage",
    icon: MapPin,
  },
];

/* =========================================
   BRAND LOGO
========================================= */

function BrandLogo({ mobile = false }: { mobile?: boolean }) {
  return (
    <Link
      href="#overview"
      aria-label="Kenya Analytics home"
      className={`relative block overflow-hidden ${
        mobile
          ? "aspect-[2.9/1] w-[165px] lg:hidden"
          : "aspect-[2.9/1] w-full max-w-[215px]"
      }`}
    >
      <Image
        src="/Kenya Analytics Growth Logo.png"
        alt="Kenya Analytics Growth"
        fill
        priority
        sizes={mobile ? "165px" : "215px"}
        className="object-cover object-center"
      />
    </Link>
  );
}

/* =========================================
   KPI CARD
========================================= */

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="gap-4 rounded-lg border-border shadow-none">
      <CardContent>
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">
              {title}
            </p>

            <h3 className="text-3xl font-bold tracking-tight tabular-nums">
              {value}
            </h3>

            <p className="text-xs text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="rounded-md border border-border p-2.5 text-primary">
            <Icon size={20} strokeWidth={1.8} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* =========================================
   EMPTY CHART STATE
========================================= */

function ChartPlaceholder({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="gap-4 rounded-lg border-border shadow-none">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="space-y-1">
          <CardTitle className="text-base font-semibold">
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>

        <Icon
          size={19}
          strokeWidth={1.8}
          className="shrink-0 text-muted-foreground"
        />
      </CardHeader>

      <CardContent>
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-md border border-dashed border-border bg-muted/40 px-5 text-center">
          <Database
            size={24}
            strokeWidth={1.6}
            className="mb-3 text-muted-foreground"
          />

          <p className="text-sm font-semibold">
            Awaiting data analysis
          </p>

          <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
            This visualisation will display validated findings
            from the mobile money dataset.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/* =========================================
   DASHBOARD PAGE
========================================= */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}

        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card px-5 py-6 lg:flex">

          {/* Logo */}

          <div className="mb-10">
            <BrandLogo />
          </div>

          {/* Navigation */}

          <div>
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={index === 0 ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      index === 0
                        ? "bg-secondary text-secondary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sidebar bottom */}

          <div className="mt-auto space-y-4">
            <Separator />

            <div className="rounded-lg border border-border p-4">
              <div className="mb-2 flex items-center gap-2">
                <ShieldCheck
                  size={17}
                  className="text-primary"
                />

                <span className="text-xs font-semibold">
                  Data workspace
                </span>
              </div>

              <p className="text-xs leading-5 text-muted-foreground">
                Explore transaction patterns and validate
                analytical findings.
              </p>
            </div>

            <div className="flex items-center gap-3 px-2 text-muted-foreground">
              <Settings size={17} />
              <span className="text-xs">Project workspace</span>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}

        <main id="overview" className="min-w-0 flex-1">

          {/* TOP HEADER */}

          <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-5 py-4 backdrop-blur sm:px-8">
            <div className="flex items-center justify-between gap-4">

              <BrandLogo mobile />

              <div className="hidden lg:block">
                <p className="text-xs text-muted-foreground">
                  Kenya / Mobile Money
                </p>

                <p className="text-sm font-semibold">
                  Analytics workspace
                </p>
              </div>

              <Badge
                variant="outline"
                className="gap-2 rounded-md border-border px-3 py-1.5 font-medium text-muted-foreground"
              >
                <span className="size-2 rounded-full bg-amber-500" />
                Exploration phase
              </Badge>
            </div>

            {/* MOBILE NAVIGATION */}

            <nav
              aria-label="Mobile navigation"
              className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden"
            >
              {navigation.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-xs font-medium ${
                      index === 0
                        ? "bg-secondary text-secondary-foreground"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon size={15} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </header>

          {/* PAGE CONTENT */}

          <div className="mx-auto max-w-[1500px] space-y-8 px-5 py-8 sm:px-8 lg:px-10">

            {/* PAGE INTRODUCTION */}

            <section className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                <span className="h-px w-6 bg-primary" />
                Financial data intelligence
              </div>

              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Mobile Money Overview
                  </h1>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Understand transaction activity, customer
                    behaviour and financial patterns across Kenya.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Database size={15} />
                  Kenya Mobile Money Dataset
                </div>
              </div>
            </section>

            {/* KPI OVERVIEW */}

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold">
                  Performance overview
                </h2>

                <span className="text-xs text-muted-foreground">
                  Metrics pending analysis
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => (
                  <MetricCard
                    key={metric.title}
                    {...metric}
                  />
                ))}
              </div>
            </section>

            {/* TRANSACTION ACTIVITY */}

            <section id="transactions">
              <ChartPlaceholder
                title="Transaction activity"
                description="Transaction volume and value over time"
                icon={Activity}
              />
            </section>

            {/* CHANNELS AND STATUS */}

            <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <div id="channels">
                <ChartPlaceholder
                  title="Transaction channels"
                  description="Understand how customers transact"
                  icon={BarChart3}
                />
              </div>

              <ChartPlaceholder
                title="Transaction outcomes"
                description="Successful, failed and reversed transactions"
                icon={CheckCircle2}
              />
            </section>

            {/* GEOGRAPHIC ANALYSIS */}

            <section id="geography">
              <ChartPlaceholder
                title="Geographic distribution"
                description="Compare transaction activity across Kenyan counties"
                icon={MapPin}
              />
            </section>

            {/* TRANSACTION RECORDS */}

            <section id="dataset">
              <Card className="gap-0 rounded-lg border-border shadow-none">
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <div className="space-y-1">
                    <CardTitle className="text-base">
                      Transaction records
                    </CardTitle>

                    <CardDescription>
                      Review individual mobile money transactions.
                    </CardDescription>
                  </div>

                  <FileText
                    size={19}
                    className="text-muted-foreground"
                  />
                </CardHeader>

                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Transaction ID</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>County</TableHead>
                          <TableHead>Channel</TableHead>
                          <TableHead className="text-right">
                            Amount (KES)
                          </TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>

                      <TableBody>
                        <TableRow>
                          <TableCell
                            colSpan={6}
                            className="h-36 text-center"
                          >
                            <div className="flex flex-col items-center justify-center gap-2">
                              <Database
                                size={23}
                                className="text-muted-foreground"
                              />

                              <p className="text-sm font-medium">
                                No transaction records loaded
                              </p>

                              <p className="text-xs text-muted-foreground">
                                Records will appear after data preparation.
                              </p>
                            </div>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* ANALYSIS WORKSPACE */}

            <section className="space-y-4">
              <div>
                <h2 className="text-base font-semibold">
                  Analysis workspace
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  From raw transaction records to validated insights.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card className="gap-3 rounded-lg border-primary/30 shadow-none">
                  <CardContent>
                    <Database size={20} className="mb-3 text-primary" />

                    <h3 className="text-sm font-semibold">
                      Raw dataset
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      Inspect the original CSV, its columns,
                      records and data types.
                    </p>

                    <Badge variant="secondary" className="mt-4">
                      Current focus
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="gap-3 rounded-lg border-border shadow-none">
                  <CardContent>
                    <FileText
                      size={20}
                      className="mb-3 text-muted-foreground"
                    />

                    <h3 className="text-sm font-semibold">
                      Data preparation
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      Investigate missing values, duplicates
                      and inconsistencies.
                    </p>

                    <Badge variant="outline" className="mt-4">
                      Upcoming
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="gap-3 rounded-lg border-border shadow-none">
                  <CardContent>
                    <BarChart3
                      size={20}
                      className="mb-3 text-muted-foreground"
                    />

                    <h3 className="text-sm font-semibold">
                      Exploratory analysis
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      Calculate metrics, discover patterns
                      and prepare visualisations.
                    </p>

                    <Badge variant="outline" className="mt-4">
                      Upcoming
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* FOOTER */}

            <footer className="border-t border-border pt-5">
              <div className="flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
                <p>Kenya Mobile Money Analytics</p>

                <p>
                  Built with Next.js, TypeScript and Recharts
                </p>
              </div>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
