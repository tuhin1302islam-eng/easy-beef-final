'use client';

import { useState, useTransition, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { createMember, updateMember } from '@/lib/actions';
import type { Member } from '@/lib/definitions';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UserPlus, Pencil } from 'lucide-react';
import { ImageUpload } from './image-upload';
import { ScrollArea } from '@/components/ui/scroll-area';

const memberSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  role: z.enum(['admin', 'member']),
});

type MemberFormProps = {
  member?: Member;
  onFormSubmit: () => void;
};

function MemberForm({ member, onFormSubmit }: MemberFormProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const isEditMode = !!member;
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<z.infer<typeof memberSchema>>({
    resolver: zodResolver(memberSchema),
    defaultValues: {
      name: member?.name ?? '',
      email: member?.email ?? '',
      role: member?.role ?? 'member',
    },
  });

  const onSubmit = (values: z.infer<typeof memberSchema>) => {
    const formData = new FormData(formRef.current!);
    const image = formData.get('image') as File | undefined;
    
    startTransition(async () => {
      let result;
      if (isEditMode) {
        formData.append('id', member.id);
        result = await updateMember(formData);
      } else {
        result = await createMember(values, image);
      }

      if (result.success) {
        toast({
          title: 'Success',
          description: `Member ${isEditMode ? 'updated' : 'created'} successfully.`,
        });
        onFormSubmit();
        form.reset();
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };

  const handleCancel = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onFormSubmit();
  }

  return (
      <Form {...form}>
        <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="john.doe@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="member">Member</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormItem>
            <FormLabel>Profile Picture (Optional)</FormLabel>
            <FormControl>
              <ImageUpload name="image" existingImageUrl={member?.imageUrl} />
            </FormControl>
            <FormMessage />
          </FormItem>
          <DialogFooter>
            <Button variant="ghost" type="button" onClick={handleCancel}>Cancel</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Saving...' : 'Save Member'}
            </Button>
          </DialogFooter>
        </form>
      </Form>
  );
}


export function AddMemberDialog() {
    const [open, setOpen] = useState(false);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add Member
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Member</DialogTitle>
                    <DialogDescription>
                        Fill in the details to add a new member to the group.
                    </DialogDescription>
                </DialogHeader>
                <div className="p-4">
                  <MemberForm onFormSubmit={() => setOpen(false)} />
                </div>
            </DialogContent>
        </Dialog>
    )
}

export function EditMemberDialog({ member }: { member: Member }) {
    const [open, setOpen] = useState(false);
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="w-full justify-start p-2 h-auto">
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Member</DialogTitle>
                    <DialogDescription>
                        Update the details for {member.name}.
                    </DialogDescription>
                </DialogHeader>
                <div className="p-4">
                  <MemberForm member={member} onFormSubmit={() => setOpen(false)} />
                </div>
            </DialogContent>
        </Dialog>
    )
}