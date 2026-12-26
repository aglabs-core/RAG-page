import { Suspense, lazy, memo, type ComponentType } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ChatbotProvider } from "@/components/ChatbotContext";
import { GUIDE_PATHS, type GuidePath } from "@/components/guides/paths";

// Lazy load pages for code splitting
const LazyHome = lazy(() => import("@/pages/Home"));
const LazyGuide = lazy(() => import("@/pages/Guide"));
const AppRedirect = lazy(() => import("@/pages/AppRedirect"));
const Terms = lazy(() => import("@/pages/Terms"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const NotFound = lazy(() => import("@/pages/not-found"));

// Simple page loading fallback
const PageLoader = memo(() => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
    </div>
  );
});
PageLoader.displayName = "PageLoader";

interface AppProps {
  /** Home já carregada: usada no HTML gerado no build e na hidratação dele. */
  home?: ComponentType;
  /** O mesmo, para as páginas por segmento e de custos. */
  guide?: ComponentType<{ path: GuidePath }>;
}

function Router({ home: Home = LazyHome, guide: Guide = LazyGuide }: AppProps) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/"><Home /></Route>
        {GUIDE_PATHS.map((path) => (
          <Route key={path} path={path}><Guide path={path} /></Route>
        ))}
        <Route path="/app" component={AppRedirect} />
        <Route path="/aglabs" component={AppRedirect} />
        <Route path="/terms" component={Terms} />
        <Route path="/privacy" component={Privacy} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App({ home, guide }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ChatbotProvider>
          <ErrorBoundary>
            <Toaster />
            <Router home={home} guide={guide} />
          </ErrorBoundary>
        </ChatbotProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
