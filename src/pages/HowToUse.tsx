import { BookOpen } from "lucide-react";

export default function HowToUse() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">How to Use</h1>
        </div>

        <div className="prose prose-slate max-w-none">
          <p className="text-muted-foreground text-lg mb-6">
            Learn how to build and deploy AI agents with Albertson
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Dashboard</h2>
              <p className="text-muted-foreground mb-4">
                Your central hub for monitoring all AI workflows and agent performance. The Dashboard provides real-time insights into your automation ecosystem.
              </p>
              <div className="space-y-3 ml-4">
                <div>
                  <h3 className="font-medium text-foreground mb-1">Prod. Executions (Last 7 days)</h3>
                  <p className="text-sm text-muted-foreground">Total number of successful workflow executions in production over the past week.</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Failed Prod. Executions (Last 7 days)</h3>
                  <p className="text-sm text-muted-foreground">Number of workflows that encountered errors or failed to complete in the last 7 days.</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Failure Rate (Last 7 days)</h3>
                  <p className="text-sm text-muted-foreground">Percentage of failed executions compared to total executions, helping you track reliability.</p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Run Time (avg.) (Last 7 days)</h3>
                  <p className="text-sm text-muted-foreground">Average execution time for your workflows, measured in seconds, over the past week.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Playground</h2>
              <p className="text-muted-foreground">
                The visual workflow editor where you build, test, and refine your AI automation. Design multi-step workflows with an intuitive drag-and-drop interface, configure AI agents, and see real-time execution logs to debug and optimize your processes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Templates</h2>
              <p className="text-muted-foreground">
                Pre-built workflow templates to accelerate your AI agent development. Choose from proven patterns for common use cases like PDF processing, customer support automation, data analysis, and more. Each template is fully customizable to match your specific needs.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
