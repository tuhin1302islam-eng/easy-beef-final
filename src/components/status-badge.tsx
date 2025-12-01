import { Badge } from '@/components/ui/badge';

type Status = 'Completed' | 'Pending' | 'Failed';

type StatusBadgeProps = {
  status: Status;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const variant: "default" | "secondary" | "destructive" =
    status === 'Completed'
      ? 'default'
      : status === 'Failed'
      ? 'destructive'
      : 'secondary';

  return <Badge variant={variant}>{status}</Badge>;
}
