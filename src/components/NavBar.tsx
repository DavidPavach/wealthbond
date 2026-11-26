import { useState } from "react";
import { Link } from "@tanstack/react-router";

// UIs
import GTranslate from "./GTranslate";

// Assets and Icons
import { NAV } from "@/assets";
import { CloseSquare, Element3 } from "iconsax-reactjs";
import Logo from "./Logo";

export default function Navbar() {

    const [open, setOpen] = useState<boolean>(false);

  return (
      <>
        <GTranslate />
        <header className="top-0 z-50 fixed inset-x-0 bg-background/70 backdrop-blur-xl border-b hairline">
            <div className="flex justify-between items-center mx-auto px-4 md:px-6 lg:px-8 xl:px-10 max-w-screen-2xl h-[72px]">
                <Link to="/" className="flex items-center gap-x-1">
                    <Logo classNames="size-6 md:size-7 xl:size-8" />
                    <span className="font-heading text-xl md:text-2xl xl:text-3xl tracking-tight">Wealth-bond</span>
                    <span className="mt-1 text-primary eyebrow">Finance</span>
                </Link>

                <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
                    {NAV.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            activeProps={{
                                className: "font-semibold text-foreground"
                            }}
                            className={`relative text-sm transition-colors text-muted-foreground hover:text-foreground hover:font-medium }`
                            }
                        >
                            {({ isActive }: { isActive: boolean }) => (
                                <>
                                    {item.label}
                                    {isActive && (
                                        <span className="-bottom-2 left-1/2 absolute bg-primary rounded-full w-1 h-1 -translate-x-1/2" />
                                    )}
                                </>
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        to="/create" search={{ ref: undefined }}
                        className="hidden md:inline-flex items-center bg-primary px-6 py-2.5 rounded-full font-semibold text-primary-foreground text-xs hover:scale-[1.03] transition-transform"
                    >
                        Explore Strategies
                    </Link>
                    <button
                        onClick={() => setOpen(!open)}
                        className="lg:hidden p-2 text-foreground cursor-pointer"
                        aria-label={open ? "Close menu" : "Open menu"}
                    >
                        {open ? <CloseSquare variant="Bold" className="size-5 md:size-6 hover:text-destructive duration-200" /> : <Element3 variant="Bold" className="size-5 md:size-6" />}
                    </button>
                </div>
            </div>

            {
                open && (
                    <nav className="lg:hidden bg-background/95 px-6 py-6 border-t hairline" aria-label="Mobile">
                        {NAV.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setOpen(false)}
                                className="block py-3 last:border-0 border-b hover:text-primary text-base hover:scale-95 duration-200 hairline"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            to='/create' search={{ ref: undefined }}
                            onClick={() => setOpen(false)}
                            className="block py-3 last:border-0 border-b hover:text-primary text-base hover:scale-95 duration-200 hairline"
                        >
                            Get Started
                        </Link>
                    </nav>
                )
            }
      </header>
      </>

    );
}
