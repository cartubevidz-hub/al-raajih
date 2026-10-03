import { useEffect, useRef, type ReactNode } from "react";
import { ClerkProvider, Show, SignIn, SignUp, useClerk, useUser } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { ErrorBoundary } from "@/components/error-boundary";
import { AuthFrame } from "@/components/auth-frame";
import CoursePlatform from "@/components/course-platform/CoursePlatform";
import TeacherStudio from "@/components/teacher-studio/TeacherStudio";
import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getGetPortalAccessQueryKey, useGetPortalAccess } from "@workspace/api-client-react";
import CoursePage from "@/pages/course";
import NotFound from "@/pages/not-found";
import { Redirect, Route, Switch, useLocation, Router as WouterRouter } from "wouter";
import "@/styles/auth.css";

const queryClient = new QueryClient();
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

// Keep these host-aware Clerk values aligned with the production proxy setup.
const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY. Configure Clerk before starting the course app.");
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: INSTITUTE_LOGO_URL,
  },
  variables: {
    colorPrimary: "#454b3c",
    colorForeground: "#242720",
    colorMutedForeground: "#68695d",
    colorDanger: "#8a3b2c",
    colorBackground: "#f8f5ed",
    colorInput: "#fffdf8",
    colorInputForeground: "#242720",
    colorNeutral: "#cfc9b8",
    fontFamily: "'DM Sans', sans-serif",
    borderRadius: "2px",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-[#f8f5ed] rounded-none w-[440px] max-w-full overflow-hidden border border-[#ded9ca] shadow-[0_24px_70px_rgba(48,41,29,0.12)]",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "font-serif text-[#242720]",
    headerSubtitle: "text-[#68695d]",
    socialButtonsBlockButtonText: "text-[#242720]",
    formFieldLabel: "text-[#454b3c]",
    footerActionLink: "text-[#454b3c]",
    footerActionText: "text-[#68695d]",
    dividerText: "text-[#68695d]",
    identityPreviewEditButton: "text-[#454b3c]",
    formFieldSuccessText: "text-[#454b3c]",
    alertText: "text-[#8a3b2c]",
    logoBox: "h-12",
    logoImage: "max-h-10 w-auto brightness-0 opacity-80",
    socialButtonsBlockButton: "border-[#cfc9b8] bg-[#fffdf8] hover:bg-[#f1ecdf]",
    formButtonPrimary: "bg-[#454b3c] text-[#f8f5ed] hover:bg-[#353a2e]",
    formFieldInput: "border-[#cfc9b8] bg-[#fffdf8] text-[#242720]",
    footerAction: "text-[#68695d]",
    dividerLine: "bg-[#ded9ca]",
    alert: "border-[#8a3b2c] bg-[#f7ece7]",
    otpCodeFieldInput: "border-[#cfc9b8] bg-[#fffdf8] text-[#242720]",
    formFieldRow: "text-[#242720]",
    main: "text-[#242720]",
  },
};

function HomeRedirect() {
  return (
    <>
      <Show when="signed-in"><Redirect to="/portal" /></Show>
      <Show when="signed-out"><CoursePage /></Show>
    </>
  );
}

function PortalSpace({ expectedDestination }: { expectedDestination?: "/learn" | "/teacher" }) {
  const { user, isLoaded } = useUser();
  const { data, isLoading, error, refetch } = useGetPortalAccess({
    query: { queryKey: getGetPortalAccessQueryKey(), enabled: isLoaded && !!user, retry: 1 },
  });

  if (!isLoaded) return <div className="course-auth-loading">Checking your account…</div>;
  if (!user) return <Redirect to="/sign-in" />;
  if (isLoading) return <div className="course-auth-loading">Opening your portal…</div>;
  if (error) {
    return (
      <div className="course-auth-loading">
        <h1>Your portal</h1>
        <p role="alert">{error.message}</p>
        <button onClick={() => void refetch()}>Try again</button>
      </div>
    );
  }
  if (!data) return <div className="course-auth-loading">Your portal is not available right now.</div>;
  if (!expectedDestination || expectedDestination !== data.destination) {
    return <Redirect to={data.destination} />;
  }

  if (data.destination === "/teacher") {
    return <TeacherStudio key={user.id} />;
  }

  return <CoursePlatform key={user.id} userId={user.id} />;
}

function PortalRedirect() {
  return <PortalSpace />;
}

function LearningSpace() {
  return (
    <PortalSpace expectedDestination="/learn" />
  );
}

function TeacherSpace() {
  return <PortalSpace expectedDestination="/teacher" />;
}

function SignInPage() {
  return (
    <AuthFrame eyebrow="RETURN TO YOUR STUDY" title="Welcome back.">
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
        forceRedirectUrl={`${basePath}/portal`}
      />
    </AuthFrame>
  );
}

function SignUpPage() {
  return (
    <AuthFrame eyebrow="BEGIN YOUR STUDY" title="Create your account.">
      <div className="auth-signup-stack">
        <SignUp
          routing="path"
          path={`${basePath}/sign-up`}
          signInUrl={`${basePath}/sign-in`}
          forceRedirectUrl={`${basePath}/portal`}
        />
        <p className="auth-signup-note">Students can sign up here. Teachers need an invitation from an existing teacher.</p>
      </div>
    </AuthFrame>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const client = useQueryClient();
  const previousUserId = useRef<string | null | undefined>(undefined);

  useEffect(() => addListener(({ user }) => {
    const userId = user?.id ?? null;
    if (previousUserId.current !== undefined && previousUserId.current !== userId) {
      client.clear();
    }
    previousUserId.current = userId;
  }), [addListener, client]);

  return null;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function ClerkRoutes() {
  const [, setLocation] = useLocation();
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: { start: { title: "Welcome back", subtitle: "Sign in to continue your guided study." } },
        signUp: { start: { title: "Create your account", subtitle: "Set up your Al-Raajih study space." } },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <ClerkQueryClientCacheInvalidator />
      <RoutedErrorBoundary>
        <Switch>
          <Route path="/" component={HomeRedirect} />
          <Route path="/portal" component={PortalRedirect} />
          <Route path="/sign-in/*?" component={SignInPage} />
          <Route path="/sign-up/*?" component={SignUpPage} />
          <Route path="/learn" component={LearningSpace} />
          <Route path="/teacher" component={TeacherSpace} />
          <Route component={NotFound} />
        </Switch>
      </RoutedErrorBoundary>
    </ClerkProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={basePath}>
          <ClerkRoutes />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
