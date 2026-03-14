'use server';

import fs from 'fs/promises';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { Member, Payment, Expense } from './definitions';
import { getPaymentsByMemberId as dataGetPaymentsByMemberId, getMembers as dataGetMembers } from './data';

const dataPath = path.join(process.cwd(), 'src', 'data');

async function readData<T>(filename: string): Promise<T[]> {
  const filePath = path.join(dataPath, filename);
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
     if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function writeData<T>(filename: string, data: T[]): Promise<void> {
  const filePath = path.join(dataPath, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// --- Password Verification ---
const ADMIN_PASSWORD = 'tuhin1302';

export async function verifyPassword(password: string): Promise<{success: boolean, message: string}> {
    if (password === ADMIN_PASSWORD) {
        return { success: true, message: "Authentication successful." };
    }
    return { success: false, message: "Incorrect password." };
}

// --- Member Actions ---
const memberSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  role: z.enum(['admin', 'member']),
});

async function handleImageUpload(image: any): Promise<string | undefined> {
  // Check if it's a valid File object and has content
  if (!image || typeof image === 'string' || !('size' in image) || image.size === 0) return undefined;

  try {
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'members');
    await fs.mkdir(uploadsDir, { recursive: true });

    const imageName = `${Date.now()}-${image.name.replace(/\s+/g, '-')}`;
    const imagePath = path.join(uploadsDir, imageName);
    
    await fs.writeFile(imagePath, buffer);
    
    return `/uploads/members/${imageName}`;
  } catch (error) {
    console.error('Image upload failed:', error);
    return undefined;
  }
}

export async function createMember(formData: FormData): Promise<{ success: boolean; message: string }> {
  try {
    const name = formData.get('name')?.toString();
    const email = formData.get('email')?.toString();
    const role = formData.get('role')?.toString() as any;
    const image = formData.get('image');

    if (!name || !email || !role) {
      return { success: false, message: 'Missing required fields.' };
    }

    const validation = memberSchema.safeParse({ name, email, role });
    if (!validation.success) {
      return { success: false, message: 'Invalid member data: ' + validation.error.message };
    }

    const members = await dataGetMembers();
    if (members.some(m => m.email.toLowerCase() === validation.data.email.toLowerCase())) {
      return { success: false, message: 'A member with this email already exists.' };
    }

    const imageUrl = await handleImageUpload(image);
    
    const newMember: Member = {
      id: `member-${Date.now()}`,
      name: validation.data.name,
      email: validation.data.email,
      role: validation.data.role,
      joinDate: new Date().toISOString(),
      imageUrl: imageUrl,
    };

    members.push(newMember);
    await writeData('members.json', members);

    revalidatePath('/admin/members');
    revalidatePath('/admin');
    revalidatePath('/');
    return { success: true, message: 'Member created successfully.' };
  } catch (error) {
    console.error('Create member failed:', error);
    return { success: false, message: 'An unexpected error occurred on the server.' };
  }
}

export async function updateMember(formData: FormData): Promise<{ success: boolean; message: string }> {
  try {
    const id = formData.get('id')?.toString();
    const name = formData.get('name')?.toString();
    const email = formData.get('email')?.toString();
    const role = formData.get('role')?.toString() as any;
    const image = formData.get('image');

    if (!id || !name || !email || !role) {
      return { success: false, message: 'Missing required fields.' };
    }

    const validation = memberSchema.safeParse({ name, email, role });
    if (!validation.success) {
      return { success: false, message: 'Invalid member data.' };
    }
    
    const members = await dataGetMembers();
    const memberIndex = members.findIndex((m) => m.id === id);

    if (memberIndex === -1) {
      return { success: false, message: 'Member not found.' };
    }
    
    let imageUrl: string | undefined = members[memberIndex].imageUrl;
    const newImage = await handleImageUpload(image);
    if (newImage) {
        imageUrl = newImage;
    }

    members[memberIndex] = { 
        ...members[memberIndex], 
        name: validation.data.name,
        email: validation.data.email,
        role: validation.data.role,
        imageUrl: imageUrl
    };
    await writeData('members.json', members);
    
    revalidatePath('/admin/members');
    revalidatePath(`/admin/members/${id}`);
    revalidatePath('/');
    return { success: true, message: 'Member updated successfully.' };
  } catch (error) {
    console.error('Update member failed:', error);
    return { success: false, message: 'An unexpected error occurred on the server.' };
  }
}


