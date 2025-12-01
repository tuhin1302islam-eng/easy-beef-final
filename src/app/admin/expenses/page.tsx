import { getExpenses } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { ExpensesTable } from './components/expenses-table';
import { AddExpenseDialog } from './components/expense-form';

export const dynamic = 'force-dynamic';

export default async function AdminExpensesPage() {
  const expenses = await getExpenses();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Expenses">
        <AddExpenseDialog />
      </PageHeader>
      <ExpensesTable expenses={expenses} />
    </div>
  );
}
