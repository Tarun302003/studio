'use client';

import { useState, useEffect } from 'react';
import { Portfolio, Skill } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Plus, Trash2 } from 'lucide-react';

interface SkillsEditorProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
}

export default function SkillsEditor({ portfolio, onUpdate }: SkillsEditorProps) {
  const [skills, setSkills] = useState<Skill[]>(portfolio.skills || []);
  const [newSkillName, setNewSkillName] = useState('');

  useEffect(() => {
    setSkills(portfolio.skills || []);
  }, [portfolio.skills]);

  const handleUpdate = (updatedSkills: Skill[]) => {
    setSkills(updatedSkills);
    onUpdate({ skills: updatedSkills });
  };

  const addSkill = () => {
    if (newSkillName.trim() === '') return;
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: newSkillName.trim(),
      proficiency: 75,
    };
    handleUpdate([...skills, newSkill]);
    setNewSkillName('');
  };

  const deleteSkill = (id: string) => {
    handleUpdate(skills.filter(skill => skill.id !== id));
  };

  const updateSkill = (id: string, updatedProp: Partial<Skill>) => {
    handleUpdate(skills.map(skill => (skill.id === id ? { ...skill, ...updatedProp } : skill)));
  };

  return (
    <AccordionItem value="skills">
      <Card>
        <AccordionTrigger className="p-6">
          <h3 className="text-lg font-semibold">Skills</h3>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="space-y-4">
            {skills.map(skill => (
              <div key={skill.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <Input
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                    className="text-md font-medium border-0 focus-visible:ring-0 px-0"
                  />
                  <Button variant="ghost" size="icon" onClick={() => deleteSkill(skill.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[skill.proficiency]}
                    onValueChange={(value) => updateSkill(skill.id, { proficiency: value[0] })}
                    max={100}
                    step={5}
                  />
                  <span className="font-mono text-sm w-12 text-right">{skill. proficiency}%</span>
                </div>
              </div>
            ))}
            <div className="flex gap-2">
              <Input
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="New skill name"
                onKeyDown={(e) => e.key === 'Enter' && addSkill()}
              />
              <Button onClick={addSkill}>
                <Plus className="mr-2 h-4 w-4" /> Add Skill
              </Button>
            </div>
          </div>
        </AccordionContent>
      </Card>
    </AccordionItem>
  );
}
