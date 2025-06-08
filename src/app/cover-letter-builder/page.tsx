
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Mail, Download, Palette, Sparkles, FileText, User, Building, CalendarDays, Edit3, Briefcase, Brain } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { getCoverLetterSuggestions, CoverLetterSuggestionsOutput } from '@/ai/flows/cover-letter-suggestions';

export default function CoverLetterBuilderPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    recipientName: '',
    recipientTitle: '',
    companyName: '',
    companyAddress: '',
    date: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD format
    yourName: '',
    yourAddress: '',
    yourEmail: '',
    yourPhone: '',
    letterBody: `Dear [Hiring Manager name or "Hiring Team"],

I am writing to express my enthusiastic interest in the [Job Title] position at [Company Name], as advertised on [Platform where you saw the ad - e.g., LinkedIn, company website]. Having followed [Company Name]'s innovative work in [Industry] for some time, I am confident that my skills and experience in [mention 2-3 key skills or experiences] align perfectly with the requirements of this role and would make me a valuable asset to your team.

In my previous role at [Previous Company], I was responsible for [mention a key responsibility]. One of my significant achievements was [mention a quantifiable achievement]. This experience has equipped me with [mention a key skill relevant to the new job].

I am particularly drawn to [Company Name]'s commitment to [mention something specific about the company's values, mission, or a recent project that excites you]. I am eager to contribute to [mention how you can contribute to their goals].

Thank you for considering my application. I have attached my resume for your review and welcome the opportunity to discuss my qualifications further in an interview.

Sincerely,
[Your Name]`,
    selectedTemplate: 'modern',
  });

  const [jobDetailsForAI, setJobDetailsForAI] = useState('');
  const [userSkillsForAI, setUserSkillsForAI] = useState('');

  const [suggestionsModalOpen, setSuggestionsModalOpen] = useState(false);
  const [suggestionsResult, setSuggestionsResult] = useState<CoverLetterSuggestionsOutput | null>(null);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleGenerateAISuggestion = async () => {
    setSuggestionsLoading(true);
    setSuggestionsResult(null);
    setSuggestionsModalOpen(true);
    try {
      const result = await getCoverLetterSuggestions({
        jobTitle: jobDetailsForAI, // Assuming jobDetailsForAI contains the job title primarily
        companyName: formData.companyName,
        userSkills: userSkillsForAI,
        currentLetterBody: formData.letterBody,
      });
      setSuggestionsResult(result);
    } catch (error) {
      console.error("Cover Letter Suggestion Error:", error);
      toast({
        variant: "destructive",
        title: "AI Assistant Error",
        description: "Could not fetch suggestions. Please try again later.",
      });
      setSuggestionsResult({ suggestions: ["Error fetching suggestions."], strongerPhrases: [], keywordsToInclude: [] });
    } finally {
      setSuggestionsLoading(false);
    }
  };

  const handleDownload = () => {
    const filename = `${formData.yourName || 'CoverLetter'}_${formData.companyName || 'Company'}.txt`;
    const blob = new Blob([formData.letterBody], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Download Successful",
      description: `Cover letter downloaded as ${filename}.`,
    });
  };

  const templates = [
    { id: "modern", name: "Modern Elegance", imageUrl: "https://placehold.co/200x280.png", dataAiHint: "letter modern" },
    { id: "classic", name: "Classic Formal", imageUrl: "https://placehold.co/200x280.png", dataAiHint: "letter classic" },
    { id: "creative", name: "Creative Minimalist", imageUrl: "https://placehold.co/200x280.png", dataAiHint: "letter creative" },
  ];

  const selectedTemplatePreview = templates.find(t => t.id === formData.selectedTemplate)?.imageUrl || templates[0].imageUrl;
  const selectedTemplateDataAiHint = templates.find(t => t.id === formData.selectedTemplate)?.dataAiHint || templates[0].dataAiHint;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <Mail className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="font-headline text-4xl font-bold text-primary">Cover Letter Composer</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Craft a compelling cover letter that complements your resume and grabs attention.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <Card className="lg:col-span-1 shadow-lg sticky top-24">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Palette /> Design & Options</CardTitle>
            <CardDescription>Customize the appearance and get assistance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="templateSelect">Choose Template</Label>
               <Select name="selectedTemplate" value={formData.selectedTemplate} onValueChange={(value) => handleSelectChange('selectedTemplate', value)}>
                <SelectTrigger id="templateSelect" className="mt-1">
                  <SelectValue placeholder="Select a template" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map(template => (
                    <SelectItem key={template.id} value={template.id}>{template.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Image data-ai-hint={selectedTemplateDataAiHint} src={selectedTemplatePreview} alt="Selected Template Preview" width={200} height={280} className="rounded border mt-3 mx-auto shadow-md"/>
            </div>
            
            <Card className="p-4 bg-muted/30">
                 <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><Brain /> AI Assistant Input</h3>
                 <div>
                    <Label htmlFor="jobDetailsForAI">Target Job Title/Description</Label>
                    <Textarea id="jobDetailsForAI" value={jobDetailsForAI} onChange={(e) => setJobDetailsForAI(e.target.value)} placeholder="e.g., Senior Software Engineer at Tech Solutions Inc. Focus on React and Node.js skills." rows={3}/>
                 </div>
                 <div className="mt-3">
                    <Label htmlFor="userSkillsForAI">Your Key Skills/Experiences for this Role</Label>
                    <Textarea id="userSkillsForAI" value={userSkillsForAI} onChange={(e) => setUserSkillsForAI(e.target.value)} placeholder="e.g., 5 years in full-stack development, led a team of 3, proficient in cloud platforms." rows={3}/>
                 </div>
            </Card>

            <Button variant="outline" className="w-full justify-start gap-2" onClick={handleGenerateAISuggestion} disabled={suggestionsLoading}>
                <Sparkles className="h-4 w-4 text-yellow-500" /> {suggestionsLoading ? "Getting Suggestions..." : "AI Writing Assistant"}
            </Button>
            <Button className="w-full justify-start gap-2" onClick={handleDownload}>
                <Download className="h-4 w-4" /> Download Cover Letter (TXT)
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Edit3 /> Compose Your Letter</CardTitle>
             <CardDescription>Fill in the details below. Use the AI assistant for help.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="p-4 bg-muted/30">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><User /> Your Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><Label htmlFor="yourName">Your Full Name</Label><Input id="yourName" name="yourName" value={formData.yourName} onChange={handleInputChange} placeholder="e.g., Jane Doe" /></div>
                    <div><Label htmlFor="yourEmail">Your Email</Label><Input id="yourEmail" name="yourEmail" type="email" value={formData.yourEmail} onChange={handleInputChange} placeholder="e.g., jane.doe@email.com" /></div>
                    <div><Label htmlFor="yourPhone">Your Phone (Optional)</Label><Input id="yourPhone" name="yourPhone" value={formData.yourPhone} onChange={handleInputChange} placeholder="e.g., (555) 123-4567" /></div>
                    <div><Label htmlFor="yourAddress">Your Address (Optional)</Label><Input id="yourAddress" name="yourAddress" value={formData.yourAddress} onChange={handleInputChange} placeholder="e.g., 123 Main St, Anytown, USA" /></div>
                </div>
            </Card>

            <Card className="p-4 bg-muted/30">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><Building /> Recipient & Company</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label htmlFor="recipientName">Recipient Full Name</Label><Input id="recipientName" name="recipientName" value={formData.recipientName} onChange={handleInputChange} placeholder="e.g., John Smith or Hiring Team" /></div>
                  <div><Label htmlFor="recipientTitle">Recipient Title (Optional)</Label><Input id="recipientTitle" name="recipientTitle" value={formData.recipientTitle} onChange={handleInputChange} placeholder="e.g., Hiring Manager, HR Director" /></div>
                  <div><Label htmlFor="companyName">Company Name</Label><Input id="companyName" name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="e.g., Acme Innovations Inc." /></div>
                  <div><Label htmlFor="companyAddress">Company Address (Optional)</Label><Input id="companyAddress" name="companyAddress" value={formData.companyAddress} onChange={handleInputChange} placeholder="e.g., 456 Tech Park, Metropolis" /></div>
                </div>
            </Card>
            
            <Card className="p-4 bg-muted/30">
                 <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><CalendarDays /> Date & Salutation</h3>
                 <div><Label htmlFor="date">Date of Letter</Label><Input id="date" name="date" type="date" value={formData.date} onChange={handleInputChange} /></div>
            </Card>

            <div>
              <Label htmlFor="coverLetterBody" className="text-lg font-semibold flex items-center gap-2 mb-2"><FileText /> Letter Content</Label>
              <Textarea id="coverLetterBody" name="letterBody" value={formData.letterBody} onChange={handleInputChange} placeholder="Start writing your cover letter here..."  rows={20} className="border-2 border-input focus:border-primary transition-colors duration-200" />
               <Button variant="link" size="sm" className="mt-1" onClick={handleGenerateAISuggestion} disabled={suggestionsLoading}><Sparkles className="h-3 w-3 mr-1 text-yellow-500" /> Smart suggestions for this letter</Button>
            </div>
          </CardContent>
           <CardFooter className="border-t pt-6 flex justify-end">
             {/* The redundant download button was here and has been removed */}
             <p className="text-sm text-muted-foreground">Use the "Download Cover Letter (TXT)" option in the left panel to save your work.</p>
          </CardFooter>
        </Card>
      </div>

      <Dialog open={suggestionsModalOpen} onOpenChange={setSuggestionsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Sparkles className="text-yellow-500" /> AI Cover Letter Suggestions</DialogTitle>
            <DialogDescription>Review these AI-powered suggestions to enhance your cover letter.</DialogDescription>
          </DialogHeader>
          {suggestionsLoading && <div className="py-10 text-center">Loading suggestions...</div>}
          {suggestionsResult && !suggestionsLoading && (
             <ScrollArea className="max-h-[60vh] mt-4 pr-3">
              <div className="space-y-6">
                {suggestionsResult.suggestions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-md mb-2">General Suggestions:</h3>
                    <ul className="list-disc pl-5 space-y-2 text-sm bg-secondary/30 p-3 rounded-md">
                      {suggestionsResult.suggestions.map((s, i) => <li key={`sugg-${i}`}>{s}</li>)}
                    </ul>
                  </div>
                )}
                {suggestionsResult.strongerPhrases.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-md mb-2">Stronger Phrases:</h3>
                    <div className="space-y-3">
                      {suggestionsResult.strongerPhrases.map((phrase, i) => (
                        <Card key={`phrase-${i}`} className="p-3 text-sm">
                          <p className="text-muted-foreground">Original: <span className="italic">"{phrase.original}"</span></p>
                          <p className="mt-1">Suggested: <span className="font-medium text-primary">"{phrase.suggested}"</span></p>
                           <Button variant="outline" size="sm" className="mt-2 text-xs" onClick={() => {navigator.clipboard.writeText(phrase.suggested); toast({title: "Copied to clipboard!"})}}>Copy Suggestion</Button>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
                {suggestionsResult.keywordsToInclude.length > 0 && (
                   <div>
                    <h3 className="font-semibold text-md mb-2">Keywords to Consider Including:</h3>
                     <div className="flex flex-wrap gap-2">
                      {suggestionsResult.keywordsToInclude.map((keyword, i) => (
                        <Badge key={`keyword-${i}`} variant="outline" className="cursor-pointer" onClick={() => {navigator.clipboard.writeText(keyword); toast({title: "Copied to clipboard!"})}}>{keyword}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                 {suggestionsResult.suggestions.length === 0 && suggestionsResult.strongerPhrases.length === 0 && suggestionsResult.keywordsToInclude.length === 0 && (
                    <p className="text-muted-foreground text-center py-5">No specific suggestions at this time. Your letter looks good, or you can try adding more details for the AI!</p>
                 )}
              </div>
            </ScrollArea>
          )}
           <DialogFooter className="mt-6">
            <Button onClick={() => setSuggestionsModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
