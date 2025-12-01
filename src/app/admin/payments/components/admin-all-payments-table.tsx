'use client';

import type { Member, Payment } from '@/lib/definitions';
import { useMemo } from 'react';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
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


export function AdminAllPaymentsTable({ payments, members }: { payments: Payment[], members: Member[] }) {
  const memberMap = useMemo(() => new Map(members.map(m => [m.id, m])), [members]);

  const sortedPayments = [...payments].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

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
                            {member ? (
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-8 w-8">
                                    <AvatarImage src={member.imageUrl} alt={member.name} />
                                    <AvatarFallback>
                                        {member.name.charAt(0)}
                                    </AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{member.name}</span>
                                </div>
                            ) : (
                                "Unknown Member"
                            )}
                        </TableCell>
                        <TableCell>{formatDateTime(payment.timestamp)}</TableCell>
                        <TableCell>{payment.paymentMethod}</TableCell>
                        <TableCell>
                            <StatusBadge status={payment.status} />
                        </TableCell>
                        <TableCell className="text-right">{formatCurrency(payment.amount)}</TableCell>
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
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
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
