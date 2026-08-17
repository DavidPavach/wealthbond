// Components
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";


export default function Layout({ children }: { children: React.ReactNode }) {

    return (
        <div>
            {/* Navbar */}
            <Navbar />

            {/* Page Content */}
            <main>
                {children}
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}