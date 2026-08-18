// Services and Libs
import { useSocket } from "@/services/socket.service";
import { getId } from "@/lib/token";

//Component
import { BottomNav, SideNav } from "@/components/Nav";
import Header from "@/components/Header";
import WhatsApp from "@/components/WhatsApp";

const UserLayout = ({ children }: { children: React.ReactNode }) => {

    const userId = getId();
    useSocket(userId ?? "");


    return (
        <main className="flex flex-col">
            <WhatsApp />
            <section className="mb-10 lg:mb-0">
                <SideNav />
                <main className="mainWidth">
                    <Header />
                    <section className="mb-10 md:mb-0 p-2 md:p-4 xl:p-6 overflow-y-auto">
                        {children}
                    </section>
                </main>
            </section>
            <BottomNav />
        </main>
    );
}

export default UserLayout;