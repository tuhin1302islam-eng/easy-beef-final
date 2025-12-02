'use client';

import type { Member } from '@/lib/definitions';
import type { MemberSummary } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { PaymentHistoryDialog } from './payment-history-dialog';
import { EditPaymentDialog } from './payment-form';
import { DeleteConfirmationDialog } from '../../components/delete-confirmation-dialog';
import { deleteMember } from '@/lib/actions';
import { useIsMobile } from '@/hooks/use-mobile';

export function AdminPaymentsTable({
  memberSummaries,
  members,
}: {
  memberSummaries: MemberSummary[];
  members: Member[];
}) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Member Payments</CardTitle>
          <CardDescription>
            A summary of payments for each member.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {memberSummaries.map((summary) => (
            <div key={summary.member.id} className="p-4 border rounded-lg">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3 mb-4">
                        <Avatar>
                          <AvatarImage src={summary.member.imageUrl} alt={summary.member.name} />
                          <AvatarFallback>{summary.member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{summary.member.name}</p>
                          <p className="text-xs text-muted-foreground">Total Paid: {formatCurrency(summary.totalPaid)}</p>
                        </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <PaymentHistoryDialog member={summary.member} />
                        </DropdownMenuItem>
                        {summary.lastPayment && (
                          <DropdownMenuItem asChild>
                            <EditPaymentDialog
                              payment={summary.lastPayment}
                              members={members}
                              trigger={
                                  <button className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
                                      <Pencil className="mr-2 h-4 w-4" />
                                      Edit Last Payment
                                  </button>
                              }
                            />
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <DeleteConfirmationDialog 
                            id={summary.member.id}
                            action={deleteMember}
                            itemType="member and all associated payments"
                            trigger={
                              <button className="flex items-center w-full text-destructive cursor-pointer">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Member
                              </button>
                            }
                          />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </div>
              
              <div className="space-y-2 text-sm">
                 <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md">
                    <span className="text-muted-foreground">Last Amount</span>
                    <span className="font-mono font-medium">{formatCurrency(summary.lastPayment?.amount ?? 0)}</span>
                </div>
                <div className="flex justify-between items-center p-2">
                    <span className="text-muted-foreground">Last Status</span>
                    {summary.lastPayment ? <StatusBadge status={summary.lastPayment.status} /> : 'N/A'}
                </div>
                <div className="flex justify-between items-center bg-muted/50 p-2 rounded-md">
                    <span className="text-muted-foreground">Last Method</span>
                    <span>{summary.lastPayment?.paymentMethod ?? 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center p-2">
                    <span className="text-muted-foreground">Last Date</span>
                    <span>{formatDate(summary.lastPayment?.timestamp ?? '')}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Member Payments</CardTitle>
        <CardDescription>
          A summary of payments for each member.
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="border rounded-md">
          <div className="grid grid-cols-[minmax(150px,1fr)_repeat(6,minmax(100px,auto))] font-medium text-muted-foreground text-sm border-b">
            <div className="p-4">Member</div>
            <div className="p-4 text-right">Last Amount</div>
            <div className="p-4 text-right">Total Paid</div>
            <div className="p-4">Last Method</div>
            <div className="p-4">Last Status</div>
            <div className="p-4">Last Date</div>
            <div className="p-4"><span className="sr-only">Actions</span></div>
          </div>
          <div>
            {memberSummaries.map((summary) => (
              <div key={summary.member.id} className="grid grid-cols-[minmax(150px,1fr)_repeat(6,minmax(100px,auto))] items-center border-b last:border-b-0">
                <div className="p-4 flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={summary.member.imageUrl} alt={summary.member.name} />
                    <AvatarFallback>{summary.member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium truncate">{summary.member.name}</span>
                </div>
                <div className="p-4 text-right font-mono">{formatCurrency(summary.lastPayment?.amount ?? 0)}</div>
                <div className="p-4 text-right font-mono">{formatCurrency(summary.totalPaid)}</div>
                <div className="p-4">{summary.lastPayment?.paymentMethod ?? 'N/A'}</div>
                <div className="p-4">
                  {summary.lastPayment ? <StatusBadge status={summary.lastPayment.status} /> : 'N/A'}
                </div>
                <div className="p-4 whitespace-nowrap">{formatDate(summary.lastPayment?.timestamp ?? '')}</div>
                <div className="p-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                         <PaymentHistoryDialog member={summary.member} />
                      </DropdownMenuItem>
                      {summary.lastPayment && (
                        <DropdownMenuItem asChild>
                          <EditPaymentDialog
                            payment={summary.lastPayment}
                            members={members}
                            trigger={
                                <button className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Edit Last Payment
                                </button>
                            }
                          />
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <DeleteConfirmationDialog 
                           id={summary.member.id}
                           action={deleteMember}
                           itemType="member and all associated payments"
                           trigger={
                             <button className="flex items-center w-full text-destructive cursor-pointer">
                               <Trash2 className="mr-2 h-4 w-4" />
                               Delete Member
                             </button>
                           }
                         />
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
