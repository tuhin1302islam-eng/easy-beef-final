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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
       <Card>
        <CardHeader>
            <CardTitle>All Payment Records</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4">
                {sortedPayments.length > 0 ? (
                    sortedPayments.map((payment) => {
                        const member = memberMap.get(payment.memberId);
                        return (
                            <div key={payment.id} className="border p-4 rounded-lg space-y-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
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
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Amount</span>
                                        <span className="font-mono">{formatCurrency(payment.amount)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Status</span>
                                        <StatusBadge status={payment.status} />
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Method</span>
                                        <span>{payment.paymentMethod}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Date</span>
                                        <span className="text-right">{formatDateTime(payment.timestamp)}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center py-12 text-muted-foreground">
                        No payments found.
                    </div>
                )}
            </div>
        </CardContent>
       </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Payment Records</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedPayments.length > 0 ? (
                sortedPayments.map((payment) => {
                const member = memberMap.get(payment.memberId);
                return (
                    <TableRow key={payment.id}>
                    <TableCell>
                        <div className="flex items-center gap-3">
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
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{formatDateTime(payment.timestamp)}</TableCell>
                    <TableCell>{payment.paymentMethod}</TableCell>
                    <TableCell><StatusBadge status={payment.status} /></TableCell>
                    <TableCell className="text-right font-mono">{formatCurrency(payment.amount)}</TableCell>
                    <TableCell className="text-right">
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
                    </TableCell>
                    </TableRow>
                );
                })
            ) : (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                        No payments found.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
