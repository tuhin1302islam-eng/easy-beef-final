import type { Member, Payment, Expense } from './definitions';
import { unstable_noStore as noStore } from 'next/cache';

import membersData from '@/data/members.json';
import paymentsData from '@/data/payments.json';
import expensesData from '@/data/expenses.json';

// The 'fs' module was removed as it's not available in the client-side browser environment.
// Data is now imported directly from the JSON files.

export async function getMembers(): Promise<Member[]> {
  noStore();
  return membersData as Member[];
}

export async function getMemberById(id: string): Promise<Member | undefined> {
    noStore();
    const members = await getMembers();
    return members.find(m => m.id === id);
}

export async function getPayments(): Promise<Payment[]> {
  noStore();
  return paymentsData as Payment[];
}

export async function getPaymentsByMemberId(memberId: string): Promise<Payment[]> {
    noStore();
    const payments = await getPayments();
    return payments.filter(p => p.memberId === memberId);
}

export async function getExpenses(): Promise<Expense[]> {
  noStore();
  return expensesData as Expense[];
}

export type MemberSummary = {
    member: Member;
    totalPaid: number;
    lastPayment: Payment | null;
}

export function getMemberSummary(members: Member[], payments: Payment[]): MemberSummary[] {
    noStore();
    return members.map(member => {
        const memberPayments = payments.filter(p => p.memberId === member.id);
        const totalPaid = memberPayments
            .filter(p => p.status === 'Completed')
            .reduce((sum, p) => sum + p.amount, 0);
        
        const lastPayment = memberPayments.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0] || null;

        return {
            member,
            totalPaid,
            lastPayment
        };
    }).sort((a,b) => b.totalPaid - a.totalPaid);
}
