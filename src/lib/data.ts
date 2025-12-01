import fs from 'fs/promises';
import path from 'path';
import type { Member, Payment, Expense } from './definitions';
import { unstable_noStore as noStore } from 'next/cache';

const dataPath = path.join(process.cwd(), 'src', 'data');

async function readJSON<T>(filename: string): Promise<T[]> {
  noStore();
  const filePath = path.join(dataPath, filename);
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T[];
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      console.warn(`Data file not found: ${filename}. Returning empty array.`);
      return [];
    }
    console.error(`Error reading data from ${filename}:`, error);
    throw new Error(`Could not read data from ${filename}.`);
  }
}

export async function getMembers(): Promise<Member[]> {
  return readJSON<Member>('members.json');
}

export async function getMemberById(id: string): Promise<Member | undefined> {
    const members = await getMembers();
    return members.find(m => m.id === id);
}

export async function getPayments(): Promise<Payment[]> {
  return readJSON<Payment>('payments.json');
}

export async function getPaymentsByMemberId(memberId: string): Promise<Payment[]> {
    const payments = await getPayments();
    return payments.filter(p => p.memberId === memberId);
}

export async function getExpenses(): Promise<Expense[]> {
  return readJSON<Expense>('expenses.json');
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
