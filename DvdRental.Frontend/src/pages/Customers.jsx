import { useState } from "react";
import CustomerModal from "../components/CustomerModal";
import Loading from "../components/Loading";
import ServerError from "../components/ServerError";
import { useCustomers } from "../hooks/useCustomers";

export default function CustomersPage() {
    const { customers, deleteCustomer } = useCustomers();

    const [search, setSearch] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [showModal, setShowModal] = useState(false);

    function filteredCustomers() {
        const list = customers.customersData || [];
        const value = search.toLowerCase();

        return list.filter(customer => {
            const name =
                `${customer.firstName} ${customer.lastName}`.toLowerCase();

            const email = customer.email.toLowerCase();

            return name.includes(value) || email.includes(value);
        });
    }

    function openCreateModal() {
        setSelectedCustomer(null);
        setShowModal(true);
    }

    function openEditModal(customer) {
        setSelectedCustomer(customer);
        setShowModal(true);
    }

    function closeModal() {
        setSelectedCustomer(null);
        setShowModal(false);
    }

    switch (customers.state) {
        case "loading":
            return <Loading />;

        case "error":
            return <ServerError error={customers.message} />;

        case "success":
            return (
                <main className="page">
                    <header className="page-header">
                        <div>
                            <h1>Customers</h1>
                            <p className="page-subtitle">
                                Manage customer records and contact details.
                            </p>
                        </div>

                        <button
                            className="button"
                            onClick={openCreateModal}
                        >
                            + New Customer
                        </button>
                    </header>

                    <section className="table-container">
                        <input
                            className="search-input"
                            placeholder="Search customers..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredCustomers().map(customer => (
                                    <tr key={customer.id}>
                                        <td>
                                            <strong>
                                                {customer.firstName}{" "}
                                                {customer.lastName}
                                            </strong>
                                        </td>

                                        <td>{customer.email}</td>

                                        <td>
                                            <div className="actions">
                                                <button
                                                    className="button button-small"
                                                    onClick={() =>
                                                        openEditModal(customer)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="button button-small button-danger"
                                                    onClick={() =>
                                                        deleteCustomer(
                                                            customer.id
                                                        )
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

                    {showModal && (
                        <CustomerModal
                            customer={selectedCustomer}
                            close={closeModal}
                        />
                    )}
                </main>
            );

        default:
            return <ServerError error="Something went wrong!" />;
    }
}