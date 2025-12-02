'use client';

import type { Expense } from '@/lib/definitions';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DeleteConfirmationDialog } from '../../components/delete-confirmation-dialog';
import { deleteExpense } from '@/lib/actions';
import { useIsMobile } from '@/hooks/use-mobile';

export function ExpensesTable({ expenses }: { expenses: Expense[] }) {
    
  const isMobile = useIsMobile();
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (isMobile) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>All Expenses</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                    {sortedExpenses.length > 0 ? (
                        sortedExpenses.map((expense) => (
                            <div key={expense.id} className="border p-4 rounded-lg flex justify-between items-start">
                                <div>
                                    <p className="font-medium">{expense.description}</p>
                                    <p className="text-sm text-muted-foreground">{formatDate(expense.date)}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <p className="font-mono font-medium text-right">{formatCurrency(expense.amount)}</p>
                                  <DeleteConfirmationDialog
                                    id={expense.id}
                                    action={deleteExpense}
                                    itemType="expense"
                                  />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-muted-foreground">
                            No expenses found.
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedExpenses.length > 0 ? (
                sortedExpenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell className="font-medium">{expense.description}</TableCell>
                  <TableCell>{formatDate(expense.date)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(expense.amount)}</TableCell>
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
                           <DeleteConfirmationDialog 
                             id={expense.id}
                             action={deleteExpense}
                             itemType="expense"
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
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No expenses found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
