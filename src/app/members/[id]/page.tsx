import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMemberById, getPaymentsByMemberId } from '@/lib/data';
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ArrowLeft, Calendar, Badge as BadgeIcon } from 'lucide-react';
import { StatusBadge } from '@/components/status-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export const dynamic = 'force-dynamic';

export default async function MemberProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const member = await getMemberById(params.id);
  if (!member) {
    notFound();
  }

  const payments = await getPaymentsByMemberId(params.id);
  const totalPaid = payments
    .filter((p) => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);
  
  const sortedPayments = payments.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="icon" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Home</span>
          </Link>
        </Button>
        <h1 className="text-xl md:text-3xl font-bold">Member Profile</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 flex flex-col gap-6">
            <Card>
                <CardHeader className="p-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={member.imageUrl} alt={member.name} />
                            <AvatarFallback className="text-2xl">{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h2 className="text-xl font-bold">{member.name}</h2>
                            <p className="text-sm text-muted-foreground">{member.email}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-4 space-y-3 text-sm border-t">
                     <div className="flex items-center justify-between">
                        <span className="text-muted-foreground flex items-center gap-2"><BadgeIcon className="h-4 w-4" /> Role</span>
                        <Badge variant={member.role === 'admin' ? 'default' : 'secondary'} className="capitalize">{member.role}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                         <span className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" /> Joined</span>
                        <span className="font-medium">{formatDate(member.joinDate)}</span>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Total Contribution</CardTitle>
                    <CardDescription>Sum of all completed payments</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">{formatCurrency(totalPaid)}</p>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <div className="md:hidden grid gap-4">
                        {sortedPayments.length > 0 ? (
                            sortedPayments.map((payment) => (
                                <div key={payment.id} className="p-4 border rounded-lg">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-medium text-lg font-mono">{formatCurrency(payment.amount)}</p>
                                            <p className="text-xs text-muted-foreground">{formatDateTime(payment.timestamp)}</p>
                                        </div>
                                        <StatusBadge status={payment.status} />
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        Method: {payment.paymentMethod}
                                    </div>
                                </div>
                            ))
                        ) : (
                             <div className="text-center text-muted-foreground py-12">
                                No payments found for this member.
                            </div>
                        )}
                    </div>
                    <div className="hidden md:block">
                        <Table>
                            <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Method</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                            </TableHeader>
                            <TableBody>
                            {sortedPayments.length > 0 ? (
                                sortedPayments.map((payment) => (
                                <TableRow key={payment.id}>
                                    <TableCell className="whitespace-nowrap">{formatDateTime(payment.timestamp)}</TableCell>
                                    <TableCell>{payment.paymentMethod}</TableCell>
                                    <TableCell>
                                    <StatusBadge status={payment.status} />
                                    </TableCell>
                                    <TableCell className="text-right font-mono">{formatCurrency(payment.amount)}</TableCell>
                                </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">
                                    No payments found for this member.
                                </TableCell>
                                </TableRow>
                            )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
