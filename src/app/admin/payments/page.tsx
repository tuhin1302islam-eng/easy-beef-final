import { getMembers, getPayments, getMemberSummary } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { AdminAllPaymentsTable } from './components/admin-all-payments-table';
import { AddPaymentDialog } from './components/payment-form';

export const dynamic = 'force-dynamic';

export default async function AdminPaymentsPage() {
    const [members, payments] = await Promise.all([
        getMembers(),
        getPayments(),
      ]);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="All Payments">
        <AddPaymentDialog members={members} />
      </PageHeader>
      
      <AdminAllPaymentsTable payments={payments} members={members} />
    </div>
  );
}
