// Components
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";


export default function Layout({ children }: { children: React.ReactNode }) {

    return (
        <main>

            {/* Navbar */}
            <Navbar />

            {/* Page Content */}
            <section>
                {children}
            </section>

            {/* Footer */}
            <Footer />
        </main>
    );
}