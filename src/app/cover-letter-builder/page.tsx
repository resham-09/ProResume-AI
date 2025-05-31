import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Download, Palette, Sparkles } from "lucide-react";
import Image from "next/image";

export default function CoverLetterBuilderPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Cover Letter Builder</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Create a professional cover letter to accompany your resume.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel: Controls & Templates */}
        <Card className="lg:col-span-1 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Palette /> Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="templateSelect">Choose Template</Label>
              <p className="text-sm text-muted-foreground mb-2">Matching templates will be available.</p>
              <Image data-ai-hint="letter template" src="https://placehold.co/200x280.png" alt="Template Preview" width={200} height={280} className="rounded border"/>
            </div>
            <Button variant="outline" className="w-full justify-start gap-2"><Sparkles className="h-4 w-4 text-yellow-500" /> AI Writing Assistant</Button>
            <Button className="w-full justify-start gap-2"><Download className="h-4 w-4" /> Download Cover Letter</Button>
          </CardContent>
        </Card>

        {/* Right Panel: Editor & Preview */}
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Mail /> Compose Your Cover Letter</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="recipientName">Recipient Name</Label>
                <Input id="recipientName" placeholder="e.g., Hiring Manager" />
              </div>
              <div>
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" placeholder="e.g., Acme Corp" />
              </div>
            </div>
            <div>
              <Label htmlFor="coverLetterBody">Body</Label>
              <Textarea id="coverLetterBody" placeholder="Write your cover letter content here..." rows={15} />
            </div>
            <p className="text-center text-muted-foreground">
              This feature is currently under development. Stay tuned!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
