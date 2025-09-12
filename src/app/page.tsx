"use client";

import { useState } from 'react';
import { usePortfolio } from '@/hooks/use-portfolio';
import EditorPanel from '@/components/editor/EditorPanel';
import PreviewPanel from '@/components/preview/PreviewPanel';
import { Skeleton } from '@/components/ui/skeleton';
import UserSwitcher from '@/components/UserSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PanelLeft, Eye, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [userId, setUserId] = useState('user1');
  const { portfolio, loading, updatePortfolio } = usePortfolio(userId);
  const [mobileView, setMobileView] = useState('editor'); // 'editor' or 'preview'
  const { toast } = useToast();

  const handleUpdate = (data: any) => {
    updatePortfolio(data);
  };

  const handleSendPreview = () => {
    // In a real app, you'd generate a unique preview link.
    // For this prototype, we'll just copy the current URL and show a toast.
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Preview Link Copied!",
      description: "A shareable link to your portfolio has been copied to your clipboard.",
    });
  };

  const MainContent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 p-4 h-full">
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <Skeleton className="h-full w-full" />
          </div>
        </div>
      );
    }

    return (
      <>
        {/* Mobile View */}
        <div className="md:hidden">
          {mobileView === 'editor' ? (
            <EditorPanel portfolio={portfolio} onUpdate={handleUpdate} userId={userId} />
          ) : (
            <div className="p-4">
              <PreviewPanel portfolio={portfolio} />
            </div>
          )}
        </div>

        {/* Desktop View */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-8 p-4 lg:p-6 h-full items-start">
          <div className="md:col-span-7 lg:col-span-7">
            <EditorPanel portfolio={portfolio} onUpdate={handleUpdate} userId={userId} />
          </div>
          <div className="md:col-span-5 lg:col-span-5 sticky top-6">
            <PreviewPanel portfolio={portfolio} />
          </div>
        </div>
      </>
    );
  };
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 hidden md:flex">
            <a className="mr-6 flex items-center space-x-2" href="/">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6"><rect width="256" height="256" fill="none"></rect><path d="M148,216a20,20,0,0,1-20,20,52,52,0,0,1-52-52,24,24,0,0,1,24-24,20,20,0,0,1,20,20,24,24,0,0,1-24,24,12,12,0,0,0,12,12,20,20,0,0,1,20,20,20,20,0,0,1,20-20,12,12,0,0,0,12-12,24,24,0,0,1,24-24,20,20,0,0,1,20,20,52,52,0,0,1-52,52,20,20,0,0,1-20-20Z" fill="currentColor"></path><path d="M228,84a52,52,0,0,0-52-52,20,20,0,0,0-20,20,12,12,0,0,1-12,12,24,24,0,0,0-24,24,20,20,0,0,0,20,20,24,24,0,0,0,24-24,52,52,0,0,0,52-52,20,20,0,0,0,20-20,12,12,0,0,1,12-12,24,24,0,0,0,24-24,20,20,0,0,0-20-20Z" fill="currentColor" opacity="0.6"></path></svg>
              <span className="hidden font-bold sm:inline-block">Portfoliogen</span>
            </a>
          </div>
          
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileView('editor')}
              className={mobileView === 'editor' ? 'bg-accent' : ''}
            >
              <PanelLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileView('preview')}
              className={mobileView === 'preview' ? 'bg-accent' : ''}
            >
              <Eye className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="flex flex-1 items-center justify-end space-x-2">
            <UserSwitcher currentUserId={userId} onUserChange={setUserId} />
            <Button variant="outline" size="sm" onClick={handleSendPreview}>
              <Send className="h-4 w-4 mr-2" />
              Send Preview
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1">
        <MainContent />
      </main>
    </div>
  );
}
