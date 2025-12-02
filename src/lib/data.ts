import fs from 'fs/promises';
import path from 'path';
import type { Member, Payment, Expense } from './definitions';
import { unstable_noStore as noStore } from 'next/cache';

const dataPath = path.join(process.cwd(), 'src/data');

async function readData<T>(filename: string): Promise<T[]> {
  noStore();
  try {
    const filePath = path.join(dataPath, filename);
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      // If the file doesn't exist, return an empty array.
      return [];
    }
    console.error(`Error reading ${filename}:`, error);
    throw error;
  }
}

export async function getMembers(): Promise<Member[]> {
  return readData<Member>('members.json');
}

export async function getMemberById(id: string): Promise<Member | undefined> {
    const members = await getMembers();
    return members.find(m => m.id === id);
}

export async function getPayments(): Promise<Payment[]> {
  return readData<Payment>('payments.json');
}

export async function getPaymentsByMemberId(memberId: string): Promise<Payment[]> {
    const payments = await getPayments();
    return payments.filter(p => p.memberId === memberId);
}

export async function getExpenses(): Promise<Expense[]> {
  return readData<Expense>('expenses.json');
}

export type MemberSummary = {
    member: Member;
    totalPaid: number;
    lastPayment: Payment | null;
}

export async function getMemberSummary(members: Member[], payments: Payment[]): Promise<MemberSummary[]> {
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
