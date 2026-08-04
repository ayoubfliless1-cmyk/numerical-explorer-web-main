
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Layout } from "./components/Layout";
import BisectionPage from "./pages/methods/BisectionPage";
import RegulaFalsiPage from "./pages/methods/RegulaFalsiPage";
import SecantPage from "./pages/methods/SecantPage";
import NewtonPage from "./pages/methods/NewtonPage";
import NewtonSystemPage from "./pages/methods/NewtonSystemPage";
import LagrangePage from "./pages/methods/LagrangePage";
import GaussPage from "./pages/methods/GaussPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/methods/bisection" element={<BisectionPage />} />
            <Route path="/methods/regula-falsi" element={<RegulaFalsiPage />} />
            <Route path="/methods/secant" element={<SecantPage />} />
            <Route path="/methods/newton" element={<NewtonPage />} />
            <Route path="/methods/lagrange" element={<LagrangePage />} />
            <Route path="/methods/gauss" element={<GaussPage />} />
            <Route path="/methods/newton-system" element={<NewtonSystemPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
