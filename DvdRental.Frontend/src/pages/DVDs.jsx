import { useState } from "react";
import DvdModal from "../components/DvdModal";
import Loading from "../components/Loading";
import RentalsModal from "../components/RentalModal";
import ServerError from "../components/ServerError";
import { useDvds } from "../hooks/useDvds";

export default function DVDs() {
    const { dvds, fetchDvds, deleteDVD } = useDvds();

    const [search, setSearch] = useState("");
    const [modal, setModal] = useState(null);
    const [modalMode, setModalMode] = useState(null);
    const [selectedDvd, setSelectedDvd] = useState(null);

    function openModal(type, dvd = null, mode = null) {
        setSelectedDvd(dvd);
        setModal(type);
        setModalMode(mode);
    }

    function closeModal() {
        setModal(null);
        setModalMode(null);
        setSelectedDvd(null);
    }

    async function handleDeleteDvd(id) {
        await deleteDVD(id);
    }

    switch (dvds.state) {
        case "loading":
            return <Loading />;

        case "error":
            return <ServerError error={dvds.message} />;

        case "success": {
            const filteredDvds = (dvds.dvdsData ?? []).filter(dvd => {
                const query = search.toLowerCase();

                return (
                    dvd.title.toLowerCase().includes(query) ||
                    dvd.category.toLowerCase().includes(query)
                );
            });

            return (
                <main className="page">
                    <header className="page-header">
                        <div>
                            <h1>DVDs</h1>
                            <p className="page-subtitle">
                                Manage your DVD catalog and rentals.
                            </p>
                        </div>

                        <button
                            className="button"
                            onClick={() => openModal("dvd")}
                        >
                            + New DVD
                        </button>
                    </header>

                    <section className="table-container">
                        <input
                            className="search-input"
                            type="search"
                            placeholder="Search DVDs by title or category..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Release Date</th>
                                    <th>Duration</th>
                                    <th>Quantity</th>
                                    <th>Available</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredDvds.map(dvd => (
                                    <tr key={dvd.id}>
                                        <td>
                                            <strong>{dvd.title}</strong>
                                        </td>

                                        <td>{dvd.category}</td>

                                        <td>
                                            {new Date(
                                                dvd.releaseDate
                                            ).toLocaleDateString()}
                                        </td>

                                        <td>{dvd.durationMinutes} min</td>

                                        <td>{dvd.quantity}</td>

                                        <td>
                                            <span
                                                className={
                                                    dvd.available > 0
                                                        ? "badge badge-success"
                                                        : "badge badge-danger"
                                                }
                                            >
                                                {dvd.available}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="actions">
                                                <button
                                                    className="button button-small button-secondary"
                                                    onClick={() =>
                                                        openModal(
                                                            "rentals",
                                                            dvd,
                                                            "list"
                                                        )
                                                    }
                                                >
                                                    Rented To
                                                </button>

                                                <button
                                                    className="button button-small button-success"
                                                    onClick={() =>
                                                        openModal(
                                                            "rentals",
                                                            dvd,
                                                            "create"
                                                        )
                                                    }
                                                >
                                                    New Rent
                                                </button>

                                                <button
                                                    className="button button-small"
                                                    onClick={() =>
                                                        openModal("dvd", dvd)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="button button-small button-danger"
                                                    onClick={() =>
                                                        handleDeleteDvd(dvd.id)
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

                    {modal === "dvd" && (
                        <DvdModal
                            dvd={selectedDvd}
                            close={closeModal}
                        />
                    )}

                    {modal === "rentals" && selectedDvd && (
                        <RentalsModal
                            dvd={selectedDvd}
                            mode={modalMode}
                            close={closeModal}
                        />
                    )}
                </main>
            );
        }

        default:
            return <ServerError error="Something went wrong!" />;
    }
}