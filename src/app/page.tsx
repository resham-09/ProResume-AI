
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2, Cpu, Layers, FileText, Eye, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  const features = [
    {
      icon: <Wand2 className="h-8 w-8 text-primary" />,
      title: "AI-Powered Suggestions",
      description: "Get intelligent content suggestions to make your resume shine.",
      link: "/resume-builder",
      linkText: "Try AI Writer"
    },
    {
      icon: <Cpu className="h-8 w-8 text-primary" />,
      title: "ATS Optimization",
      description: "Ensure your resume gets past automated screeners with ATS-friendly formatting.",
      link: "/resume-builder",
      linkText: "Optimize Now"
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: "Professional Templates",
      description: "Choose from a variety of professionally designed templates.",
      link: "/templates",
      linkText: "Browse Templates"
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Custom Sections",
      description: "Tailor your resume with custom sections to highlight unique qualifications.",
      link: "/resume-builder",
      linkText: "Customize Resume"
    },
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: "Real-Time Preview",
      description: "See your resume update live as you build it, ensuring perfection.",
      link: "/resume-builder",
      linkText: "Preview As You Go"
    },
    {
      icon: <Linkedin className="h-8 w-8 text-primary" />,
      title: "LinkedIn Import",
      description: "Quickly populate your resume by importing data from your LinkedIn profile.",
      link: "/resume-builder", // Assuming import happens in builder
      linkText: "Import Profile"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-6">
              Craft Your Future with ProResume AI
            </h1>
            <p className="text-lg md:text-xl text-foreground mb-8 max-w-2xl mx-auto">
              Build a professional, ATS-friendly resume in minutes. Let our AI guide you to create a standout application that lands you interviews.
            </p>
            <Link href="/resume-builder">
              <Button size="lg" className="font-semibold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
                Build Your Resume Now
              </Button>
            </Link>
            <div className="mt-12">
              <Image
                src="https://placehold.co/800x450.png"
                alt="ProResume AI interface preview"
                width={800}
                height={450}
                className="rounded-lg shadow-2xl mx-auto border-2 border-primary/20"
                data-ai-hint="resume builder interface"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                Why Choose ProResume AI?
              </h2>
              <p className="text-muted-foreground mt-2 text-lg">
                Everything you need to create a job-winning resume.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                  <CardHeader className="items-center">
                    {feature.icon}
                    <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                  <div className="p-4 mt-auto">
                    <Link href={feature.link}>
                      <Button variant="outline" className="w-full">{feature.linkText}</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof/Testimonials Placeholder */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                Trusted by Professionals
              </h2>
              <p className="text-muted-foreground mt-2 text-lg">
                See what our users are saying about ProResume AI.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <Image data-ai-hint="person avatar" src={`https://placehold.co/50x50.png`} alt={`User ${i}`} width={50} height={50} className="rounded-full mr-4"/>
                      <div>
                        <h3 className="font-semibold">User {i}</h3>
                        <p className="text-sm text-muted-foreground">Job Title {i}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground italic">
                      "ProResume AI helped me create a fantastic resume that got me noticed! The AI suggestions were spot on."
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Elevate Your Career?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of successful job seekers who have transformed their careers with ProResume AI.
            </p>
            <Link href="/resume-builder">
              <Button size="lg" className="font-semibold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
                Get Started for Free
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t bg-card">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ProResume AI. All rights reserved.</p>
          <div className="mt-2">
            <Link href="/privacy-policy" className="hover:text-primary text-sm">Privacy Policy</Link>
            <span className="mx-2">|</span>
            <Link href="/terms-of-service" className="hover:text-primary text-sm">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
