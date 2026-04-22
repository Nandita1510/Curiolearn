import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import CuriosityMap from "./pages/CuriosityMap.tsx";
import Collab from "./pages/Collab.tsx";
import Focus from "./pages/Focus.tsx";
import Leaderboard from "./pages/Leaderboard.tsx";
import Teacher from "./pages/Teacher.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<CuriosityMap />} />
          <Route path="/collab" element={<Collab />} />
          <Route path="/focus" element={<Focus />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/teacher" element={<Teacher />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
