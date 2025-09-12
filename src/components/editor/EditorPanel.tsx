'use client';

import { Portfolio } from '@/lib/types';
import { Accordion } from '@/components/ui/accordion';
import ProfileEditor from './ProfileEditor';
import AboutEditor from './AboutEditor';
import SkillsEditor from './SkillsEditor';
import ProjectsEditor from './ProjectsEditor';
import ExperienceEditor from './ExperienceEditor';
import ContactEditor from './ContactEditor';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface EditorPanelProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
  userId: string;
}

export default function EditorPanel({ portfolio, onUpdate, userId }: EditorPanelProps) {
  return (
    <div className="space-y-6 p-4 md:p-0">
      <Card>
          <CardHeader>
              <CardTitle className="text-2xl">Portfolio Editor</CardTitle>
              <CardDescription>
                  Your changes are saved automatically in real-time. User ID: <span className="font-mono text-primary">{userId}</span>
              </CardDescription>
          </CardHeader>
      </Card>
      <Accordion type="multiple" defaultValue={['profile', 'about', 'skills', 'projects', 'experience', 'contact']} className="w-full space-y-4">
        <ProfileEditor portfolio={portfolio} onUpdate={onUpdate} />
        <AboutEditor portfolio={portfolio} onUpdate={onUpdate} />
        <SkillsEditor portfolio={portfolio} onUpdate={onUpdate} />
        <ProjectsEditor portfolio={portfolio} onUpdate={onUpdate} />
        <ExperienceEditor portfolio={portfolio} onUpdate={onUpdate} />
        <ContactEditor portfolio={portfolio} onUpdate={onUpdate} />
      </Accordion>
    </div>
  );
}
