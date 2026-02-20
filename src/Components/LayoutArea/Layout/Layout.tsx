import { Header } from "../Header/Header";
import { Menu } from "../Menu/Menu";
import { Routing } from "../Routing/Routing";
import "./Layout.css";

export function Layout() {
    return (
        <div className="Layout">
            
            {/* Fixed Navigation Elements */}
            <Header />
            <Menu />

            {/* Main Content Area - Pushed by CSS to avoid overlap */}
            <main className="layout-content">
                <Routing />
            </main>

        </div>
    );
}