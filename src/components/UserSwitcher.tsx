'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Users } from 'lucide-react';

interface UserSwitcherProps {
  currentUserId: string;
  onUserChange: (userId: string) => void;
}

export default function UserSwitcher({ currentUserId, onUserChange }: UserSwitcherProps) {
  return (
    <Select value={currentUserId} onValueChange={onUserChange}>
      <SelectTrigger className="w-auto gap-2">
        <Users className="h-4 w-4 text-muted-foreground" />
        <SelectValue placeholder="Select user" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="user1">User 1</SelectItem>
        <SelectItem value="user2">User 2</SelectItem>
      </SelectContent>
    </Select>
  );
}
