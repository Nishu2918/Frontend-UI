import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, FileText, Mail, Database, MessageSquare, Zap } from "lucide-react";

const templates = [
  {
    id: 1,
    title: "Customer Support Bot",
    description: "Automated customer service workflow with AI responses",
    icon: MessageSquare,
  },
  {
    id: 2,
    title: "PDF Document Processor",
    description: "Extract and analyze data from PDF documents",
    icon: FileText,
  },
  {
    id: 3,
    title: "Email Campaign Manager",
    description: "Automate email sequences and follow-ups",
    icon: Mail,
  },
  {
    id: 4,
    title: "Data Sync Pipeline",
    description: "Synchronize data across multiple platforms",
    icon: Database,
  },
  {
    id: 5,
    title: "AI Content Generator",
    description: "Generate content using AI language models",
    icon: Bot,
  },
  {
    id: 6,
    title: "Webhook Processor",
    description: "Process and route incoming webhooks",
    icon: Zap,
  },
];

export default function Templates() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Workflow Templates</h1>
          <p className="text-muted-foreground">
            Start quickly with pre-built workflow templates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {templates.map((template) => (
            <Card key={template.id} className="hover:border-primary transition-colors cursor-pointer">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <template.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{template.title}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Use Template</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            See More Templates
          </Button>
        </div>
      </div>
    </div>
  );
}
