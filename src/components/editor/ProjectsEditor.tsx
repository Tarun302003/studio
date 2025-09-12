'use client';

import { useState, useEffect } from 'react';
import { Portfolio, Project } from '@/lib/types';
import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit, Trash2, Sparkles, Loader2 } from 'lucide-react';
import { suggestProjectDetailsAction } from '@/actions/suggest';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

interface ProjectsEditorProps {
  portfolio: Portfolio;
  onUpdate: (data: Partial<Portfolio>) => void;
}

const emptyProject: Omit<Project, 'id'> = {
  title: '',
  description: '',
  technologies: [],
  link: '',
};

export default function ProjectsEditor({ portfolio, onUpdate }: ProjectsEditorProps) {
  const [projects, setProjects] = useState<Project[]>(portfolio.projects || []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project>>(emptyProject);
  const [isEditing, setIsEditing] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setProjects(portfolio.projects || []);
  }, [portfolio.projects]);

  const handleUpdate = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    onUpdate({ projects: updatedProjects });
  };

  const openAddDialog = () => {
    setIsEditing(false);
    setCurrentProject({ ...emptyProject, technologies: [] });
    setAiTopic('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (project: Project) => {
    setIsEditing(true);
    setCurrentProject(project);
    setAiTopic('');
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    handleUpdate(projects.filter(p => p.id !== id));
  };

  const handleSave = () => {
    if (isEditing) {
      handleUpdate(projects.map(p => (p.id === currentProject.id ? (currentProject as Project) : p)));
    } else {
      const newProject: Project = {
        ...currentProject,
        id: Date.now().toString(),
      } as Project;
      handleUpdate([...projects, newProject]);
    }
    setIsDialogOpen(false);
  };

  const handleSuggest = async () => {
    if (!aiTopic) {
      toast({ title: 'Please enter a topic for AI suggestions.', variant: 'destructive' });
      return;
    }
    setIsAiLoading(true);
    try {
      const result = await suggestProjectDetailsAction({ topic: aiTopic });
      if (result) {
        setCurrentProject(prev => ({
          ...prev,
          title: result.title,
          description: result.description,
          technologies: result.technologies,
        }));
        toast({ title: 'AI suggestions applied!', description: 'You can now edit the details.' });
      }
    } catch (error) {
      toast({ title: 'Error getting AI suggestions.', variant: 'destructive' });
    } finally {
      setIsAiLoading(false);
    }
  };
  
  const handleTechChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentProject(prev => ({
        ...prev,
        technologies: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
    }))
  }

  return (
    <AccordionItem value="projects">
      <Card>
        <AccordionTrigger className="p-6">
          <h3 className="text-lg font-semibold">Projects</h3>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="space-y-4">
            {projects.map(project => (
              <Card key={project.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.link}</CardDescription>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(project)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(project.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                   <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => <Badge key={i} variant="secondary">{tech}</Badge>)}
                   </div>
                </CardContent>
              </Card>
            ))}
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" /> Add Project
            </Button>
          </div>
        </AccordionContent>
      </Card>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Project' : 'Add New Project'}</DialogTitle>
            <DialogDescription>
              Fill in the details for your project. You can also use AI to get suggestions.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Card className="bg-muted/50">
                <CardContent className="pt-6">
                     <div className="flex flex-col sm:flex-row gap-2">
                        <Input
                            placeholder="e.g., 'A modern e-commerce site'"
                            value={aiTopic}
                            onChange={(e) => setAiTopic(e.target.value)}
                        />
                        <Button onClick={handleSuggest} disabled={isAiLoading} className="w-full sm:w-auto">
                            {isAiLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                            Suggest with AI
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" value={currentProject.title || ''} onChange={e => setCurrentProject(p => ({...p, title: e.target.value}))} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" value={currentProject.description || ''} onChange={e => setCurrentProject(p => ({...p, description: e.target.value}))} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="technologies">Technologies (comma-separated)</Label>
                    <Input id="technologies" value={currentProject.technologies?.join(', ') || ''} onChange={handleTechChange} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="link">Link</Label>
                    <Input id="link" value={currentProject.link || ''} onChange={e => setCurrentProject(p => ({...p, link: e.target.value}))} />
                </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccordionItem>
  );
}