export async function deleteMember(id: string): Promise<{ success: boolean; message: string }> {
    if (!id) return { success: false, message: "Invalid ID" };
    
    try {
        const members = await readData<Member>('members.json');
        const memberToDelete = members.find(m => m.id === id);
        const filteredMembers = members.filter(m => m.id !== id);
        if (members.length === filteredMembers.length) {
            return { success: false, message: "Member not found" };
        }
        
        if (memberToDelete?.imageUrl) {
            try {
                const imagePath = path.join(process.cwd(), 'public', memberToDelete.imageUrl);
                await fs.unlink(imagePath);
            } catch (error) {
                // Ignore if file doesn't exist
            }
        }

        await writeData('members.json', filteredMembers);
        
        const payments = await readData<Payment>('payments.json');
        const filteredPayments = payments.filter(p => p.memberId !== id);
        await writeData('payments.json', filteredPayments);

        revalidatePath('/admin/members');
        revalidatePath('/admin');
        revalidatePath('/');
        return { success: true, message: 'Member deleted successfully.' };
    } catch (error) {
        return { success: false, message: 'Failed to delete member.' };
    }
}

// --- Payment Actions ---
const paymentSchema = z.object({
  memberId: z.string(),
  amount: z.coerce.number().positive(),
  paymentMethod: z.enum(['Cash', 'bKash', 'Bank Transfer']),
  status: z.enum(['Completed', 'Pending', 'Failed']),
});

export async function createPayment(data: unknown): Promise<{ success: boolean; message: string }> {
  try {
    const validation = paymentSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, message: 'Invalid payment data.' };
    }

    const payments = await readData<Payment>('payments.json');
    const newPayment: Payment = {
      id: `payment-${Date.now()}`,
      ...validation.data,
      timestamp: new Date().toISOString(),
    };

    payments.push(newPayment);
    await writeData('payments.json', payments);
    
    revalidatePath('/admin');
    revalidatePath('/admin/payments');
    revalidatePath('/');
    return { success: true, message: 'Payment created successfully.' };
  } catch (error) {
    return { success: false, message: 'Failed to create payment.' };
  }
}

const updatePaymentSchema = paymentSchema.extend({
  id: z.string(),
});

export async function updatePayment(data: unknown): Promise<{ success: boolean; message: string }> {
  try {
    const validation = updatePaymentSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, message: 'Invalid payment data.' };
    }

    const { id, ...updateData } = validation.data;
    const payments = await readData<Payment>('payments.json');
    const paymentIndex = payments.findIndex((p) => p.id === id);

    if (paymentIndex === -1) {
      return { success: false, message: 'Payment not found.' };
    }

    payments[paymentIndex] = { ...payments[paymentIndex], ...updateData };
    await writeData('payments.json', payments);

    revalidatePath('/admin');
    revalidatePath('/admin/payments');
    revalidatePath('/');
    revalidatePath(`/admin/members/${payments[paymentIndex].memberId}`);
    return { success: true, message: 'Payment updated successfully.' };
  } catch (error) {
    return { success: false, message: 'Failed to update payment.' };
  }
}

export async function deletePayment(id: string): Promise<{ success: boolean; message: string }> {
    if (!id) return { success: false, message: "Invalid ID" };
    
    try {
      const payments = await readData<Payment>('payments.json');
      const filteredPayments = payments.filter(p => p.id !== id);

      if (payments.length === filteredPayments.length) {
          return { success: false, message: "Payment not found" };
      }
      
      await writeData('payments.json', filteredPayments);
      
      revalidatePath('/admin');
      revalidatePath('/admin/payments');
      revalidatePath('/');
      return { success: true, message: 'Payment deleted successfully.' };
    } catch (error) {
      return { success: false, message: 'Failed to delete payment.' };
    }
}

export async function getPaymentsByMemberId(memberId: string): Promise<Payment[]> {
    return dataGetPaymentsByMemberId(memberId);
}


// --- Expense Actions ---
const expenseSchema = z.object({
  description: z.string().min(3),
  amount: z.coerce.number().positive(),
});

export async function createExpense(data: unknown): Promise<{ success: boolean; message: string }> {
  try {
    const validation = expenseSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, message: 'Invalid expense data.' };
    }

    const expenses = await readData<Expense>('expenses.json');
    const newExpense: Expense = {
      id: `expense-${Date.now()}`,
      ...validation.data,
      date: new Date().toISOString(),
    };

    expenses.push(newExpense);
    await writeData('expenses.json', expenses);

    revalidatePath('/admin/expenses');
    revalidatePath('/admin');
    revalidatePath('/');
    revalidatePath('/expenses');
    return { success: true, message: 'Expense created successfully.' };
  } catch (error) {
    return { success: false, message: 'Failed to create expense.' };
  }
}

export async function deleteExpense(id: string): Promise<{ success: boolean; message: string }> {
    if (!id) return { success: false, message: "Invalid ID" };

    try {
      const expenses = await readData<Expense>('expenses.json');
      const filteredExpenses = expenses.filter(e => e.id !== id);
      if (expenses.length === filteredExpenses.length) {
          return { success: false, message: "Expense not found" };
      }
      await writeData('expenses.json', filteredExpenses);
      
      revalidatePath('/admin/expenses');
      revalidatePath('/admin');
      revalidatePath('/');
      revalidatePath('/expenses');
      return { success: true, message: 'Expense deleted successfully.' };
    } catch (error) {
      return { success: false, message: 'Failed to delete expense.' };
    }
}
