import { Link } from "@tanstack/react-router";

const Logo = () => {
    return (
        <Link to="/">
            <img
                src="/logo.png"
                alt="Wealth-Bond Finance"
                className="hidden dark:block size-8 md:size-10 xl:size-12"
            />
            <img
                src="/logo_dark.png"
                alt="Wealth-Bond Finance"
                className="dark:hidden h-8 md:h-10 xl:h-12"
            />
        </Link>
    );
}

export default Logo;