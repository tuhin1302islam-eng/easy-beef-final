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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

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
                 <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Last Amount</span>
                    <span className="font-mono font-medium">{formatCurrency(summary.lastPayment?.amount ?? 0)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Last Status</span>
                    {summary.lastPayment ? <StatusBadge status={summary.lastPayment.status} /> : 'N/A'}
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Last Method</span>
                    <span>{summary.lastPayment?.paymentMethod ?? 'N/A'}</span>
                </div>
                <div className="flex justify-between items-center">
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
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead className="text-right">Last Amount</TableHead>
              <TableHead className="text-right">Total Paid</TableHead>
              <TableHead>Last Method</TableHead>
              <TableHead>Last Status</TableHead>
              <TableHead>Last Date</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {memberSummaries.map((summary) => (
              <TableRow key={summary.member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={summary.member.imageUrl} alt={summary.member.name} />
                      <AvatarFallback>{summary.member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium truncate">{summary.member.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">{formatCurrency(summary.lastPayment?.amount ?? 0)}</TableCell>
                <TableCell className="text-right font-mono">{formatCurrency(summary.totalPaid)}</TableCell>
                <TableCell>{summary.lastPayment?.paymentMethod ?? 'N/A'}</TableCell>
                <TableCell>
                  {summary.lastPayment ? <StatusBadge status={summary.lastPayment.status} /> : 'N/A'}
                </TableCell>
                <TableCell className="whitespace-nowrap">{formatDate(summary.lastPayment?.timestamp ?? '')}</TableCell>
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
