export type Member = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  joinDate: string;
  imageUrl?: string;
};

export type Payment = {
  id: string;
  memberId: string;
  amount: number;
  timestamp: string;
  paymentMethod: 'Cash' | 'bKash' | 'Bank Transfer';
  status: 'Completed' | 'Pending' | 'Failed';
};

export type Expense = {
  id: string;
  description: string;
  amount: number;
  date: string;
};
