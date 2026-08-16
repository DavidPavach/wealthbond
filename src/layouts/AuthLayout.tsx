import { useRouterState } from "@tanstack/react-router";

// Components
import Logo from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

type AuthStep = {
    number: string;
    title: string;
    description: string;
    routes: string[];
};

type AuthPageContent = {
    eyebrow: string;
    title: string;
    description: string;
    steps: AuthStep[];
};

const authPages: Record<string, AuthPageContent> = {
    register: {
        eyebrow: "WELCOME TO WEALTH-BOND FINANCE",
        title: "Build your financial future with us.",
        description:
            "Create your Wealth-Bond Finance account and take the first step toward smarter financial management.",
        steps: [
            {
                number: "01",
                title: "Create your account",
                description: "Set up your Wealth-Bond Finance account",
                routes: ["create", "signup", "sign-up"],
            },
            {
                number: "02",
                title: "Verify your account",
                description: "Confirm your email address",
                routes: ["verify-email", "verify"],
            },
            {
                number: "03",
                title: "Complete your profile",
                description: "Tell us a little about yourself",
                routes: ["profile", "onboarding"],
            },
        ],
    },

    login: {
        eyebrow: "WELCOME BACK",
        title: "Your wealth, connected.",
        description:
            "Access your Wealth-Bond account and stay connected to everything that matters to your financial journey.",
        steps: [
            {
                number: "01",
                title: "Sign in to your account",
                description: "Enter your WealthBond credentials",
                routes: ["login", "sign-in", "signin"],
            },
            {
                number: "02",
                title: "Access your dashboard",
                description: "View your financial overview",
                routes: ["dashboard"],
            },
            {
                number: "03",
                title: "Manage your wealth",
                description: "Stay in control of your finances",
                routes: ["stake"],
            },
        ],
    },

    forgotPassword: {
        eyebrow: "ACCOUNT RECOVERY",
        title: "Let's get you back in.",
        description:
            "Don't worry. We'll help you securely recover access to your Wealth-Bond account.",
        steps: [
            {
                number: "01",
                title: "Recover your account",
                description: "Enter your registered email",
                routes: ["forgot-password", "forgot"],
            },
            {
                number: "02",
                title: "Verify your identity",
                description: "Confirm your recovery request",
                routes: ["verify-reset", "verify"],
            },
            {
                number: "03",
                title: "Create a new password",
                description: "Secure your account again",
                routes: ["reset-password", "reset"],
            },
        ],
    },

    resetPassword: {
        eyebrow: "ACCOUNT RECOVERY",
        title: "Secure your account.",
        description:
            "Choose a strong new password to keep your Wealth-Bond account protected.",
        steps: [
            {
                number: "01",
                title: "Recover your account",
                description: "Confirm your recovery request",
                routes: ["forgot-password"],
            },
            {
                number: "02",
                title: "Verify your identity",
                description: "Confirm your recovery code",
                routes: ["verify-reset"],
            },
            {
                number: "03",
                title: "Create a new password",
                description: "Set your new password",
                routes: ["reset-password", "reset"],
            },
        ],
    },

    verifyEmail: {
        eyebrow: "ACCOUNT VERIFICATION",
        title: "Almost there.",
        description:
            "Verify your email address to activate your Wealth-Bond account and continue.",
        steps: [
            {
                number: "01",
                title: "Create your account",
                description: "Your account has been created",
                routes: ["register", "signup"],
            },
            {
                number: "02",
                title: "Verify your account",
                description: "Confirm your email address",
                routes: ["verify-email", "verify"],
            },
            {
                number: "03",
                title: "Complete your profile",
                description: "Finish setting up your account",
                routes: ["profile", "onboarding"],
            },
        ],
    },
};

const getPageKey = (pathname: string): keyof typeof authPages => {

    const normalizedPath = pathname.toLowerCase();

    if (
        normalizedPath.includes("forgot-password") ||
        normalizedPath.includes("forgot")
    ) {
        return "forgotPassword";
    }

    if (
        normalizedPath.includes("reset-password") ||
        normalizedPath.includes("reset")
    ) {
        return "resetPassword";
    }

    if (
        normalizedPath.includes("verify-email") ||
        normalizedPath.includes("verify")
    ) {
        return "verifyEmail";
    }

    if (
        normalizedPath.includes("create")
    ) {
        return "register";
    }

    return "login";
};

