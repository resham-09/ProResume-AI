
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Layers, Palette, PencilRuler, Briefcase, GraduationCap, SparklesIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TemplatesPage() {
  const templates = [
    { id: "classic-prof", name: "Classic Professional", description: "A timeless, elegant design ideal for corporate and traditional roles.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume classic professional", icon: <Briefcase className="w-5 h-5 text-primary" /> },
    { id: "modern-min", name: "Modern Minimalist", description: "Clean lines and a contemporary feel, perfect for tech and modern industries.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume modern minimalist", icon: <PencilRuler className="w-5 h-5 text-primary" /> },
    { id: "creative-show", name: "Creative Showcase", description: "Visually engaging with space for portfolio elements, suited for designers and artists.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume creative visual", icon: <Palette className="w-5 h-5 text-primary" /> },
    { id: "academic-cv", name: "Academic CV", description: "Structured for comprehensive information, ideal for research and academic positions.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume academic cv", icon: <GraduationCap className="w-5 h-5 text-primary" /> },
    { id: "tech-focused", name: "Tech Innovator", description: "Highlights skills and projects, designed for software engineers and IT professionals.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume tech engineer", icon: <SparklesIcon className="w-5 h-5 text-primary" /> },
    { id: "bold-statement", name: "Bold Statement", description: "Makes an impact with strong typography and a confident layout.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume bold modern", icon: <Layers className="w-5 h-5 text-primary" /> },
  ];

  return (
    <div className="space-y-10">
      <div className="text-center">
        <Layers className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="font-headline text-4xl font-bold text-primary">Resume Templates</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Choose from a variety of professionally designed templates. Each one is crafted to be ATS-friendly and customizable to your needs.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map(template => (
          <Card key={template.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col group">
            <CardHeader className="p-0 relative">
              <Image 
                src={template.imageUrl} 
                alt={`${template.name} preview`}
                width={300} 
                height={424} 
                className="w-full h-auto object-cover"
                data-ai-hint={template.dataAiHint}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Button asChild variant="secondary" size="lg">
                  <Link href={`/resume-builder?template=${template.id}`}>Use Template</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
              <div className="flex items-center gap-2 mb-2">
                {template.icon}
                <CardTitle className="font-headline text-xl">{template.name}</CardTitle>
              </div>
              <CardDescription className="text-sm">{template.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-center text-muted-foreground">
        More templates are regularly added. All templates are fully customizable in the Resume Builder.
      </p>
    </div>
  );
}
