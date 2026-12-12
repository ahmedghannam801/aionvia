/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { CareerProvider, useCareer } from './context/CareerContext';
import { FeedbackProvider } from './context/FeedbackContext';
import { FeedbackInvitationHost } from './components/feedback/FeedbackInvitationHost';
import { AppShell } from './components/layout/AppShell';
import { AdminRouteGuard } from './components/admin/AdminRouteGuard';
import { AuthModal } from './components/auth/AuthModal';
import { ConsentGate } from './components/auth/ConsentGate';
import { PasswordRecoveryModal } from './components/auth/PasswordRecoveryModal';
import { LandingView } from './components/views/LandingView';
import { Logo } from './components/brand/Logo';
import { Skeleton } from './components/ui/Skeleton';
import { ViewErrorBoundary } from './components/ui/ViewErrorBoundary';
import { FirstRunGuideHost } from './components/onboarding/FirstRunGuide';
import { ScreenTourHost } from './components/onboarding/ScreenTour';
import { buildRouteHash, isKnownRoute, parseRouteHash, resolveRouteAlias, resolveRouteId } from './lib/routing';
import { refreshRoute } from './lib/useRouteParams';
import { analyticsPathForRoute, trackPageView } from './lib/analytics';
import { applyRouteMeta, routeMetaFor } from './lib/seo';
import { shouldForceOnboarding } from '../shared/onboarding';

/**
 * The authenticated experience is loaded on demand.
 *
 * A visitor who only sees the landing page should not download the CV studio,
 * the interview trainer and the settings screens to look at a headline. Each
 * view is a separate chunk that is fetched the first time it is opened, and
 * the hashed chunks are served with a one-year immutable cache header.
 */
const OnboardingView = lazy(() => import('./components/views/OnboardingView').then((m) => ({ default: m.OnboardingView })));
const DashboardView = lazy(() => import('./components/views/DashboardView').then((m) => ({ default: m.DashboardView })));
const MyCareerView = lazy(() => import('./components/views/MyCareerView').then((m) => ({ default: m.MyCareerView })));
const CareerSetupView = lazy(() => import('./components/views/CareerSetupView').then((m) => ({ default: m.CareerSetupView })));
const CareerAnalysisView = lazy(() => import('./components/views/CareerAnalysisView').then((m) => ({ default: m.CareerAnalysisView })));
const CareerPlanView = lazy(() => import('./components/views/CareerPlanView').then((m) => ({ default: m.CareerPlanView })));
const SkillsCenterView = lazy(() => import('./components/views/SkillsCenterView').then((m) => ({ default: m.SkillsCenterView })));
const SkillAssessmentView = lazy(() => import('./components/views/SkillAssessmentView').then((m) => ({ default: m.SkillAssessmentView })));
const RoadmapView = lazy(() => import('./components/views/RoadmapView').then((m) => ({ default: m.RoadmapView })));
const LearningCenterView = lazy(() => import('./components/views/LearningCenterView').then((m) => ({ default: m.LearningCenterView })));
const ExperienceHubView = lazy(() => import('./components/views/ExperienceHubView').then((m) => ({ default: m.ExperienceHubView })));
const ProjectsView = lazy(() => import('./components/views/ProjectsView').then((m) => ({ default: m.ProjectsView })));
const VolunteerView = lazy(() => import('./components/views/VolunteerView').then((m) => ({ default: m.VolunteerView })));
const EvidenceView = lazy(() => import('./components/views/EvidenceView').then((m) => ({ default: m.EvidenceView })));
const CVStudioView = lazy(() => import('./components/views/CVStudioView').then((m) => ({ default: m.CVStudioView })));
const JobsView = lazy(() => import('./components/views/JobsView').then((m) => ({ default: m.JobsView })));
const JobDiscoveryView = lazy(() => import('./components/views/JobDiscoveryView').then((m) => ({ default: m.JobDiscoveryView })));
const ApplicationsView = lazy(() => import('./components/views/ApplicationsView').then((m) => ({ default: m.ApplicationsView })));
const InterviewsView = lazy(() => import('./components/views/InterviewsView').then((m) => ({ default: m.InterviewsView })));
const ProgressView = lazy(() => import('./components/views/ProgressView').then((m) => ({ default: m.ProgressView })));
const ReferralsView = lazy(() => import('./components/views/ReferralsView').then((m) => ({ default: m.ReferralsView })));
const SettingsView = lazy(() => import('./components/views/SettingsView').then((m) => ({ default: m.SettingsView })));
const PublicProfileView = lazy(() => import('./components/views/PublicProfileView').then((m) => ({ default: m.PublicProfileView })));
const ProfileView = lazy(() => import('./components/views/ProfileView').then((m) => ({ default: m.ProfileView })));
const DocumentsView = lazy(() => import('./components/views/DocumentsView').then((m) => ({ default: m.DocumentsView })));
const ActivityView = lazy(() => import('./components/views/ActivityView').then((m) => ({ default: m.ActivityView })));
const AdminCenterView = lazy(() => import('./components/views/AdminCenterView').then((m) => ({ default: m.AdminCenterView })));

