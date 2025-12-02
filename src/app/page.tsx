import Link from 'next/link';
import {
  getMembers,
  getPayments,
  getExpenses,
  getMemberSummary,
} from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/logo';
import { HomeSummaryCards } from './components/home-summary-cards';
import { PublicPaymentsTable } from './components/public-payments-table';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [members, payments, expenses] = await Promise.all([
    getMembers(),
    getPayments(),
    getExpenses(),
  ]);

  const memberSummaries = await getMemberSummary(members, payments);

  const totalCompletedPayments = payments
    .filter((p) => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const remainingBalance = totalCompletedPayments - totalExpenses;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Logo />
        <div className="flex-1" />
        <Button asChild variant="outline">
          <Link href="/admin">
            <ShieldCheck className="mr-2 h-4 w-4" />
            Admin View
          </Link>
        </Button>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Welcome to Easy Beef</h1>
          <p className="text-muted-foreground font-semibold">The easiest way to manage beef for EID festival</p>
        </div>
        <HomeSummaryCards
          totalPayments={totalCompletedPayments}
          totalExpenses={totalExpenses}
          remainingBalance={remainingBalance}
        />
        <div className="grid gap-4">
          <h2 className="text-xl font-semibold">All Payments</h2>
          <PublicPaymentsTable memberSummaries={memberSummaries} />
        </div>
      </main>
      <footer className="flex items-center justify-center p-4 border-t">
        <p className="text-sm text-muted-foreground">&copy; 2024 Easy Beef. All rights reserved.</p>
      </footer>
    </div>
  );
}
