import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Dashboard from "./pages/Dashboard";
import Playground from "./pages/Playground";
import Templates from "./pages/Templates";
import AgentBuilder from "./pages/AgentBuilder";
import HowToUse from "./pages/HowToUse";
import FAQs from "./pages/FAQs";
import NotFound from "./pages/NotFound";
import Credentials from "./pages/Credentials";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <main className="flex-1">
              <Routes>
                <Route path="/credentials" element={<Credentials />} />
                <Route path="/" element={<Dashboard />} />
                <Route path="/playground" element={<Playground />} />
                <Route path="/templates" element={<Templates />} />
                <Route path="/agent-builder" element={<AgentBuilder />} />
                <Route path="/how-to-use" element={<HowToUse />} />
                <Route path="/faqs" element={<FAQs />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
