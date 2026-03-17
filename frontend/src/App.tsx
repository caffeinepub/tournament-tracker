import { createRouter, RouterProvider, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { Toaster } from '@/components/ui/sonner';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import StudentProfile from './pages/StudentProfile';
import Tournaments from './pages/Tournaments';
import TournamentDetail from './pages/TournamentDetail';
import Participations from './pages/Participations';

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border py-4 px-6 text-center text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} TournaTrak — </span>
        <span>Built with ❤️ using </span>
        <a
          href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'tournament-tracker')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold hover:underline font-semibold"
        >
          caffeine.ai
        </a>
      </footer>
      <Toaster richColors theme="dark" />
    </div>
  ),
});

const dashboardRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Dashboard });
const studentsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/students', component: Students });
const studentProfileRoute = createRoute({ getParentRoute: () => rootRoute, path: '/students/$studentId', component: StudentProfile });
const tournamentsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/tournaments', component: Tournaments });
const tournamentDetailRoute = createRoute({ getParentRoute: () => rootRoute, path: '/tournaments/$tournamentId', component: TournamentDetail });
const participationsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/participations', component: Participations });

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  studentsRoute,
  studentProfileRoute,
  tournamentsRoute,
  tournamentDetailRoute,
  participationsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
