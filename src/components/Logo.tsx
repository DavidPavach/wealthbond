import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

const Logo = ({ classNames }: { classNames?: string }) => {
    return (
        <Link to="/">
            <img
                src="/logo.png"
                alt="Wealth-Bond Finance"
                className={cn("hidden dark:block size-8 md:size-10 xl:size-12", classNames)}
            />
            <img
                src="/logo_dark.png"
                alt="Wealth-Bond Finance"
                className={cn("dark:hidden h-8 md:h-10 xl:h-12", classNames)}
            />
        </Link>
    );
}

export default Logo;