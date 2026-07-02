import { NavLink } from "react-router-dom";

export default function Header() {
    return (
        <header className="app-header">
            <div className="app-logo">
                <NavLink to="/" className="logo-link">
                    <div className="logo-text d-flex flex-column">
                        <span className="logo-title">
                            Rentalino
                        </span>

                        <span className="logo-subtitle">
                            DVD Rental Manager
                        </span>
                    </div>
                </NavLink>
            </div>

            <nav className="app-nav">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    DVDs
                </NavLink>

                <NavLink
                    to="/customers"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Customers
                </NavLink>

                <NavLink
                    to="/rentals"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Rentals
                </NavLink>
            </nav>
        </header>
    );
}