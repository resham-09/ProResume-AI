
'use client';

import React, { useState, useId } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import { FileText, Layers, Mail, Wand2, Settings2, Download, PlusCircle, Trash2, Edit3, GripVertical, Eye, Palette, Brain, Sparkles, Info, Phone, Linkedin, Globe, MapPin, Briefcase, GraduationCap, Lightbulb } from 'lucide-react';
import { ResumeData, ResumeSection, ResumeEntry, SectionType, initialResumeData } from '@/types/resume';
import { SortableSectionItem } from '@/components/sortable-section-item';
import { SortableEntryItem } from '@/components/sortable-entry-item';

import { optimizeResumeForAts, AtsOptimizationOutput } from '@/ai/flows/ats-optimization';
import { getContentSuggestions, ContentSuggestionsOutput } from '@/ai/flows/content-suggestions';
import { Badge } from './ui/badge';
import { useToast } from '@/hooks/use-toast';


export function ResumeBuilderClient() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(resumeData.sections.length > 0 ? resumeData.sections[0].id : null);
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(true);
  
  const [atsModalOpen, setAtsModalOpen] = useState(false);
  const [atsResult, setAtsResult] = useState<AtsOptimizationOutput | null>(null);
  const [atsLoading, setAtsLoading] = useState(false);

  const [suggestionsModalOpen, setSuggestionsModalOpen] = useState(false);
  const [suggestionsResult, setSuggestionsResult] = useState<ContentSuggestionsOutput | null>(null);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [suggestionTarget, setSuggestionTarget] = useState<{sectionType: string, existingContent: string} | null>(null);
  const [jobDescriptionForSuggestions, setJobDescriptionForSuggestions] = useState<string>('');
  const { toast } = useToast();

  const dndId = useId();


  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleSectionDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setResumeData((prev) => {
        const oldIndex = prev.sections.findIndex((s) => s.id === active.id);
        const newIndex = prev.sections.findIndex((s) => s.id === over.id);
        return { ...prev, sections: arrayMove(prev.sections, oldIndex, newIndex) };
      });
    }
  };

  const handleEntryDragEnd = (sectionId: string, event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setResumeData((prev) => {
        const sectionIndex = prev.sections.findIndex(s => s.id === sectionId);
        if (sectionIndex === -1) return prev;

        const newSections = [...prev.sections];
        const section = newSections[sectionIndex];
        
        const oldEntryIndex = section.entries.findIndex(e => e.id === active.id);
        const newEntryIndex = section.entries.findIndex(e => e.id === over.id);
        
        section.entries = arrayMove(section.entries, oldEntryIndex, newEntryIndex);
        return { ...prev, sections: newSections };
      });
    }
  };

  const handleProfileChange = (field: keyof ResumeData['profile'], value: string) => {
    setResumeData(prev => ({ ...prev, profile: { ...prev.profile, [field]: value } }));
  };

  const handleSectionChange = (sectionId: string, field: keyof ResumeSection, value: string) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === sectionId ? { ...s, [field]: value } : s)
    }));
  };
  
  const handleEntryChange = (sectionId: string, entryId: string, field: keyof ResumeEntry, value: string) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(s => {
        if (s.id === sectionId) {
          return {
            ...s,
            entries: s.entries.map(e => e.id === entryId ? { ...e, [field]: value } : e)
          };
        }
        return s;
      })
    }));
  };

  const addSection = () => {
    const newSection: ResumeSection = {
      id: `section-${Date.now()}`,
      title: 'New Section',
      type: 'custom',
      entries: [],
    };
    setResumeData(prev => ({ ...prev, sections: [...prev.sections, newSection] }));
    setSelectedSectionId(newSection.id);
    setSelectedEntryId(null);
    setIsEditingProfile(false);
  };

  const deleteSection = (sectionId: string) => {
    setResumeData(prev => ({ ...prev, sections: prev.sections.filter(s => s.id !== sectionId) }));
    if (selectedSectionId === sectionId) {
      setSelectedSectionId(null);
      setSelectedEntryId(null);
    }
  };

  const addEntry = (sectionId: string) => {
    const newEntry: ResumeEntry = {
      id: `entry-${Date.now()}`,
      title: 'New Entry',
      description: '',
    };
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(s => {
        if (s.id === sectionId) {
          return { ...s, entries: [...s.entries, newEntry] };
        }
        return s;
      })
    }));
    setSelectedEntryId(newEntry.id);
  };

  const deleteEntry = (sectionId: string, entryId: string) => {
    setResumeData(prev => ({
      ...prev,
      sections: prev.sections.map(s => {
        if (s.id === sectionId) {
          return { ...s, entries: s.entries.filter(e => e.id !== entryId) };
        }
        return s;
      })
    }));
    if (selectedEntryId === entryId) {
      setSelectedEntryId(null);
    }
  };

  const selectedSection = resumeData.sections.find(s => s.id === selectedSectionId);
  const selectedEntry = selectedSection?.entries.find(e => e.id === selectedEntryId);

  const generateResumeText = () => {
    let text = `Name: ${resumeData.profile.fullName}\nEmail: ${resumeData.profile.email}\nPhone: ${resumeData.profile.phone}\nLinkedIn: ${resumeData.profile.linkedin}\nWebsite: ${resumeData.profile.website}\nAddress: ${resumeData.profile.address}\n\n`;
    resumeData.sections.forEach(section => {
      text += `--- ${section.title.toUpperCase()} ---\n`;
      if (section.type === 'summary' && section.content) {
        text += `${section.content}\n`;
      } else {
        section.entries.forEach(entry => {
          text += `${entry.title || ''}${entry.subtitle ? ` - ${entry.subtitle}` : ''}\n`;
          if (entry.location) text += `${entry.location}\n`;
          if (entry.startDate || entry.endDate) text += `${entry.startDate || ''} - ${entry.endDate || ''}\n`;
          if (entry.description) text += `${entry.description}\n`;
          text += '\n';
        });
      }
      text += '\n';
    });
    return text;
  };
  
  const handleAtsCheck = async () => {
    setAtsLoading(true);
    setAtsResult(null);
    setAtsModalOpen(true);
    try {
      const resumeText = generateResumeText();
      const result = await optimizeResumeForAts({ resumeText });
      setAtsResult(result);
    } catch (error) {
      console.error("ATS Optimization Error:", error);
      toast({ variant: "destructive", title: "ATS Check Error", description: "Could not connect to AI service." });
      setAtsResult({ optimizedResume: "Error fetching suggestions.", suggestions: ["Could not connect to AI service."] });
    } finally {
      setAtsLoading(false);
    }
  };

  const handleContentSuggestions = async (sectionType: string, existingContent: string) => {
    setSuggestionsLoading(true);
    setSuggestionsResult(null);
    setSuggestionTarget({sectionType, existingContent});
    setSuggestionsModalOpen(true);
    try {
      const result = await getContentSuggestions({ 
        sectionType, 
        existingContent, 
        jobDescription: jobDescriptionForSuggestions 
      });
      setSuggestionsResult(result);
    } catch (error) {
      console.error("Content Suggestion Error:", error);
      toast({ variant: "destructive", title: "AI Suggestion Error", description: "Could not connect to AI service." });
      setSuggestionsResult({ suggestions: ["Error fetching suggestions."], actionVerbs: [], keywords: [] });
    } finally {
      setSuggestionsLoading(false);
    }
  };


  const exportResume = (format: 'pdf' | 'docx' | 'txt') => {
    if (format === 'txt') {
      const resumeText = generateResumeText();
      const filename = `${resumeData.metadata.title.replace(/\s+/g, '_') || 'resume'}.txt`;
      const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast({ title: "Download Successful", description: `Resume downloaded as ${filename}.`});
    } else {
       toast({ variant: "default", title: "Coming Soon!", description: `${format.toUpperCase()} export is planned for a future update.` });
    }
  };

  const renderSectionIcon = (sectionType: SectionType | string) => {
    switch(sectionType) {
      case 'experience': return <Briefcase className="w-4 h-4 mr-2" />;
      case 'education': return <GraduationCap className="w-4 h-4 mr-2" />;
      case 'skills': return <Lightbulb className="w-4 h-4 mr-2" />;
      case 'projects': return <Layers className="w-4 h-4 mr-2" />;
      default: return <FileText className="w-4 h-4 mr-2" />;
    }
  };


  return (
    <DndContext id={dndId} sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleSectionDragEnd}>
    <TooltipProvider>
      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
        {/* Left Panel: Sections & Tools */}
        <Card className="w-full lg:w-1/3 shadow-xl flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><FileText /> Resume Structure</CardTitle>
            <CardDescription>Organize and manage your resume sections.</CardDescription>
          </CardHeader>
          <Separator />
          <CardContent className="py-4 flex-grow flex flex-col gap-4">
            <Button variant="outline" onClick={() => { setIsEditingProfile(true); setSelectedSectionId(null); setSelectedEntryId(null); }} className="w-full justify-start gap-2">
              <Edit3 className="h-4 w-4" /> Edit Profile
            </Button>
            <ScrollArea className="flex-grow pr-3">
              <SortableContext items={resumeData.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
                {resumeData.sections.map((section) => (
                  <SortableSectionItem key={section.id} id={section.id} 
                    onClick={() => { setSelectedSectionId(section.id); setSelectedEntryId(null); setIsEditingProfile(false); }}
                    onDelete={() => deleteSection(section.id)}
                    title={section.title}
                    isActive={selectedSectionId === section.id && !isEditingProfile}
                  />
                ))}
              </SortableContext>
            </ScrollArea>
            <Button onClick={addSection} className="w-full gap-2">
              <PlusCircle className="h-4 w-4" /> Add Section
            </Button>
          </CardContent>
          <Separator />
           <CardHeader className="pt-4 pb-2">
             <CardTitle className="font-headline text-lg flex items-center gap-2"><Wand2 /> AI & Export Tools</CardTitle>
           </CardHeader>
          <CardContent className="pt-2 pb-4 flex flex-col gap-3">
             <div>
                <Label htmlFor="jobDescriptionForSuggestions" className="text-xs font-medium">Optional: Job Description for Tailored AI Suggestions</Label>
                <Textarea 
                    id="jobDescriptionForSuggestions"
                    value={jobDescriptionForSuggestions}
                    onChange={(e) => setJobDescriptionForSuggestions(e.target.value)}
                    placeholder="Paste job description here to get more relevant AI suggestions for your resume sections..."
                    rows={3}
                    className="mt-1 text-xs"
                />
            </div>
             <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full justify-start gap-2"><Palette className="h-4 w-4 text-accent" />Choose Template</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Template Library</DialogTitle></DialogHeader>
                  <p className="py-4">Template selection will be available here. For now, a default professional template is used. More templates and customization options are coming soon!</p>
                  <img data-ai-hint="resume template" src="https://placehold.co/400x550.png" alt="Template preview" className="rounded-md border"/>
                   <DialogFooter><Button onClick={() => toast({title: "Noted!", description: "Template feature is under active development."})}>Okay</Button></DialogFooter>
                </DialogContent>
              </Dialog>
            <Button variant="outline" onClick={handleAtsCheck} className="w-full justify-start gap-2" disabled={atsLoading}>
              <Brain className="h-4 w-4 text-primary" /> {atsLoading ? "Checking ATS..." : "ATS Optimization Check"}
            </Button>
            <Button variant="outline" onClick={() => handleContentSuggestions(selectedSection?.type || 'general', selectedSection?.content || selectedEntry?.description || '')} className="w-full justify-start gap-2" disabled={suggestionsLoading}>
              <Sparkles className="h-4 w-4 text-yellow-500" /> {suggestionsLoading ? "Getting Suggestions..." : "AI Content Suggestions"}
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="default" className="w-full justify-start gap-2"><Download className="h-4 w-4" /> Export Resume</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Export Options</DialogTitle></DialogHeader>
                 <DialogDescription>Select your desired export format.</DialogDescription>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
                  <Button onClick={() => exportResume('txt')} className="w-full">TXT</Button>
                  <Button onClick={() => exportResume('pdf')} className="w-full" variant="outline">PDF (Soon)</Button>
                  <Button onClick={() => exportResume('docx')} className="w-full" variant="outline">DOCX (Soon)</Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Center Panel: Editor */}
        <Card className="w-full lg:w-1/3 shadow-xl flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Edit3 /> Editor</CardTitle>
            <CardDescription>
              {isEditingProfile ? "Edit your personal information." : selectedSection ? `Editing: ${selectedSection.title}` : "Select a section or profile to edit."}
            </CardDescription>
          </CardHeader>
          <Separator/>
          <ScrollArea className="flex-grow">
          <CardContent className="p-6 space-y-6">
            {isEditingProfile && resumeData.profile && (
              <div className="space-y-4">
                <div><Label htmlFor="fullName">Full Name</Label><Input id="fullName" value={resumeData.profile.fullName} onChange={e => handleProfileChange('fullName', e.target.value)} /></div>
                <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={resumeData.profile.email} onChange={e => handleProfileChange('email', e.target.value)} /></div>
                <div><Label htmlFor="phone">Phone</Label><Input id="phone" value={resumeData.profile.phone} onChange={e => handleProfileChange('phone', e.target.value)} /></div>
                <div><Label htmlFor="linkedin">LinkedIn Profile URL</Label><Input id="linkedin" value={resumeData.profile.linkedin} onChange={e => handleProfileChange('linkedin', e.target.value)} /></div>
                <div><Label htmlFor="website">Portfolio/Website URL</Label><Input id="website" value={resumeData.profile.website} onChange={e => handleProfileChange('website', e.target.value)} /></div>
                <div><Label htmlFor="address">Address</Label><Input id="address" value={resumeData.profile.address} onChange={e => handleProfileChange('address', e.target.value)} /></div>
              </div>
            )}
            {selectedSection && !isEditingProfile && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor={`sectionTitle-${selectedSection.id}`}>Section Title</Label>
                  <Input id={`sectionTitle-${selectedSection.id}`} value={selectedSection.title} onChange={e => handleSectionChange(selectedSection.id, 'title', e.target.value)} />
                </div>
                {selectedSection.type === 'summary' && (
                  <div>
                    <Label htmlFor={`sectionContent-${selectedSection.id}`}>Content</Label>
                    <Textarea id={`sectionContent-${selectedSection.id}`} value={selectedSection.content || ''} onChange={e => handleSectionChange(selectedSection.id, 'content', e.target.value)} rows={10} />
                     <Button variant="outline" size="sm" onClick={() => handleContentSuggestions(selectedSection.type, selectedSection.content || '')} className="mt-2" disabled={suggestionsLoading}>
                        <Sparkles className="h-4 w-4 mr-2 text-yellow-500" /> {suggestionsLoading ? "Loading..." : "Get AI Suggestions"}
                      </Button>
                  </div>
                )}
                {(selectedSection.type !== 'summary' && selectedSection.type !== 'profile') && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-md">Entries:</h4>
                    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={(e) => handleEntryDragEnd(selectedSection.id, e)}>
                      <SortableContext items={selectedSection.entries.map(entry => entry.id)} strategy={verticalListSortingStrategy}>
                        {selectedSection.entries.map(entry => (
                          <SortableEntryItem 
                            key={entry.id} 
                            id={entry.id} 
                            title={entry.title || 'Untitled Entry'} 
                            isActive={selectedEntryId === entry.id}
                            onClick={() => setSelectedEntryId(entry.id)}
                            onDelete={() => deleteEntry(selectedSection.id, entry.id)}
                          />
                        ))}
                      </SortableContext>
                    </DndContext>
                    <Button variant="outline" size="sm" onClick={() => addEntry(selectedSection.id)} className="w-full gap-1">
                      <PlusCircle className="h-3 w-3" /> Add Entry
                    </Button>
                  </div>
                )}
                {selectedEntry && (selectedSection.type !== 'summary' && selectedSection.type !== 'profile') && (
                  <Card className="p-4 bg-secondary/50 mt-4">
                    <h5 className="font-semibold mb-3">Edit Entry: {selectedEntry.title}</h5>
                    <div className="space-y-3">
                      <div><Label htmlFor={`entryTitle-${selectedEntry.id}`}>Title</Label><Input id={`entryTitle-${selectedEntry.id}`} value={selectedEntry.title || ''} onChange={e => handleEntryChange(selectedSection.id, selectedEntry.id, 'title', e.target.value)} /></div>
                      { (selectedSection.type === 'experience' || selectedSection.type === 'education' || selectedSection.type === 'projects' || selectedSection.type === 'custom') && 
                        <div><Label htmlFor={`entrySubtitle-${selectedEntry.id}`}>Subtitle (Company/School/etc.)</Label><Input id={`entrySubtitle-${selectedEntry.id}`} value={selectedEntry.subtitle || ''} onChange={e => handleEntryChange(selectedSection.id, selectedEntry.id, 'subtitle', e.target.value)} /></div>
                      }
                      { (selectedSection.type === 'experience' || selectedSection.type === 'education' || selectedSection.type === 'projects' || selectedSection.type === 'custom') && 
                        <div><Label htmlFor={`entryLocation-${selectedEntry.id}`}>Location</Label><Input id={`entryLocation-${selectedEntry.id}`} value={selectedEntry.location || ''} onChange={e => handleEntryChange(selectedSection.id, selectedEntry.id, 'location', e.target.value)} /></div>
                      }
                      { (selectedSection.type === 'experience' || selectedSection.type === 'education' || selectedSection.type === 'projects' || selectedSection.type === 'custom') && 
                        <div className="grid grid-cols-2 gap-3">
                          <div><Label htmlFor={`entryStartDate-${selectedEntry.id}`}>Start Date</Label><Input id={`entryStartDate-${selectedEntry.id}`} value={selectedEntry.startDate || ''} onChange={e => handleEntryChange(selectedSection.id, selectedEntry.id, 'startDate', e.target.value)} placeholder="e.g., Jan 2020"/></div>
                          <div><Label htmlFor={`entryEndDate-${selectedEntry.id}`}>End Date</Label><Input id={`entryEndDate-${selectedEntry.id}`} value={selectedEntry.endDate || ''} onChange={e => handleEntryChange(selectedSection.id, selectedEntry.id, 'endDate', e.target.value)} placeholder="e.g., Present or Dec 2022"/></div>
                        </div>
                      }
                      <div><Label htmlFor={`entryDescription-${selectedEntry.id}`}>Description/Bullet Points</Label><Textarea id={`entryDescription-${selectedEntry.id}`} value={selectedEntry.description || ''} onChange={e => handleEntryChange(selectedSection.id, selectedEntry.id, 'description', e.target.value)} rows={5} /></div>
                     <Button variant="outline" size="sm" onClick={() => handleContentSuggestions(selectedSection.type, selectedEntry.description || '')} className="mt-2" disabled={suggestionsLoading}>
                        <Sparkles className="h-4 w-4 mr-2 text-yellow-500" /> {suggestionsLoading ? "Loading..." : "Get AI Suggestions"}
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            )}
            {!isEditingProfile && !selectedSection && (
              <div className="text-center text-muted-foreground py-10">
                <Info className="mx-auto h-12 w-12 mb-4" />
                <p>Select a section from the left panel to edit its content, or edit your profile information.</p>
              </div>
            )}
          </CardContent>
          </ScrollArea>
        </Card>

        {/* Right Panel: Preview */}
        <Card className="w-full lg:w-1/3 shadow-xl flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Eye /> Resume Preview</CardTitle>
            <CardDescription>This is a live preview of your resume. </CardDescription>
          </CardHeader>
          <Separator />
          <ScrollArea className="flex-grow">
          <CardContent className="p-0 bg-card text-card-foreground A4-aspect-ratio-container print-container">
            <div className="flex min-h-full">
              {/* Left Column (Blue Background) */}
              <div className="w-1/3 bg-primary text-primary-foreground p-6 space-y-5 print-exact">
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold !mb-0.5">{resumeData.profile.fullName}</h1>
                  <p className="text-sm font-light">Professional Title Placeholder</p> 
                </div>

                <div className="space-y-2 text-xs">
                  <h2 className="text-sm font-semibold uppercase tracking-wider border-b border-primary-foreground/30 pb-1 mb-2">Contact</h2>
                  {resumeData.profile.phone && <div className="flex items-center gap-2"><Phone className="w-3 h-3" /> {resumeData.profile.phone}</div>}
                  {resumeData.profile.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3" /> {resumeData.profile.email}</div>}
                  {resumeData.profile.address && <div className="flex items-center gap-2"><MapPin className="w-3 h-3" /> {resumeData.profile.address}</div>}
                  {resumeData.profile.linkedin && <div className="flex items-center gap-2"><Linkedin className="w-3 h-3" /> {resumeData.profile.linkedin}</div>}
                  {resumeData.profile.website && <div className="flex items-center gap-2"><Globe className="w-3 h-3" /> {resumeData.profile.website}</div>}
                </div>

                {resumeData.sections.filter(s => s.type === 'skills').map(section => (
                  <div key={section.id} className="text-xs">
                    <h2 className="text-sm font-semibold uppercase tracking-wider border-b border-primary-foreground/30 pb-1 mb-2">{section.title}</h2>
                    <ul className="space-y-1 pl-1">
                      {section.entries.map(entry => (
                        <li key={entry.id}>{entry.title}</li>
                      ))}
                    </ul>
                     {section.entries.length === 0 && <p className="text-xs text-primary-foreground/70 italic">No skills listed.</p>}
                  </div>
                ))}
              </div>

              {/* Right Column (White Background) */}
              <div className="w-2/3 bg-card text-card-foreground p-8 space-y-6 text-sm">
                {resumeData.sections.filter(s => s.type === 'summary').map(section => (
                  <div key={section.id}>
                    <h2 className="text-lg font-bold text-primary border-b-2 border-primary pb-1 mb-2 flex items-center">{renderSectionIcon(section.type)} {section.title}</h2>
                    <p className="text-xs leading-relaxed">{section.content || <span className="italic text-muted-foreground">No summary provided.</span>}</p>
                  </div>
                ))}

                {resumeData.sections.filter(s => s.type !== 'summary' && s.type !== 'skills' && s.type !== 'profile').map(section => (
                  <div key={section.id}>
                    <h2 className="text-lg font-bold text-primary border-b-2 border-primary pb-1 mb-2 flex items-center">{renderSectionIcon(section.type)} {section.title}</h2>
                    {section.entries.map(entry => (
                      <div key={entry.id} className="mb-4">
                        <h3 className="text-base font-semibold">{entry.title}</h3>
                        {entry.subtitle && <p className="text-xs font-medium text-muted-foreground">{entry.subtitle}</p>}
                        <div className="flex justify-between text-xs text-muted-foreground mt-0.5">
                          <span>{entry.location}</span>
                          <span>{entry.startDate} {entry.endDate && ` - ${entry.endDate}`}</span>
                        </div>
                        {entry.description && (
                          <ul className="list-disc pl-5 mt-1 text-xs space-y-0.5">
                            {entry.description.split('\n').map((line, idx) => line.trim() && <li key={idx}>{line.replace(/^•\s*/, '')}</li>)}
                          </ul>
                        )}
                         {!entry.description && section.type !== 'custom' && <p className="text-xs italic text-muted-foreground mt-1">No description provided for this entry.</p>}
                      </div>
                    ))}
                    {section.entries.length === 0 && <p className="text-xs italic text-muted-foreground">No entries in this section.</p>}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          </ScrollArea>
        </Card>
      </div>

      {/* ATS Optimization Modal */}
      <Dialog open={atsModalOpen} onOpenChange={setAtsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Brain className="text-primary"/>ATS Optimization Report</DialogTitle>
             <DialogDescription>Review suggestions to improve your resume's compatibility with Applicant Tracking Systems.</DialogDescription>
          </DialogHeader>
          {atsLoading && <div className="py-10 text-center">Loading report...</div>}
          {atsResult && !atsLoading && (
            <ScrollArea className="max-h-[60vh] mt-4 pr-3">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Suggestions:</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm bg-secondary/30 p-3 rounded-md">
                    {atsResult.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                     {atsResult.suggestions.length === 0 && <li className="italic">No specific suggestions from the AI at this time.</li>}
                  </ul>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Optimized Resume (Preview):</h3>
                  <pre className="whitespace-pre-wrap bg-muted p-3 rounded-md text-xs max-h-60 overflow-auto">{atsResult.optimizedResume}</pre>
                </div>
              </div>
            </ScrollArea>
          )}
          <DialogFooter className="mt-6">
            <Button onClick={() => setAtsModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Content Suggestions Modal */}
      <Dialog open={suggestionsModalOpen} onOpenChange={setSuggestionsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Sparkles className="text-yellow-500" /> AI Content Suggestions for {suggestionTarget?.sectionType}</DialogTitle>
            <DialogDescription>
                {jobDescriptionForSuggestions ? "Suggestions tailored to the job description you provided. " : "General suggestions. "}
                Review and incorporate them into your resume.
            </DialogDescription>
          </DialogHeader>
          {suggestionsLoading && <div className="py-10 text-center">Loading suggestions...</div>}
          {suggestionsResult && !suggestionsLoading && (
             <ScrollArea className="max-h-[60vh] mt-4 pr-3">
              <div className="space-y-6">
                {suggestionsResult.suggestions.length > 0 && (
                <div>
                  <h3 className="font-semibold text-md mb-2">Content Ideas & Improvements:</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm bg-secondary/30 p-3 rounded-md">
                    {suggestionsResult.suggestions.map((s, i) => <li key={`sugg-${i}`}>{s}</li>)}
                  </ul>
                </div>
                )}
                {suggestionsResult.actionVerbs.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-md mb-2">Suggested Action Verbs:</h3>
                    <div className="flex flex-wrap gap-2">
                      {suggestionsResult.actionVerbs.map((verb, i) => (
                        <Badge key={`verb-${i}`} variant="secondary" className="cursor-pointer" onClick={() => {navigator.clipboard.writeText(verb); toast({title: "Copied Action Verb!"})}}>{verb}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                {suggestionsResult.keywords.length > 0 && (
                   <div>
                    <h3 className="font-semibold text-md mb-2">Relevant Keywords (from Job Description if provided):</h3>
                     <div className="flex flex-wrap gap-2">
                      {suggestionsResult.keywords.map((keyword, i) => (
                        <Badge key={`keyword-${i}`} variant="outline" className="cursor-pointer" onClick={() => {navigator.clipboard.writeText(keyword); toast({title: "Copied Keyword!"})}}>{keyword}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                {suggestionsResult.suggestions.length === 0 && suggestionsResult.actionVerbs.length === 0 && suggestionsResult.keywords.length === 0 && (
                    <p className="text-muted-foreground text-center py-5">No specific suggestions from the AI at this time. Try refining your input or the job description.</p>
                 )}
              </div>
            </ScrollArea>
          )}
           <DialogFooter className="mt-6">
            <Button onClick={() => setSuggestionsModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <style jsx global>{`
        .A4-aspect-ratio-container {
          overflow-y: auto; 
        }
        .print-container h1, .print-container h2, .print-container h3, .print-container p, .print-container li, .print-container div {
           font-family: 'PT Sans', sans-serif; /* Using body font for preview consistency for now */
        }
        .print-container h1, .print-container h2 { /* More specific headline font usage */
            font-family: 'Space Grotesk', sans-serif;
        }
        @media print {
          body * {
            visibility: hidden;
          }
          .print-container, .print-container * {
            visibility: visible;
          }
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 0;
            border: none;
            box-shadow: none;
          }
          .print-exact {
            -webkit-print-color-adjust: exact; 
            print-color-adjust: exact;
          }
          /* Hide elements not part of the preview for printing */
          .lg\\:w-1\\/3:not(.print-container), .lg\\:flex-row > .lg\\:w-1\\/3:first-child, .lg\\:flex-row > .lg\\:w-1\\/3:nth-child(2) {
            display: none !important;
          }
        }
      `}</style>
    </TooltipProvider>
    </DndContext>
  );
}

