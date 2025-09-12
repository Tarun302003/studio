'use client';

import { useState, useEffect, useCallback } from 'react';
import { Portfolio } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { debounce } from 'lodash';

interface AboutEditorProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
}

export default function AboutEditor({ portfolio, onUpdate }: AboutEditorProps) {
  const [about, setAbout] = useState(portfolio.about);
  
  const debouncedUpdate = useCallback(debounce((newAbout) => {
    onUpdate({ about: newAbout });
  }, 500), [onUpdate]);

  useEffect(() => {
    setAbout(portfolio.about);
  }, [portfolio.about]);

  useEffect(() => {
    if (about !== portfolio.about) {
      debouncedUpdate(about);
    }
    return () => {
      debouncedUpdate.cancel();
    }
  }, [about, portfolio.about, debouncedUpdate]);


  return (
    <AccordionItem value="about">
      <Card>
        <AccordionTrigger className="p-6">
          <h3 className="text-lg font-semibold">About Me</h3>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="space-y-2">
            <Label htmlFor="about">Biography</Label>
            <Textarea
              id="about"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows={5}
              placeholder="Tell your professional story..."
            />
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
