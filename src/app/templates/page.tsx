import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Layers } from "lucide-react";
import Image from "next/image";

export default function TemplatesPage() {
  const templates = [
    { id: "classic", name: "Classic Professional", description: "A timeless design for corporate roles.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume classic" },
    { id: "modern", name: "Modern Minimalist", description: "Clean lines and contemporary feel for creative industries.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume modern" },
    { id: "creative", name: "Creative Showcase", description: "Visually engaging for designers and artists.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume creative" },
    { id: "academic", name: "Academic CV", description: "Structured for research and academic positions.", imageUrl: "https://placehold.co/300x424.png", dataAiHint: "resume academic" },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Resume Templates</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Choose a professionally designed template to start building your resume.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {templates.map(template => (
          <Card key={template.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="p-0">
              <Image 
                src={template.imageUrl} 
                alt={template.name} 
                width={300} 
                height={424} 
                className="w-full h-auto object-cover"
                data-ai-hint={template.dataAiHint}
              />
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="font-headline text-lg mb-1">{template.name}</CardTitle>
              <CardDescription className="text-xs">{template.description}</CardDescription>
              {/* Button to select template would be added here, linking to resume builder with template ID */}
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-center text-muted-foreground">More templates coming soon!</p>
    </div>
  );
}
