import { Link } from "@tanstack/react-router";

// Icons
import { ArrowRight, ShieldTick } from "iconsax-reactjs";

const RegistrationSuccess = () => {
    return (
        <div className="flex flex-col items-center text-center">
            {/* Success mark */}
            <div className="relative mb-7">
                {/* Ambient glow */}
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />

                <div className="relative flex justify-center items-center bg-primary/10 border border-primary/30 rounded-full size-20">
                    <div className="flex justify-center items-center bg-primary shadow-[0_10px_35px_rgba(182,115,51,0.25)] rounded-full size-10 md:size-12 xl:size-14">
                        <ShieldTick className="size-5 md:size-6 xl:size-7 text-primary-foreground" variant="Bold" />
                    </div>
                </div>
            </div>

            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-3">
                <span className="bg-primary w-6 h-px" />
                <span className="font-semibold text-[9px] text-primary md:text-[10px] xl:text-[11px] tracking-[0.25em] md:">
                    ACCOUNT READY
                </span>
                <span className="bg-primary w-6 h-px" />
            </div>

            {/* Heading */}
            <h1 className="font-heading font-medium text-foreground text-2xl md:text-3xl xl:text-4xl sm:text-5xl leading-tight tracking-tight">
                Welcome to WealthBond.
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-md text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-6">
                Your account has been created successfully. Enter your dashboard to
                continue your journey toward smarter financial management.
            </p>

            {/* CTA */}
            <Link to="/dashboard" className="flex justify-center items-center gap-2 bg-primary hover:brightness-110 mt-8 px-6 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-full h-12 font-semibold text-[11px] text-primary-foreground md:text-xs xl:text-sm transition-all duration-200">
                Enter Dashboard
                <ArrowRight color="currentColor" />
            </Link>

            {/* Secondary information */}
            <div className="bg-muted/40 mt-8 p-4 border border-border rounded-xl w-full text-left">
                <div className="flex gap-3">
                    <div className="flex justify-center items-center bg-secondary mt-0.5 rounded-sm size-6 md:size-7 xl:size-8 shrink-0">
                        <ShieldTick variant="Bold" className="size-3 md:size-3.5 xl:size-4 text-secondary-foreground" />
                    </div>
                    <div>
                        <p className="font-medium text-[11px] md:text-xs xl:text-sm">
                            Your account is secure
                        </p>
                        <p className="mt-1 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs leading-5">
                            We've securely created your account. You can now enter your Wealth-Bond Finance dashboard.
                        </p>
                    </div>
                </div>
            </div>

            {/* Login reminder */}
            <p className="mt-7 text-[10px] text-muted-foreground md:text-[11px] xl:text-xs">
                Ready to Partner with us? Enter Dashboard?{" "}
                <Link to="/dashboard" className="font-medium text-primary hover:underline underline-offset-4">
                    Your Dashboard
                </Link>
            </p>
        </div>
    );
};

export default RegistrationSuccess;