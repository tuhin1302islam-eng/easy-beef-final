'use client';

import Link from 'next/link';
import type { Member } from '@/lib/definitions';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Eye, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { DeleteConfirmationDialog } from '../../components/delete-confirmation-dialog';
import { deleteMember } from '@/lib/actions';
import { EditMemberDialog } from './member-form';
import { useIsMobile } from '@/hooks/use-mobile';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export function MembersTable({ members }: { members: Member[] }) {
  const isMobile = useIsMobile();
  const sortedMembers = [...members].sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime());

  if (isMobile) {
    return (
      <Card>
        <CardHeader>
            <CardTitle>All Members</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4">
                {sortedMembers.map((member) => (
                <div key={member.id} className="border p-4 rounded-lg">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <Avatar>
                                <AvatarImage src={member.imageUrl} alt={member.name} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium">{member.name}</p>
                                <p className="text-xs text-muted-foreground">{member.email}</p>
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
                            <DropdownMenuItem asChild>
                                <Link href={`/admin/members/${member.id}`} className="flex items-center cursor-pointer">
                                <Eye className="mr-2 h-4 w-4" /> View Profile
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <EditMemberDialog member={member} />
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <DeleteConfirmationDialog 
                                id={member.id}
                                action={deleteMember}
                                itemType="member and all associated payments"
                                trigger={
                                    <button className="flex items-center w-full text-destructive cursor-pointer">
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </button>
                                }
                                />
                            </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Role</span>
                            <Badge variant={member.role === 'admin' ? 'default' : 'secondary'} className="capitalize">{member.role}</Badge>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Join Date</span>
                            <span>{formatDate(member.joinDate)}</span>
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Members</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
              {sortedMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                        <Avatar>
                        <AvatarImage src={member.imageUrl} alt={member.name} />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{member.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="truncate">{member.email}</TableCell>
                  <TableCell>
                    <Badge variant={member.role === 'admin' ? 'default' : 'secondary'} className="capitalize">
                      {member.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{formatDate(member.joinDate)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <DropdownMenuItem asChild>
                            <Link href={`/admin/members/${member.id}`} className="flex items-center cursor-pointer">
                              <Eye className="mr-2 h-4 w-4" />
                              View Profile
                            </Link>
                         </DropdownMenuItem>
                         <DropdownMenuItem asChild>
                           <EditMemberDialog member={member} />
                         </DropdownMenuItem>
                         <DropdownMenuSeparator />
                         <DropdownMenuItem asChild>
                           <DeleteConfirmationDialog 
                             id={member.id}
                             action={deleteMember}
                             itemType="member and all associated payments"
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
              ))}
            </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
