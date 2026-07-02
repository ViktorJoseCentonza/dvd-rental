import { Outlet } from "react-router-dom";
import Header from "../components/Header";
export default function DefaultLayout() {
    return (
        <>
            <Header />
            <main className="bg-secondary pt-3 pb-3 flex-grow-1">
                <Outlet />
            </main>
        </>
    );
}