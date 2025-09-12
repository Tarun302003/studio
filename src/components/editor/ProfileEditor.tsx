'use client';

import { useState, useEffect, useCallback } from 'react';
import { Portfolio } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { debounce } from 'lodash';

interface ProfileEditorProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
}

export default function ProfileEditor({ portfolio, onUpdate }: ProfileEditorProps) {
  const [profile, setProfile] = useState(portfolio.profile);
  const { toast } = useToast();
  
  const debouncedUpdate = useCallback(debounce((newProfile) => {
    onUpdate({ profile: newProfile });
  }, 500), [onUpdate]);
  
  useEffect(() => {
    setProfile(portfolio.profile);
  }, [portfolio.profile]);

  useEffect(() => {
    if (JSON.stringify(profile) !== JSON.stringify(portfolio.profile)) {
      debouncedUpdate(profile);
    }
    return () => {
      debouncedUpdate.cancel();
    }
  }, [profile, portfolio.profile, debouncedUpdate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = () => {
    toast({
        title: "Feature not available",
        description: "Image upload functionality will be implemented in a future version.",
        variant: "default",
    })
  }

  return (
    <AccordionItem value="profile">
      <Card>
        <AccordionTrigger className="p-6">
          <h3 className="text-lg font-semibold">Profile Header</h3>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={profile.photoUrl} alt={profile.name} data-ai-hint="professional portrait" />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <Button variant="outline" onClick={handleImageUpload}>
                <Upload className="mr-2 h-4 w-4" />
                Upload Photo
              </Button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" value={profile.name} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title">Professional Title</Label>
              <Input id="title" name="title" value={profile.title} onChange={handleChange} />
            </div>
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
