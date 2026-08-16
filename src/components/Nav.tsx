import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";

// Icons
import { Graph, Home3, type Icon, Logout, Profile, Receipt1, WalletAdd, DocumentText, Discover, Wallet1, WalletMinus, ProfileCircle, Element4 } from "iconsax-reactjs";

type NavSection = {
    id: string;
    title: string;
    icon: Icon;
    links: {
        href: string;
        icon: Icon;
        label: string;
        subText?: string;
    }[];
};

const NAV_LINKS: NavSection[] = [
    {
        id: "overview",
        title: "Overview",
        icon: Element4,
        links: [
            {
                href: "/dashboard",
                icon: Home3,
                label: "Dashboard",
            },
            {
                href: "/discover",
                icon: Discover,
                label: "Discover",
                subText: "New",
            },
        ],
    },
    {
        id: "portfolio",
        title: "Portfolio",
        icon: Graph,
        links: [
            {
                href: "/stakes",
                icon: Graph,
                label: "Stakes",
            },
            {
                href: "/strategies",
                icon: DocumentText,
                label: "Strategies",
                subText: "Pro",
            },
            {
                href: "/history",
                icon: Receipt1,
                label: "History",
            },
        ],
    },
    {
        id: "wallet",
        title: "Wallet & Funds",
        icon: Wallet1,
        links: [
            {
                href: "/deposit",
                icon: WalletAdd,
                label: "Deposit",
            },
            {
                href: "/withdraw",
                icon: WalletMinus,
                label: "Withdrawal",
            },
        ],
    },
    {
        id: "account",
        title: "Account",
        icon: ProfileCircle,
        links: [
            {
                href: "/profile",
                icon: Profile,
                label: "Profile",
            },
        ],
    },
];

const BOTTOM_NAV_LINKS = [
    { href: "/dashboard", icon: Home3, label: "Dashboard" },
    { href: "/deposit", icon: WalletAdd, label: "Deposit" },
    { href: "/stakes", icon: Graph, label: "Stakes" },
    { href: "/history", icon: Receipt1, label: "History" },
    { href: "/profile", icon: Profile, label: "Profile" },
];


export const SideNav = () => {

    const location = useLocation();

    return (
        <main className="hidden lg:block fixed bg-background border-border border-r lg:w-[20rem] h-dvh text-foreground">

            <p className="mt-3.5 px-4 pb-5 xl:pb-4 border-border border-b font-semibold text-xl xl:text-2xl tracking-tight">
                WEALTH-BOND <span className="text-primary">FINANCE</span>
            </p>

            {/* Navigation */}
            <div className="flex flex-col flex-1 gap-y-6 mt-6 p-4 overflow-y-auto">
                {NAV_LINKS.map((section) => {
                    const SectionIcon = section.icon;

                    return (
                        <div
                            key={section.id}
                            className="flex flex-col gap-y-3"
                        >
                            {/* Section title */}
                            <div className="flex items-center gap-x-2 px-2 font-semibold text-primary text-xs uppercase tracking-wide">
                                <SectionIcon
                                    className="size-4"
                                    variant="Bold"
                                />

                                <p>{section.title}</p>
                            </div>

                            {/* Links */}
                            <div className="flex flex-col gap-y-2">
                                {section.links.map((link) => {
                                    const LinkIcon = link.icon;

                                    const isActive =
                                        location.pathname === link.href;

                                    return (
                                        <Link
                                            key={link.label}
                                            to={link.href}
                                            activeProps={{
                                                className:
                                                    "bg-primary text-black font-semibold rounded-[3rem]",
                                            }}
                                        >
                                            <motion.button
                                                whileTap={{ scale: 0.98 }}
                                                className="flex items-center gap-x-3 hover:bg-primary/20 px-4 py-3 rounded-[3rem] w-full transition-all duration-300 cursor-pointer"
                                            >
                                                <LinkIcon
                                                    className="size-5"
                                                    variant={
                                                        isActive
                                                            ? "Bold"
                                                            : "Outline"
                                                    }
                                                />

                                                <p className="text-sm">
                                                    {link.label}
                                                </p>

                                                {link.subText && (
                                                    <div
                                                        className={`px-2.5 py-1 ml-auto text-[10px] font-semibold rounded-full
                                                        ${link.subText ===
                                                                "Live"
                                                                ? "bg-green-500 text-white animate-pulse"
                                                                : link.subText ===
                                                                    "Pro"
                                                                    ? "bg-purple-500 text-white"
                                                                    : link.subText ===
                                                                        "Hot"
                                                                        ? "bg-orange-500 text-white"
                                                                        : "bg-primary text-black"
                                                            }`}
                                                    >
                                                        {link.subText}
                                                    </div>
                                                )}
                                            </motion.button>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Logout */}
            <div className="p-4 border-border border-t">
                <Link
                    to="/logout"
                    activeProps={{
                        className:
                            "bg-primary text-black font-semibold rounded-[3rem]",
                    }}
                >
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-x-3 hover:bg-primary/20 px-4 py-3 rounded-[3rem] w-full transition-all duration-300 cursor-pointer"
                    >
                        <Logout className="size-5" />

                        <p className="text-sm">Logout</p>
                    </motion.button>
                </Link>
            </div>
        </main>
    );
}


type NavItem = {
    href: string;
    icon: React.ElementType;

    label: string;
}
const NavItem = ({ href, icon: Icon, label }: NavItem) => {
    const location = useLocation();
    const isActive = location.pathname === href;

    return (
        <Link to={href} className="relative">
            <motion.div layout className="relative flex items-center gap-x-1 p-1 border-border border-t rounded-full" transition={{ type: "spring", stiffness: 500, damping: 35 }}>
                {isActive && (
                    <motion.div layoutId="bottom-nav-active" className="absolute inset-0 bg-primary rounded-full" transition={{ type: "spring", stiffness: 500, damping: 35 }} />
                )}

                {/* Icon */}
                <motion.div layout className={`relative z-10 rounded-full p-1 ${isActive ? "text-primary-foreground" : "text-foreground hover:text-primary"}`} whileTap={{ scale: 0.9 }}>
                    <Icon size="24" variant="Bold" />
                </motion.div>

                {/* Label */}
                <AnimatePresence>
                    {isActive && (
                        <motion.p initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.2 }}
                            className="z-10 relative pr-3 font-semibold text-primary-foreground text-sm">
                            {label}
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>
        </Link>
    );
};

export const BottomNav = () => {
    return (
        <nav className="lg:hidden bottom-0 left-0 z-50 fixed bg-background p-2 border-border/50 border-t w-full">
            <div className="flex justify-between items-center bg-white dark:bg-black p-2 rounded-[2rem]">
                {BOTTOM_NAV_LINKS.map((item) => (
                    <NavItem key={item.label} {...item} />
                ))}
            </div>
        </nav>
    );
}