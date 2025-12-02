'use client';

import type { Member, Payment } from '@/lib/definitions';
import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { StatusBadge } from '@/components/status-badge';
import { DeleteConfirmationDialog } from '../../components/delete-confirmation-dialog';
import { deletePayment } from '@/lib/actions';
import { EditPaymentDialog } from './payment-form';
import { useIsMobile } from '@/hooks/use-mobile';

export function AdminAllPaymentsTable({ payments, members }: { payments: Payment[], members: Member[] }) {
  const isMobile = useIsMobile();
  const memberMap = useMemo(() => new Map(members.map(m => [m.id, m])), [members]);

  const sortedPayments = [...payments].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  if (isMobile) {
    return (
      <div className="grid gap-4">
        {sortedPayments.map((payment) => {
          const member = memberMap.get(payment.memberId);
          return (
            <Card key={payment.id}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div>
                  <p className="font-medium">{member?.name || "Unknown Member"}</p>
                  <p className="text-xs text-muted-foreground">{formatDateTime(payment.timestamp)}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <EditPaymentDialog payment={payment} members={members} />
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <DeleteConfirmationDialog
                        id={payment.id}
                        action={deletePayment}
                        itemType="payment"
                        trigger={
                          <button className="flex items-center w-full text-destructive cursor-pointer">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </button>
                        }
                      />
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className="space-y-2 pt-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold font-mono">{formatCurrency(payment.amount)}</span>
                  <StatusBadge status={payment.status} />
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Method</span>
                  <span>{payment.paymentMethod}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Payment Records</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="border rounded-md">
          <div className="grid grid-cols-[minmax(150px,1fr)_150px_120px_100px_100px_50px] font-medium text-muted-foreground text-sm border-b">
            <div className="p-4">Member</div>
            <div className="p-4">Date</div>
            <div className="p-4">Method</div>
            <div className="p-4">Status</div>
            <div className="p-4 text-right">Amount</div>
            <div className="p-4"><span className="sr-only">Actions</span></div>
          </div>
          <div>
            {sortedPayments.map((payment) => {
              const member = memberMap.get(payment.memberId);
              return (
                <div key={payment.id} className="grid grid-cols-[minmax(150px,1fr)_150px_120px_100px_100px_50px] items-center border-b last:border-b-0">
                  <div className="p-4 flex items-center gap-3">
                    {member ? (
                      <>
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={member.imageUrl} alt={member.name} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium truncate">{member.name}</span>
                      </>
                    ) : "Unknown Member"}
                  </div>
                  <div className="p-4 whitespace-nowrap">{formatDateTime(payment.timestamp)}</div>
                  <div className="p-4">{payment.paymentMethod}</div>
                  <div className="p-4"><StatusBadge status={payment.status} /></div>
                  <div className="p-4 text-right font-mono">{formatCurrency(payment.amount)}</div>
                  <div className="p-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <EditPaymentDialog payment={payment} members={members} />
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <DeleteConfirmationDialog
                            id={payment.id}
                            action={deletePayment}
                            itemType="payment"
                            trigger={
                              <button className="flex items-center w-full text-destructive cursor-pointer">
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                              </button>
                            }
                          />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })}
          </div>
          {sortedPayments.length === 0 && (
            <div className="p-24 text-center text-muted-foreground">No payments found.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
