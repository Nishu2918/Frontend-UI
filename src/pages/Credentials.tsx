import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MoreVertical } from "lucide-react";

export default function Credentials() {
  const [open, setOpen] = useState(false);
  const [credentials, setCredentials] = useState<any[]>([]);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const newCred = {
      id: credentials.length + 1,
      name: e.target.name.value,
      type: e.target.type.value,
      key: e.target.key.value,
    };

    setCredentials([...credentials, newCred]);
    setOpen(false);
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Credentials</h1>
          <p className="text-sm text-muted-foreground">
            Manage API keys and authentication used inside your workflows.
          </p>
        </div>

        <Button onClick={() => setOpen(true)}>Add Credential</Button>
      </div>

      {/* CONTENT */}
      {credentials.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center border rounded-lg bg-muted/10">
          <p className="text-lg text-muted-foreground mb-2">
            No credentials configured
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Create your first credential to connect external services.
          </p>
          <Button onClick={() => setOpen(true)}>Create First Credential</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {credentials.map((cred) => (
            <Card className="relative shadow-sm hover:shadow-md transition">
              <div className="absolute right-3 top-3 cursor-pointer opacity-70 hover:opacity-100">
                <MoreVertical size={20} />
              </div>

              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {cred.name}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Type: <span className="font-medium">{cred.type}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* ADD CREDENTIAL MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Credential</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Credential Name</Label>
              <Input name="name" placeholder="Ex: Airtable Key" required />
            </div>

            <div>
              <Label>Credential Type</Label>
              <Select name="type" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="API Key">API Key</SelectItem>
                  <SelectItem value="OAuth2">OAuth2</SelectItem>
                  <SelectItem value="Basic Auth">Basic Auth</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Key / Value</Label>
              <Input
                name="key"
                placeholder="Enter API Key or token"
                required
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
