import { MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

interface WorkflowCardProps {
  name: string;
  lastUpdated: string;
  created: string;
  isActive: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onDuplicate: () => void;
  onArchive: () => void;
}

export function WorkflowCard({
  name,
  lastUpdated,
  created,
  isActive,
  onToggle,
  onOpen,
  onDuplicate,
  onArchive,
}: WorkflowCardProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
      <div className="flex-1">
        <h3 className="font-medium text-foreground mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground">
          Last updated {lastUpdated} | Created {created}
        </p>
      </div>
      
      <div className="flex items-center gap-4">
        <Badge variant="secondary" className="text-xs">
          Personal
        </Badge>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {isActive ? "Active" : "Inactive"}
          </span>
          <Switch checked={isActive} onCheckedChange={onToggle} />
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onOpen}>Open</DropdownMenuItem>
            <DropdownMenuItem onClick={onDuplicate}>Duplicate</DropdownMenuItem>
            <DropdownMenuItem onClick={onArchive}>Archive</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