/**
 * Extracts the username from `#/profile/<username>`. A plain `#/profile` is
 * the signed-in user's own profile and therefore not a public link.
 */
const readPublicProfileUsername = (): string | null =>
  parseRouteHash(window.location.hash).publicUsername;

/**
 * The placeholder shown while a view chunk is being fetched.
 *
 * It reserves the shape of the panel that is about to arrive, so the layout
 * settles into place instead of jumping, and it uses a calm branded shimmer
 * rather than a spinner.
 */
function ViewFallback() {
  const { t } = useCareer();
  return (
    <div className="space-y-4" role="status" aria-live="polite">
      <span className="sr-only">{t('Loading…')}</span>
      <Skeleton className="h-8 w-64" widthClassName="w-64" />
      <Skeleton className="h-40 w-full" widthClassName="w-full" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-24 w-full" widthClassName="w-full" />
        ))}
      </div>
    </div>
  );
}

function AppRoutes() {
  const {
    profile,
    setActiveView,
    currentUser,
    isAuthReady,
    hydrationError,
    isHydrated,
    consentRequired,
    consentError,
    setAuthModalOpen,
    setCopilotOpen,
    settings,
    t,} = useCareer();
  const [introOpen, setIntroOpen] = useState(false);
  const [currentView, setCurrentView] = useState<string>(() => {
    // A deep link has to survive a refresh, so the hash is resolved against
    // the known routes on the very first render — before the session has
    // even been restored. A hash that names nothing falls back to the
    // landing page until hydration says otherwise.
    // A route that has moved inside another view (the CV Analyzer, which now
    // lives on the CV Studio's analysis tab) resolves to where it lives.
    const alias = resolveRouteAlias(parseRouteHash(window.location.hash).route);
    if (alias) return alias.route;
    const resolved = resolveRouteId(window.location.hash, '');
    if (resolved) return resolved;
    return profile.onboardingCompleted ? 'dashboard' : 'landing';
  });
  const [publicUsername, setPublicUsername] = useState<string | null>(
    readPublicProfileUsername
  );
  const navigateTo = (view: string) => {
    // A view that has moved inside another one is navigated to where it
    // lives now, so the navigation never points at a screen that is gone.
    const alias = resolveRouteAlias(view);
    if (alias) {
      setCurrentView(alias.route);
      setActiveView(alias.route);
      window.location.hash = buildRouteHash(alias.route, alias.params);
      return;
    }
    setCurrentView(view);
    setActiveView(view);
    window.location.hash = buildRouteHash(view);
  };

  // Sync hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteHash(window.location.hash);
      const publicName = parsed.publicUsername;
      setPublicUsername(publicName);

      if (publicName) {
        setCurrentView('profile');
        setActiveView('profile');
        return;
      }

      // A route that has moved inside another view is followed to where it
      // lives now. The URL is rewritten so the address bar, a refresh and a
      // shared link all agree with what is on screen.
      const alias = resolveRouteAlias(parsed.route);
      if (alias) {
        window.history.replaceState(null, '', buildRouteHash(alias.route, alias.params));
        refreshRoute();
        setCurrentView(alias.route);
        setActiveView(alias.route);
        return;
      }

      // A hash the application does not recognise falls back to the
      // dashboard, and the URL is corrected so it says what is on screen.
      if (!isKnownRoute(parsed.route)) {
        if (parsed.route) {
          window.history.replaceState(null, '', buildRouteHash('dashboard'));
        }
        if (currentView !== 'dashboard') {
          setCurrentView('dashboard');
          setActiveView('dashboard');
        }
        return;
      }

      if (parsed.route !== currentView) {
        setCurrentView(parsed.route);
        setActiveView(parsed.route);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentView, setActiveView]);

  // A link to a view that has moved inside another one is corrected on the
  // first render as well. The hash-change listener above only fires when the
  // address changes, so a page opened straight from such a link would keep the
  // old address even though the right screen is already on it.
  useEffect(() => {
    const alias = resolveRouteAlias(parseRouteHash(window.location.hash).route);
    if (!alias) return;
    window.history.replaceState(null, '', buildRouteHash(alias.route, alias.params));
    refreshRoute();
  }, []);

  useEffect(() => {
    const parsed = parseRouteHash(window.location.hash);
    if (currentView === 'profile' && parsed.params.section === 'certifications') {
      document.getElementById('profile-certifications')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentView]);

  // Document metadata and the page view of the current route.
  //
  // The application is one document served from one address, so the metadata
  // is written by the client as the route changes: the landing page may be
  // indexed, every signed-in view is marked `noindex, nofollow`, and the
  // canonical link always points at the home page.
  //
  // The page view is reported here rather than by the tag's automatic
  // behaviour, so that exactly one page view is sent per view the visitor
  // actually opens. The reported path is built from the route, so a public
  // profile's username never reaches the analytics property.
  useEffect(() => {
    const isPublicProfile = Boolean(publicUsername);
    // The title and the description follow the interface language, so the tab
    // reads Arabic in Arabic mode. The language is a dependency: switching it
    // rewrites the metadata of the view already on screen.
    const language = settings.language === 'ar' ? 'ar' : 'en';
    const meta = routeMetaFor(currentView, { isPublicProfile, language });
    applyRouteMeta(meta);
    trackPageView(analyticsPathForRoute(currentView, publicUsername), meta.title);
  }, [currentView, publicUsername, settings.language]);

  // Once a session exists, `landing` is no longer a valid in-app view. Leaving
  // it in place made the shell breadcrumb read "Landing" over the dashboard and
  // stranded new users on the dashboard instead of the onboarding flow.
  //
  // The onboarding decision waits for hydration: the pre-hydration profile is
  // empty, so acting on `onboardingCompleted` immediately would flash the
  // onboarding wizard in front of an existing user.
  //
  // The status, not the legacy boolean, decides. A skipped tour stores
  // `onboarding_completed = false` on purpose, because skipping is not
  // completion; using the boolean here would drag the user back into the tour
  // on every sign-in. `shouldForceOnboarding` treats completed and skipped as
  // "do not force", and started or never-started as "resume".
  const forceOnboarding = shouldForceOnboarding({
    status: profile.onboardingStatus,
    completed: profile.onboardingCompleted,
  });

  useEffect(() => {
    if (!currentUser || currentView === 'onboarding') return;

    if (!isHydrated) {
      if (currentView === 'landing') {
        setCurrentView('dashboard');
        setActiveView('dashboard');
        window.location.hash = buildRouteHash('dashboard');
      }
      return;
    }

    if (forceOnboarding) {
      setCurrentView('onboarding');
      setActiveView('onboarding');
      window.location.hash = buildRouteHash('onboarding');
    } else if (currentView === 'landing') {
      setCurrentView('dashboard');
      setActiveView('dashboard');
      window.location.hash = buildRouteHash('dashboard');
    }
  }, [currentUser, isHydrated, forceOnboarding, currentView, setActiveView]);


  // B.4 finding C-1 (session gate).
  //
  // The application used to render the authenticated AppShell for any
  // visitor. An anonymous user therefore saw the whole dashboard — a demo
  // persona, a demo roadmap, demo applications — and could browse every
  // authenticated view without a session.
  //
  // The gate has three states:
  //   * the session is still being restored -> a neutral loader;
  //   * there is no session                -> the landing page only, with the
  //                                            sign-in dialog offered;
  //   * there is a session                 -> the authenticated experience.
  if (!isAuthReady && !publicUsername) {
    return (
      <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Logo variant="icon" className="h-9 w-9" alt="" />
          <div className="text-xs text-[var(--text-muted)]">{t('Restoring your session…')}</div>
        </div>
      </div>
    );
  }

  // Public profile share link. It is intentionally checked before the auth
  // gate because the link is meant for people without an account.
  if (publicUsername) {
    return (
      <Suspense fallback={<ViewFallback />}>
        <PublicProfileView
          username={publicUsername}
          onBack={() => {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
            setPublicUsername(null);
            const nextView = currentUser ? 'dashboard' : 'landing';
            setCurrentView(nextView);
            setActiveView(nextView);
          }}
        />
      </Suspense>
    );
  }

  // Landing view
  if (!currentUser) {
    return (
      <>
        <LandingView
          onStartOnboarding={() => setAuthModalOpen(true)}
          onExploreRoles={() => setAuthModalOpen(true)}
          onOpenDashboard={() => setAuthModalOpen(true)}
        />
        <AuthModal />
      </>
    );
  }

  // The consent gate.
  //
  // The server refuses every protected route until the user has accepted the
  // current Terms & Conditions and Privacy Policy, so there is nothing behind
  // this screen that could work. It replaces the application rather than
  // sitting over it, and it is shown before the onboarding flow, because
  // onboarding is a protected screen too.
  if (consentRequired || consentError) {
    return (
      <>
        <ConsentGate />
        <AuthModal />
      </>
    );
  }

  // Progressive Onboarding
  if (currentView === 'onboarding') {
    return (
      <>
        <Suspense fallback={<ViewFallback />}>
          <OnboardingView
            onComplete={() => navigateTo('dashboard')}
          />
        </Suspense>
        <AuthModal />
      </>
    );
  }

  // Authenticated In-App Experience
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView onNavigate={navigateTo} onOpenCopilot={() => setCopilotOpen(true)} />;
      case 'my-career':
        return <MyCareerView onNavigate={navigateTo} />;
      case 'roles':
        return <CareerSetupView onNavigate={navigateTo} />;
      case 'analysis':
        return <CareerAnalysisView onNavigate={navigateTo} />;
      case 'plan':
        return <CareerPlanView onNavigate={navigateTo} />;
      case 'roadmap':
        return <RoadmapView onNavigate={navigateTo} />;
      case 'skills':
        return <SkillsCenterView />;
      case 'assessment':
        return <SkillAssessmentView onNavigate={navigateTo} />;
      case 'learning':
        return <LearningCenterView />;
      case 'experiences':
        return <ExperienceHubView />;
      case 'projects':
        return <ProjectsView />;
      case 'volunteer':
        return <VolunteerView onNavigate={navigateTo} />;
      case 'evidence':
        return <EvidenceView />;
      case 'cv-studio':
        return <CVStudioView onNavigate={navigateTo} />;
      case 'documents':
        return <DocumentsView onNavigate={navigateTo} />;
      case 'jobs':
        return <JobsView onNavigate={navigateTo} />;
      case 'job-discovery':
        return <JobDiscoveryView onNavigate={navigateTo} />;
      case 'applications':
        return <ApplicationsView />;
      case 'interviews':
        return <InterviewsView />;
      case 'profile':
        return <ProfileView onNavigate={navigateTo} />;
      case 'activity':
        return <ActivityView onNavigate={navigateTo} />;
      case 'progress':
        return <ProgressView />;
      case 'referrals':
        return <ReferralsView />;
      case 'settings':
        return <SettingsView onNavigate={navigateTo} />;
      case 'admin':
        // The administrative surface is mounted only for a verified
        // administrator. The guard asks the server who the caller is, so a
        // normal user and a signed-out visitor never reach admin
        // functionality at all.
        return (
          <AdminRouteGuard>
            <AdminCenterView />
          </AdminRouteGuard>
        );
      default:
        return <DashboardView onNavigate={navigateTo} onOpenCopilot={() => setCopilotOpen(true)} />;
    }
  };

  return (
    <>
      <AppShell currentView={currentView} onNavigate={navigateTo}>
        {hydrationError && (
          <div
            role="alert"
            className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--color-warning)]/25 bg-[var(--color-warning)]/10 p-3 text-sm text-[var(--color-warning)]"
          >
            <span className="flex-1">
              Some of your career data could not be loaded. Nothing was changed. Check your
              connection and try again.
            </span>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg border border-[var(--color-warning)]/30 px-3 py-1.5 text-xs font-semibold hover:bg-[var(--color-warning)]/10"
            >
              {t('Retry')}
            </button>
          </div>
        )}
        <Suspense fallback={<ViewFallback />}>
          <ViewErrorBoundary resetKey={currentView}>{renderView()}</ViewErrorBoundary>
        </Suspense>
      </AppShell>
      {/* The first-run guide. It is mounted outside the shell so it can sit
          over the whole application, it decides for itself whether this
          account has already seen it, and the answer is kept on the server. */}
      <FirstRunGuideHost onOpenChange={setIntroOpen} />
      {/* The two-step tour of the screen in front of them, after the intro. */}
      <ScreenTourHost currentView={currentView} suppressed={introOpen} />
      {/* The contextual feedback invitation. It decides for itself whether
          this view and this account are eligible, and it never opens over a
          dialog. */}
      <FeedbackInvitationHost currentView={currentView} />
      {/* B.4 finding C-2: the AuthModal existed and was fully functional but
          was never mounted, so there was no way to sign in or sign up. */}
      <AuthModal />
    </>
  );
}

function AppContent() {
  return (
    <>
      <AppRoutes />
      {/* The recovery modal is outside the route tree so it can appear over
          the landing page, onboarding, or the authenticated shell. */}
      <PasswordRecoveryModal />
    </>
  );
}

export default function App() {
  return (
    <CareerProvider>
      <FeedbackProvider>
        <AppContent />
      </FeedbackProvider>
    </CareerProvider>
  );
}