const isActiveStep = (step: AuthStep, pathname: string) => {

    const normalizedPath = pathname.toLowerCase();
    return step.routes.some((route) =>
        normalizedPath.includes(route.toLowerCase())
    );
};

const AuthLayout = ({ children }: { children: React.ReactNode }) => {

    const pathname = useRouterState({
        select: (state) => state.location.pathname,
    });

    const pageKey = getPageKey(pathname);
    const page = authPages[pageKey];

    return (
        <main className="relative flex justify-center items-center">
            <div className="top-4 right-4 z-20 absolute">
                <ThemeToggle />
            </div>

            <div className="grid lg:grid-cols-[minmax(400px,0.9fr)_minmax(480px,1fr)] w-full min-h-dvh overflow-hidden">

                <section className="hidden relative lg:flex bg-background overflow-hidden">

                    {/* Ambient bronze glow */}
                    <div className="-top-40 -left-32 absolute bg-primary/30 blur-[120px] rounded-full size-[500px] pointer-events-none" />

                    {/* Emerald ambient glow */}
                    <div className="-right-40 -bottom-40 absolute bg-secondary/20 blur-[120px] rounded-full size-[450px] pointer-events-none" />

                    {/* Subtle grid */}
                    <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" />

                    {/* Decorative border */}
                    <div className="absolute inset-4 border border-border rounded-xl pointer-events-none" />

                    <div className="z-10 relative flex flex-col justify-between p-4 md:p-6 xl:p-8 w-full">

                        {/* Brand */}
                        <div>
                            <div className="flex items-center gap-3">
                                <Logo />
                                <div>
                                    <p className="font-heading text-base md:text-lg xl:text-xl tracking-[0.18em]">
                                        WEALTH-BOND
                                    </p>
                                    <p className="mt-[-2px] font-medium text-[8px] text-primary md:text-[9px] xl:text-[10px] tracking-[0.38em]">
                                        FINANCE
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Main message */}
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <span className="bg-primary w-10 h-px" />
                                <span className="font-semibold text-[10px] text-primary tracking-[0.25em]">
                                    {page.eyebrow}
                                </span>
                            </div>

                            <h1 className="max-w-md font-heading font-medium text-3xl md:text-4xl xl:text-5xl leading-[1.05] tracking-tight">
                                {page.title}
                            </h1>

                            <p className="mt-5 max-w-md text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-6">
                                {page.description}
                            </p>

                            {/* Progress */}
                            <div className="space-y-3 mt-10">
                                {page.steps.map((step) => {
                                    const active = isActiveStep(step, pathname);
                                    return (
                                        <div
                                            key={step.number}
                                            className={` group flex items-center gap-4 rounded-xl border px-4 py-3.5 transition-all
                                                duration-200
                                                ${active ? "border-primary/50 bg-primary text-primary-foreground shadow-[0_10px_40px_rgba(182,115,51,0.15)]"
                                                    : "border-border bg-muted text-muted-foreground hover:border-primary/20 hover:bg-background/5"
                                                }`}>
                                            <span
                                                className={` flex size-6 md:size-6.5 xl:size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold
                                                    ${active ? "bg-background text-foreground" : "bg-muted text-muted-foreground"} `}>
                                                {step.number}
                                            </span>

                                            <div className="min-w-0">
                                                <p className={`text-sm font-medium${active ? "text-primary-foreground" : "text-foreground"}`}>
                                                    {step.title}
                                                </p>

                                                <p className={`mt-0.5 text-xs ${active ? "text-primary-foreground/65" : "text-muted-foreground"} `}>
                                                    {step.description}
                                                </p>
                                            </div>

                                            {active && (
                                                <div className="bg-background ml-auto rounded-full size-2" />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="flex justify-center items-center bg-background px-5 sm:px-8 lg:px-12 xl:px-20 py-16 min-w-0">
                    {children}
                </section>
            </div>
        </main>
    );
};

export default AuthLayout;