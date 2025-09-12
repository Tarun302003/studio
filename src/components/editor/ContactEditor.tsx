'use client';

import { useState, useEffect, useCallback } from 'react';
import { Portfolio } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { debounce } from 'lodash';

interface ContactEditorProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
}

export default function ContactEditor({ portfolio, onUpdate }: ContactEditorProps) {
  const [contact, setContact] = useState(portfolio.contact);
  
  const debouncedUpdate = useCallback(debounce((newContact) => {
    onUpdate({ contact: newContact });
  }, 500), [onUpdate]);
  
  useEffect(() => {
    setContact(portfolio.contact);
  }, [portfolio.contact]);

  useEffect(() => {
    if (JSON.stringify(contact) !== JSON.stringify(portfolio.contact)) {
      debouncedUpdate(contact);
    }
    return () => debouncedUpdate.cancel();
  }, [contact, portfolio.contact, debouncedUpdate]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContact(prev => ({ ...prev, [name]: value }));
  };

  return (
    <AccordionItem value="contact">
      <Card>
        <AccordionTrigger className="p-6">
          <h3 className="text-lg font-semibold">Contact & Socials</h3>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" value={contact.email} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn URL</Label>
              <Input id="linkedin" name="linkedin" value={contact.linkedin} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="github">GitHub URL</Label>
              <Input id="github" name="github" value={contact.github} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="twitter">X / Twitter URL</Label>
              <Input id="twitter" name="twitter" value={contact.twitter} onChange={handleChange} />
            </div>
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
