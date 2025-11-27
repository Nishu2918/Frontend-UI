import { Home, Play, Bot, FileText, HelpCircle, BookOpen } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import logo from "@/assets/alberston-logo.jpg";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", url: "/", icon: Home },
  { title: "Playground", url: "/playground", icon: Play },
  { title: "AI Agent Builder", url: "/agent-builder", icon: Bot },
  { title: "Templates", url: "/templates", icon: FileText },
  { title: "How to use", url: "/how-to-use", icon: BookOpen },
  { title: "FAQs", url: "/faqs", icon: HelpCircle },

];

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-border">
      <SidebarContent>
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Albertson Logo" className="w-10 h-10 object-contain" />
            <div className="flex flex-col">
              <span className="font-semibold text-foreground">Albertsons</span>
              <span className="text-xs text-muted-foreground">AI Agent Builder</span>
            </div>
          </div>
        </div>
        
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    data-active={location.pathname === item.url}
                  >
                    <NavLink 
  to={item.url}
  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors 
    ${location.pathname === item.url 
      ? "bg-accent text-primary font-semibold border-r-4 border-primary" 
      : "hover:bg-sidebar-accent"
    }`
  }
>
  <item.icon className="w-5 h-5" />
  <span>{item.title}</span>
</NavLink>

                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
