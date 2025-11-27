import { Plus, Maximize, ZoomIn, ZoomOut, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export default function Playground() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="border-b border-border bg-card">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-xs">Personal</Badge>
            <span className="text-base font-medium">My workflow 2</span>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
              + Add tag
            </Button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Inactive</span>
              <Switch />
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90">Save</Button>
          </div>
        </div>
      </div>

      <Tabs defaultValue="editor" className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card">
          <TabsList className="bg-transparent h-auto p-0 px-6">
            <TabsTrigger value="editor" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-3">
              Editor
            </TabsTrigger>
            <TabsTrigger value="executions" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-3">
              Executions
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="editor" className="flex-1 m-0 flex flex-col">
          <div className="flex-1 bg-muted/20 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-40 h-40 mx-auto mb-4 border-2 border-dashed border-border rounded-lg flex items-center justify-center hover:border-primary transition-colors cursor-pointer bg-background">
                  <Plus className="w-16 h-16 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">Add first step...</h3>
                <Button variant="link" className="text-primary text-sm">
                  or start from a template
                </Button>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 flex gap-2">
              <Button variant="outline" size="icon" className="bg-background">
                <Maximize className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="bg-background">
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="bg-background">
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="bg-background">
                <Play className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="border-t border-border bg-card">
            <div className="px-6 py-3 flex items-center justify-between border-b border-border">
              <div className="text-sm font-medium text-foreground">Logs</div>
            </div>
            <div className="px-6 py-8 text-center">
              <div className="text-sm text-muted-foreground">
                Nothing to display yet. Execute the workflow to see execution logs.
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="executions" className="flex-1 m-0">
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-muted-foreground">
              No executions to display
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
