import { getMembers } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { MembersTable } from './components/members-table';
import { AddMemberDialog } from './components/member-form';

export const dynamic = 'force-dynamic';

export default async function AdminMembersPage() {
  const members = await getMembers();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Members">
        <AddMemberDialog />
      </PageHeader>
      <MembersTable members={members} />
    </div>
  );
}
