'use client';

import { useRouter } from 'next/navigation';
import type { Member, Payment } from '@/lib/definitions';
import type { MemberSummary } from '@/lib/data';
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
import { MoreHorizontal, Eye, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { PaymentHistoryDialog } from './payment-history-dialog';
import { EditPaymentDialog } from './payment-form';
import { DeleteConfirmationDialog } from '../../components/delete-confirmation-dialog';
import { deleteMember } from '@/lib/actions';

export function AdminPaymentsTable({
  memberSummaries,
  members,
}: {
  memberSummaries: MemberSummary[];
  members: Member[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Member Payments</CardTitle>
        <CardDescription>
          A summary of payments for each member.
        </CardDescription>
      </CardHeader>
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
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {memberSummaries.map((summary) => (
              <TableRow key={summary.member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={summary.member.imageUrl}
                        alt={summary.member.name}
                      />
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
                <TableCell>
                  {summary.lastPayment?.paymentMethod ?? 'N/A'}
                </TableCell>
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
                <TableCell>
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
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
