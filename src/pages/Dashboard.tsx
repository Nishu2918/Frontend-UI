import { useState } from "react";
import { WorkflowCard } from "@/components/WorkflowCard";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import logo from "@/assets/alberston-logo.jpg";
import CredentialsPage from "./Credentials";
import DataTables from "./DataTables";


const workflows = [
  {
    id: 1,
    name: "PDF Chat with OpenAI",
    lastUpdated: "3 minutes ago",
    created: "27 November",
    isActive: false,
  },
  {
    id: 2,
    name: "My Agnt Workflow",
    lastUpdated: "2 hours ago",
    created: "27 November",
    isActive: false,
  },
  {
    id: 3,
    name: "My Agent Workflow5",
    lastUpdated: "3 hours ago",
    created: "27 November",
    isActive: false,
  },
  {
    id: 4,
    name: "My Agent Workflow1",
    lastUpdated: "3 hours ago",
    created: "27 November",
    isActive: false,
  },
];

export default function Dashboard() {
  const [workflowStates, setWorkflowStates] = useState(
    workflows.reduce((acc, w) => ({ ...acc, [w.id]: w.isActive }), {})
  );

  const handleToggle = (id: number) => {
    setWorkflowStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <img src={logo} alt="Albertson Logo" className="w-12 h-12 object-contain" />
            <h1 className="text-2xl font-semibold text-foreground">
              Welcome Nishanth to Albertsons Self Serve AI Agent Builder
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-1">Prod. executions</div>
              <div className="text-sm text-muted-foreground mb-2">Last 7 days</div>
              <div className="text-3xl font-bold text-foreground">0</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-1">Failed prod. executions</div>
              <div className="text-sm text-muted-foreground mb-2">Last 7 days</div>
              <div className="text-3xl font-bold text-foreground">0</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-1">Failure rate</div>
              <div className="text-sm text-muted-foreground mb-2">Last 7 days</div>
              <div className="text-3xl font-bold text-foreground">0%</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-1">Run time (avg.)</div>
              <div className="text-sm text-muted-foreground mb-2">Last 7 days</div>
              <div className="text-3xl font-bold text-foreground">0s</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="my-workflows" className="w-full">
          <TabsList>
            <TabsTrigger value="my-workflows">My Workflows</TabsTrigger>
            <TabsTrigger value="credentials">Credentials</TabsTrigger>
            <TabsTrigger value="executions">Executions</TabsTrigger>
            <TabsTrigger value="variables">Variables</TabsTrigger>
            <TabsTrigger value="data-tables">Data tables</TabsTrigger>
          </TabsList>

          <TabsContent value="my-workflows" className="mt-6">

            <div className="space-y-4">
              {workflows.map((workflow) => (
                <WorkflowCard
                  key={workflow.id}
                  name={workflow.name}
                  lastUpdated={workflow.lastUpdated}
                  created={workflow.created}
                  isActive={workflowStates[workflow.id]}
                  onToggle={() => handleToggle(workflow.id)}
                  onOpen={() => console.log("Open", workflow.name)}
                  onDuplicate={() => console.log("Duplicate", workflow.name)}
                  onArchive={() => console.log("Archive", workflow.name)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="credentials" className="mt-6">
  <CredentialsPage />
</TabsContent>


          <TabsContent value="executions">
            <div className="text-center py-12 text-muted-foreground">
              No executions to display
            </div>
          </TabsContent>

          <TabsContent value="variables">
            <div className="text-center py-12 text-muted-foreground">
              No variables configured
            </div>
          </TabsContent>

          <TabsContent value="data-tables" className="mt-6">
  <DataTables />
</TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
