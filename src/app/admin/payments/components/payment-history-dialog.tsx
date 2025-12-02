'use client';

import { useState, useEffect, useTransition } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Eye, Loader2, Trash2 } from 'lucide-react';
import type { Member, Payment } from '@/lib/definitions';
import { getPaymentsByMemberId } from '@/lib/data';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { StatusBadge } from '@/components/status-badge';
import { DeleteConfirmationDialog } from '../../components/delete-confirmation-dialog';
import { deletePayment } from '@/lib/actions';
import { ScrollArea } from '@/components/ui/scroll-area';

export function PaymentHistoryDialog({ member }: { member: Member }) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);

  const fetchPayments = () => {
    startTransition(async () => {
      const data = await getPaymentsByMemberId(member.id);
      const sortedData = data.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      setPayments(sortedData);
    });
  };
  
  useEffect(() => {
    if (isOpen) {
      fetchPayments();
    }
  }, [isOpen, member.id]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-start p-2 h-auto">
            <Eye className="mr-2 h-4 w-4" />
            View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src={member.imageUrl} alt={member.name} />
              <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle>{member.name}'s Payment History</DialogTitle>
              <DialogDescription>
                A complete list of all recorded payments.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <ScrollArea className="h-96">
            <Table>
                <TableHeader className="sticky top-0 bg-background">
                    <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                            </TableCell>
                        </TableRow>
                    ) : payments.length > 0 ? (
                    payments.map((payment) => (
                        <TableRow key={payment.id}>
                            <TableCell>{formatDateTime(payment.timestamp)}</TableCell>
                            <TableCell>{payment.paymentMethod}</TableCell>
                            <TableCell><StatusBadge status={payment.status} /></TableCell>
                            <TableCell className="text-right">{formatCurrency(payment.amount)}</TableCell>
                            <TableCell className="text-right">
                                <DeleteConfirmationDialog 
                                    id={payment.id}
                                    action={deletePayment}
                                    itemType="payment"
                                />
                            </TableCell>
                        </TableRow>
                    ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                            No payments found.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
