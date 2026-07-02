import { useState } from "react";
import { useRentals } from "../hooks/useRentals";

export default function RentalsPage() {
    const {
        rentals,
        returnRental,
        deleteRental
    } = useRentals();

    const [search, setSearch] = useState("");

    const filteredRentals = (rentals.rentalsData ?? [])
        .filter(rental => {
            const query = search.toLowerCase();

            const firstName = rental.customer.firstName.toLowerCase();
            const lastName = rental.customer.lastName.toLowerCase();
            const fullName = `${firstName} ${lastName}`;
            const email = rental.customer.email?.toLowerCase() ?? "";
            const dvdTitle = rental.dvd.title.toLowerCase();

            return (
                firstName.includes(query) ||
                lastName.includes(query) ||
                fullName.includes(query) ||
                email.includes(query) ||
                dvdTitle.includes(query)
            );
        })
        .sort(
            (a, b) =>
                new Date(b.rentalDate) - new Date(a.rentalDate)
        );

    if (rentals.state === "loading") {
        return <p>Loading rentals...</p>;
    }

    if (rentals.state === "error") {
        return <p>{rentals.message}</p>;
    }

    return (
        <main className="page">
            <header className="page-header">
                <div>
                    <h1>Rentals History</h1>
                    <p className="page-subtitle">
                        View rental activity, returns and customer history.
                    </p>
                </div>
            </header>

            <section className="table-container">
                <input
                    className="search-input"
                    type="text"
                    placeholder="Search customer, email or DVD..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <table>
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>DVD</th>
                            <th>Rental Date</th>
                            <th>Expected Return</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredRentals.map(rental => (
                            <tr key={rental.id}>
                                <td>
                                    <strong>
                                        {rental.customer.firstName}{" "}
                                        {rental.customer.lastName}
                                    </strong>
                                </td>

                                <td>{rental.dvd.title}</td>

                                <td>
                                    {new Date(
                                        rental.rentalDate
                                    ).toLocaleDateString()}
                                </td>

                                <td>
                                    {new Date(
                                        rental.expectedReturnDate
                                    ).toLocaleDateString()}
                                </td>

                                <td>
                                    {rental.actualReturnDate ? (
                                        <span className="badge badge-success">
                                            Returned{" "}
                                            {new Date(
                                                rental.actualReturnDate
                                            ).toLocaleDateString()}
                                        </span>
                                    ) : (
                                        <span className="badge badge-warning">
                                            Not returned
                                        </span>
                                    )}
                                </td>

                                <td>
                                    <div className="actions">
                                        <button
                                            className="button button-small button-success"
                                            disabled={rental.actualReturnDate}
                                            onClick={() =>
                                                returnRental(rental.id)
                                            }
                                        >
                                            Return
                                        </button>

                                        <button
                                            className="button button-small button-danger"
                                            onClick={() =>
                                                deleteRental(rental.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </main>
    );
}