'use client';

import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { MemberSummary } from '@/lib/data';
import { useIsMobile } from '@/hooks/use-mobile';
import { ChevronRight } from 'lucide-react';

export function PublicPaymentsTable({
  memberSummaries,
}: {
  memberSummaries: MemberSummary[];
}) {
  const router = useRouter();
  const isMobile = useIsMobile();

  const handleRowClick = (memberId: string) => {
    router.push(`/members/${memberId}`);
  };
  
  if (isMobile) {
    return (
      <div className="grid gap-4">
        {memberSummaries.map((summary) => (
            <Card key={summary.member.id} onClick={() => handleRowClick(summary.member.id)} className="cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <div className="flex items-center gap-3">
                         <Avatar>
                            <AvatarImage src={summary.member.imageUrl} alt={summary.member.name} />
                            <AvatarFallback>{summary.member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-base font-medium">{summary.member.name}</CardTitle>
                            <p className="text-xs text-muted-foreground">Total Paid: {formatCurrency(summary.totalPaid)}</p>
                        </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 text-sm pt-2">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Amount</span>
                        <span className="font-mono">{formatCurrency(summary.lastPayment?.amount ?? 0)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Status</span>
                        {summary.lastPayment ? <StatusBadge status={summary.lastPayment.status} /> : 'N/A'}
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Date</span>
                        <span>{formatDate(summary.lastPayment?.timestamp ?? '')}</span>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    )
  }

  return (
    <Card>
      <CardContent className="overflow-x-auto">
        <div className="border rounded-md">
          <div className="grid grid-cols-[minmax(150px,1fr)_repeat(5,minmax(100px,auto))] font-medium text-muted-foreground text-sm border-b">
              <div className="p-4">Member</div>
              <div className="p-4 text-right">Last Amount</div>
              <div className="p-4 text-right">Total Paid</div>
              <div className="p-4">Last Method</div>
              <div className="p-4">Last Status</div>
              <div className="p-4">Last Payment Date</div>
          </div>
           <div>
              {memberSummaries.map((summary) => (
                <div
                  key={summary.member.id}
                  onClick={() => handleRowClick(summary.member.id)}
                  className="grid grid-cols-[minmax(150px,1fr)_repeat(5,minmax(100px,auto))] items-center border-b last:border-b-0 cursor-pointer hover:bg-muted/50"
                >
                  <div className="p-4 flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={summary.member.imageUrl} alt={summary.member.name} />
                      <AvatarFallback>
                        {summary.member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium truncate">{summary.member.name}</span>
                  </div>
                  <div className="p-4 text-right font-mono">
                    {formatCurrency(summary.lastPayment?.amount ?? 0)}
                  </div>
                  <div className="p-4 text-right font-mono">
                    {formatCurrency(summary.totalPaid)}
                  </div>
                  <div className="p-4">{summary.lastPayment?.paymentMethod ?? 'N/A'}</div>
                  <div className="p-4">
                    {summary.lastPayment ? (
                      <StatusBadge status={summary.lastPayment.status} />
                    ) : (
                      'N/A'
                    )}
                  </div>
                  <div className="p-4 whitespace-nowrap">
                    {formatDate(summary.lastPayment?.timestamp ?? '')}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
