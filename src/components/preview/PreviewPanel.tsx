'use client';

import { Portfolio } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Github, Linkedin, Twitter, Mail, ExternalLink } from 'lucide-react';

interface PreviewPanelProps {
  portfolio: Portfolio;
}

export default function PreviewPanel({ portfolio }: PreviewPanelProps) {
  const { profile, about, skills, projects, experience, contact } = portfolio;

  return (
    <Card className="w-full h-full overflow-auto border-primary/20 shadow-lg shadow-primary/10">
      <CardContent className="p-6 md:p-8">
        <div className="space-y-12">
          {/* Header */}
          <header className="flex flex-col items-center text-center space-y-4">
            <Avatar className="h-32 w-32 border-4 border-primary">
              <AvatarImage src={profile.photoUrl} alt={profile.name} data-ai-hint="professional portrait" />
              <AvatarFallback className="text-4xl">{profile.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold text-foreground">{profile.name}</h1>
              <p className="text-xl text-primary font-medium">{profile.title}</p>
            </div>
            <div className="flex space-x-4 pt-2">
                {contact.email && <a href={`mailto:${contact.email}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Mail /></a>}
                {contact.github && <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Github /></a>}
                {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Linkedin /></a>}
                {contact.twitter && <a href={contact.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Twitter /></a>}
            </div>
          </header>

          {/* About Me */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 border-b pb-2 border-primary/20">About Me</h2>
            <p className="text-muted-foreground whitespace-pre-wrap">{about}</p>
          </section>

          <Separator />
          
          {/* Skills */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {skills.map(skill => (
                <div key={skill.id}>
                  <div className="flex justify-between mb-1">
                    <span className="text-base font-medium text-foreground">{skill.name}</span>
                    <span className="text-sm font-medium text-primary">{skill.proficiency}%</span>
                  </div>
                  <Progress value={skill.proficiency} className="h-2" />
                </div>
              ))}
            </div>
          </section>
          
          <Separator />

          {/* Projects */}
          <section>
            <h2 className="text-2xl font-semibold mb-6">Projects</h2>
            <div className="space-y-6">
              {projects.map(project => (
                <Card key={project.id} className="bg-secondary/50 border-border">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      {project.link && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <Badge key={tech} variant="outline">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <Separator />

          {/* Experience */}
          <section>
            <h2 className="text-2xl font-semibold mb-8">Experience</h2>
            <div className="relative border-l-2 border-primary/30 pl-6 space-y-10">
              {experience.map(exp => (
                 <div key={exp.id} className="relative">
                   <div className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-primary" />
                   <p className="text-sm text-muted-foreground">{exp.dates}</p>
                   <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                   <h4 className="text-md text-primary">{exp.company}</h4>
                   <p className="mt-2 text-sm text-muted-foreground whitespace-pre-wrap">{exp.responsibilities}</p>
                 </div>
              ))}
            </div>
          </section>
        </div>
      </CardContent>
    </Card>
  );
}
