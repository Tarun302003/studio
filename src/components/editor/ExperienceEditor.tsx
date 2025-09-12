'use client';

import { useState, useEffect } from 'react';
import { Portfolio, Experience } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit, Trash2 } from 'lucide-react';

interface ExperienceEditorProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
}

const emptyExperience: Omit<Experience, 'id'> = {
  company: '',
  title: '',
  dates: '',
  responsibilities: '',
};

export default function ExperienceEditor({ portfolio, onUpdate }: ExperienceEditorProps) {
  const [experience, setExperience] = useState<Experience[]>(portfolio.experience || []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentEntry, setCurrentEntry] = useState<Partial<Experience>>(emptyExperience);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setExperience(portfolio.experience || []);
  }, [portfolio.experience]);

  const handleUpdate = (updatedExperience: Experience[]) => {
    setExperience(updatedExperience);
    onUpdate({ experience: updatedExperience });
  };

  const openAddDialog = () => {
    setIsEditing(false);
    setCurrentEntry(emptyExperience);
    setIsDialogOpen(true);
  };

  const openEditDialog = (entry: Experience) => {
    setIsEditing(true);
    setCurrentEntry(entry);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    handleUpdate(experience.filter(exp => exp.id !== id));
  };

  const handleSave = () => {
    if (isEditing) {
      handleUpdate(experience.map(exp => (exp.id === currentEntry.id ? (currentEntry as Experience) : exp)));
    } else {
      const newEntry: Experience = {
        ...currentEntry,
        id: Date.now().toString(),
      } as Experience;
      handleUpdate([...experience, newEntry]);
    }
    setIsDialogOpen(false);
  };

  return (
    <AccordionItem value="experience">
      <Card>
        <AccordionTrigger className="p-6">
          <h3 className="text-lg font-semibold">Experience</h3>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="space-y-4">
            {experience.map(entry => (
              <Card key={entry.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{entry.title}</CardTitle>
                      <CardDescription>{entry.company} • {entry.dates}</CardDescription>
                    </div>
                     <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(entry)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(entry.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{entry.responsibilities}</p>
                </CardContent>
              </Card>
            ))}
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" /> Add Experience
            </Button>
          </div>
        </AccordionContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Experience' : 'Add New Experience'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title</Label>
              <Input id="title" value={currentEntry.title || ''} onChange={e => setCurrentEntry(p => ({ ...p, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" value={currentEntry.company || ''} onChange={e => setCurrentEntry(p => ({ ...p, company: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dates">Dates</Label>
              <Input id="dates" value={currentEntry.dates || ''} onChange={e => setCurrentEntry(p => ({ ...p, dates: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="responsibilities">Responsibilities</Label>
              <Textarea id="responsibilities" value={currentEntry.responsibilities || ''} onChange={e => setCurrentEntry(p => ({ ...p, responsibilities: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccordionItem>
  );
}
