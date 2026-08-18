import { Navigate } from "@tanstack/react-router";

// Component
import { BottomNav, SideNav } from "@/components/AdminNav";
import AdminHeader from "@/components/AdminHeader";

// Utils
import { isAdmin } from "@/lib/token";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {

    if (!isAdmin()) {
        <Navigate to="/unauthorized" />;
    }
    
    return (
        <main className="flex flex-col">
            <section className="flex">
                <div className="hidden lg:block lg:w-[20rem]">
                    <SideNav />
                </div>
                <aside className="flex-1 min-w-0">
                    <AdminHeader />
                    <section className="mb-20 md:mb-0 p-2 md:p-4 xl:p-6 overflow-y-auto">
                        {children}
                    </section>
                </aside>
            </section>
            <BottomNav />
        </main>
    );
}

export default AdminLayout;