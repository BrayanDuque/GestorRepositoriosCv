import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";

const CvPage = lazy(() => import("./pages/CvPage"));
const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense
          fallback={
            <main className="grid min-h-screen place-items-center bg-slate-950 px-4 text-white">
              <div role="status" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200 shadow-xl">
                <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-sky-300" />
                Cargando página…
              </div>
            </main>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/:username" element={<Portfolio />} />
            <Route path="/:username/cv" element={<CvPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </QueryClientProvider>
  );
}