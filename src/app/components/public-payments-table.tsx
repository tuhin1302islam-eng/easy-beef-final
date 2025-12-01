'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { MemberSummary } from '@/lib/data';

export function PublicPaymentsTable({
  memberSummaries,
}: {
  memberSummaries: MemberSummary[];
}) {
  const router = useRouter();

  const handleRowClick = (memberId: string) => {
    router.push(`/members/${memberId}`);
  };

  return (
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead className="text-right">Monthly Amount</TableHead>
              <TableHead className="text-right">Total Paid</TableHead>
              <TableHead>Last Method</TableHead>
              <TableHead>Last Status</TableHead>
              <TableHead>Last Payment Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {memberSummaries.map((summary) => (
              <TableRow
                key={summary.member.id}
                onClick={() => handleRowClick(summary.member.id)}
                className="cursor-pointer"
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={summary.member.imageUrl} alt={summary.member.name} />
                      <AvatarFallback>
                        {summary.member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{summary.member.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(summary.lastPayment?.amount ?? 0)}
                </TableCell>
                <TableCell className="text-right">
                  {formatCurrency(summary.totalPaid)}
                </TableCell>
                <TableCell>{summary.lastPayment?.paymentMethod ?? 'N/A'}</TableCell>
                <TableCell>
                  {summary.lastPayment ? (
                    <StatusBadge status={summary.lastPayment.status} />
                  ) : (
                    'N/A'
                  )}
                </TableCell>
                <TableCell>
                  {formatDate(summary.lastPayment?.timestamp ?? '')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
