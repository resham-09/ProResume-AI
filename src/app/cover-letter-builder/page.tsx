
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Download, Palette, Sparkles, FileText, User, Building, CalendarDays, Edit3 } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleGenerateAISuggestion = () => {
    toast({
      title: "AI Assistant",
      description: "AI writing suggestions would be generated here based on your input and job details. This feature is coming soon!",
    });
  };

  const handleDownload = () => {
     toast({
      title: "Download Cover Letter",
      description: "The cover letter would be prepared for download (PDF/DOCX). This feature is in progress!",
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
        {/* Left Panel: Controls & Templates */}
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
            <Button variant="outline" className="w-full justify-start gap-2" onClick={handleGenerateAISuggestion}>
                <Sparkles className="h-4 w-4 text-yellow-500" /> AI Writing Assistant
            </Button>
            <Button className="w-full justify-start gap-2" onClick={handleDownload}>
                <Download className="h-4 w-4" /> Download Cover Letter
            </Button>
          </CardContent>
        </Card>

        {/* Right Panel: Editor */}
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Edit3 /> Compose Your Letter</CardTitle>
             <CardDescription>Fill in the details below. Use the AI assistant for help.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Card className="p-4 bg-muted/30">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><User /> Your Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="yourName">Your Full Name</Label>
                        <Input id="yourName" name="yourName" value={formData.yourName} onChange={handleInputChange} placeholder="e.g., Jane Doe" />
                    </div>
                    <div>
                        <Label htmlFor="yourEmail">Your Email</Label>
                        <Input id="yourEmail" name="yourEmail" type="email" value={formData.yourEmail} onChange={handleInputChange} placeholder="e.g., jane.doe@email.com" />
                    </div>
                     <div>
                        <Label htmlFor="yourPhone">Your Phone (Optional)</Label>
                        <Input id="yourPhone" name="yourPhone" value={formData.yourPhone} onChange={handleInputChange} placeholder="e.g., (555) 123-4567" />
                    </div>
                    <div>
                        <Label htmlFor="yourAddress">Your Address (Optional)</Label>
                        <Input id="yourAddress" name="yourAddress" value={formData.yourAddress} onChange={handleInputChange} placeholder="e.g., 123 Main St, Anytown, USA" />
                    </div>
                </div>
            </Card>

            <Card className="p-4 bg-muted/30">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><Building /> Recipient & Company</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="recipientName">Recipient Full Name</Label>
                    <Input id="recipientName" name="recipientName" value={formData.recipientName} onChange={handleInputChange} placeholder="e.g., John Smith or Hiring Team" />
                  </div>
                  <div>
                    <Label htmlFor="recipientTitle">Recipient Title (Optional)</Label>
                    <Input id="recipientTitle" name="recipientTitle" value={formData.recipientTitle} onChange={handleInputChange} placeholder="e.g., Hiring Manager, HR Director" />
                  </div>
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input id="companyName" name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="e.g., Acme Innovations Inc." />
                  </div>
                   <div>
                    <Label htmlFor="companyAddress">Company Address (Optional)</Label>
                    <Input id="companyAddress" name="companyAddress" value={formData.companyAddress} onChange={handleInputChange} placeholder="e.g., 456 Tech Park, Metropolis" />
                  </div>
                </div>
            </Card>
            
            <Card className="p-4 bg-muted/30">
                 <h3 className="font-semibold text-lg mb-3 flex items-center gap-2"><CalendarDays /> Date & Salutation</h3>
                 <div>
                    <Label htmlFor="date">Date of Letter</Label>
                    <Input id="date" name="date" type="date" value={formData.date} onChange={handleInputChange} />
                  </div>
            </Card>

            <div>
              <Label htmlFor="coverLetterBody" className="text-lg font-semibold flex items-center gap-2 mb-2"><FileText /> Letter Content</Label>
              <Textarea 
                id="coverLetterBody" 
                name="letterBody"
                value={formData.letterBody}
                onChange={handleInputChange}
                placeholder="Start writing your cover letter here, or use the AI assistant for suggestions..." 
                rows={20} 
                className="border-2 border-input focus:border-primary transition-colors duration-200"
              />
               <Button variant="link" size="sm" className="mt-1" onClick={handleGenerateAISuggestion}><Sparkles className="h-3 w-3 mr-1 text-yellow-500" /> Smart suggestions for this section</Button>
            </div>
           
          </CardContent>
           <CardFooter className="border-t pt-6 flex justify-end">
            <Button size="lg" onClick={handleDownload}><Download className="mr-2 h-5 w-5" /> Preview & Download</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
