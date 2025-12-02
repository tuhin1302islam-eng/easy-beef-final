import Link from 'next/link';
import { getExpenses } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile'; // Assuming this hook exists

export const dynamic = 'force-dynamic';

export default async function ExpensesPage() {
  const expenses = await getExpenses();
  const sortedExpenses = expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-6">
         <Button variant="outline" size="icon" asChild>
            <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to Home</span>
            </Link>
        </Button>
        <h1 className="text-2xl md:text-3xl font-bold">Expense History</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>All Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="md:hidden grid gap-4">
            {sortedExpenses.length > 0 ? (
              sortedExpenses.map((expense) => (
                <div key={expense.id} className="p-4 border rounded-lg flex justify-between items-start">
                  <div>
                    <p className="font-medium">{expense.description}</p>
                    <p className="text-sm text-muted-foreground">{formatDate(expense.date)}</p>
                  </div>
                  <p className="font-mono font-medium text-right">{formatCurrency(expense.amount)}</p>
                </div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-12">
                No expenses recorded yet.
              </div>
            )}
          </div>
          <div className="hidden md:block border rounded-md">
            <div className="grid grid-cols-[1fr_150px_150px] font-medium text-muted-foreground text-sm border-b">
              <div className="p-4">Description</div>
              <div className="p-4">Date</div>
              <div className="p-4 text-right">Amount</div>
            </div>
             <div>
              {sortedExpenses.length > 0 ? (
                sortedExpenses.map((expense) => (
                    <div key={expense.id} className="grid grid-cols-[1fr_150px_150px] items-center border-b last:border-b-0">
                        <div className="p-4 font-medium">{expense.description}</div>
                        <div className="p-4">{formatDate(expense.date)}</div>
                        <div className="p-4 text-right font-mono">{formatCurrency(expense.amount)}</div>
                    </div>
                  ))
              ) : (
                <div className="p-24 text-center text-muted-foreground">
                  No expenses recorded yet.
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
