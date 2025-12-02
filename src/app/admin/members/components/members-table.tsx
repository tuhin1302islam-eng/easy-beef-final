'use client';

import Link from 'next/link';
import type { Member } from '@/lib/definitions';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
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

export function MembersTable({ members }: { members: Member[] }) {
  const isMobile = useIsMobile();
  const sortedMembers = [...members].sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime());

  if (isMobile) {
    return (
      <div className="grid gap-4">
        {sortedMembers.map((member) => (
          <Card key={member.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={member.imageUrl} alt={member.name} />
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base font-medium">{member.name}</CardTitle>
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
            </CardHeader>
            <CardContent className="space-y-2 text-sm pt-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role</span>
                <Badge variant={member.role === 'admin' ? 'default' : 'secondary'} className="capitalize">{member.role}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Join Date</span>
                <span>{formatDate(member.joinDate)}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Members</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="min-w-full">
          <div className="border rounded-md">
            <div className="grid grid-cols-[1fr,1fr,100px,120px,50px] font-medium text-muted-foreground text-sm border-b">
              <div className="p-4">Name</div>
              <div className="p-4">Email</div>
              <div className="p-4">Role</div>
              <div className="p-4">Join Date</div>
              <div className="p-4"><span className="sr-only">Actions</span></div>
            </div>
            <div>
              {sortedMembers.map((member) => (
                <div key={member.id} className="grid grid-cols-[1fr,1fr,100px,120px,50px] items-center border-b last:border-b-0">
                  <div className="p-4 flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={member.imageUrl} alt={member.name} />
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{member.name}</span>
                  </div>
                  <div className="p-4 truncate">{member.email}</div>
                  <div className="p-4">
                    <Badge variant={member.role === 'admin' ? 'default' : 'secondary'} className="capitalize">
                      {member.role}
                    </Badge>
                  </div>
                  <div className="p-4 whitespace-nowrap">{formatDate(member.joinDate)}</div>
                  <div className="p-4">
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
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
