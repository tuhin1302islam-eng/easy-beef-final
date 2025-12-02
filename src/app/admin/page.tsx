import { getMembers, getPayments, getExpenses, getMemberSummary } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { AdminSummaryCard } from './components/summary-card';
import { AdminPaymentsTable } from './payments/components/admin-payments-table';
import { CreditCard, DollarSign, TrendingDown, Users } from 'lucide-react';
import { AddPaymentDialog } from './payments/components/payment-form';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
    const [members, payments, expenses] = await Promise.all([
        getMembers(),
        getPayments(),
        getExpenses(),
      ]);
    
    const memberSummaries = await getMemberSummary(members, payments);

    const totalCompletedPayments = payments
    .filter((p) => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

    const totalMembers = members.length;

    const totalTransactions = payments.filter(p => p.status === 'Completed').length;

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dashboard">
        <AddPaymentDialog members={members} />
      </PageHeader>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AdminSummaryCard title="Total Payments" value={totalCompletedPayments} icon={DollarSign} format="currency" />
        <AdminSummaryCard title="Total Members" value={totalMembers} icon={Users} />
        <AdminSummaryCard title="Total Transactions" value={totalTransactions} icon={CreditCard} />
        <AdminSummaryCard title="Total Expenses" value={totalExpenses} icon={TrendingDown} format="currency" />
      </div>

      <AdminPaymentsTable memberSummaries={memberSummaries} members={members} />

    </div>
  );
}
