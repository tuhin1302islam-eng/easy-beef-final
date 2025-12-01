"use client";

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { DollarSign, TrendingDown, Wallet } from 'lucide-react';

type HomeSummaryCardsProps = {
  totalPayments: number;
  totalExpenses: number;
  remainingBalance: number;
};

export function HomeSummaryCards({
  totalPayments,
  totalExpenses,
  remainingBalance,
}: HomeSummaryCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Payments</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalPayments)}</div>
          <p className="text-xs text-muted-foreground">Sum of all completed payments</p>
        </CardContent>
      </Card>
      <Card>
        <Link href="/expenses">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">Click to view all expenses</p>
            </CardContent>
        </Link>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Remaining Balance</CardTitle>
          <Wallet className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(remainingBalance)}</div>
          <p className="text-xs text-muted-foreground">Payments minus expenses</p>
        </CardContent>
      </Card>
    </div>
  );
}
