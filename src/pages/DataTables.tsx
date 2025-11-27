import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MoreVertical } from "lucide-react";

export default function DataTables() {
  const [open, setOpen] = useState(false);
  const [tables, setTables] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const name = e.target.name.value;
    const mode = e.target.mode.value;

    if (mode === "csv") {
      fileInputRef.current?.click();  // open file picker
      return;
    }

    // Scratch table create
    setTables([...tables, { id: tables.length + 1, name, mode }]);
    setOpen(false);
  };

  const handleCreateCSV = (file: File) => {
    const newTable = {
      id: tables.length + 1,
      name: file.name.replace(".csv", ""),
      mode: "csv",
      fileName: file.name,
    };

    setTables([...tables, newTable]);
    setOpen(false);
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Data Tables</h1>
          <p className="text-sm text-muted-foreground">
            Use data tables to store structured information for your workflows.
          </p>
        </div>

        <Button onClick={() => setOpen(true)}>Create Data Table</Button>
      </div>

      {/* EMPTY */}
      {tables.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center border rounded-lg bg-muted/10">
          <p className="text-lg text-muted-foreground mb-2">
            No data tables created
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Create your first data table to organize your workflow data.
          </p>
          <Button onClick={() => setOpen(true)}>Create First Data Table</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tables.map((table) => (
            <Card key={table.id} className="relative shadow-sm hover:shadow-md transition">
              <div className="absolute right-3 top-3 cursor-pointer opacity-70 hover:opacity-100">
                <MoreVertical size={20} />
              </div>

              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {table.name}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Created:{" "}
                  <span className="font-medium">
                    {table.mode === "scratch"
                      ? "From scratch"
                      : `Imported CSV (${table.fileName})`}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Hidden file input */}
      <input
        type="file"
        accept=".csv"
        ref={fileInputRef}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleCreateCSV(file);
        }}
      />

      {/* CREATE MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Data Table</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Table Name</Label>
              <Input name="name" placeholder="Ex: User Records" required />
            </div>

            <div>
              <Label className="mb-2 block">Create From</Label>

              <RadioGroup name="mode" defaultValue="scratch" className="space-y-3">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="scratch" id="scratch" />
                  <Label htmlFor="scratch">From scratch</Label>
                </div>

                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="csv" id="csv" />
                  <Label htmlFor="csv">Import CSV</Label>
                </div>
              </RadioGroup>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
