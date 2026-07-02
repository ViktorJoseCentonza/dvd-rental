import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomers } from "../hooks/useCustomers";
import { useRentals } from "../hooks/useRentals";
import Modal from "./Modal";

export default function RentalModal({
    dvd,
    mode,
    close,
    onSuccess
}) {
    const {
        rentals,
        fetchRentals,
        createRental,
        returnRental,
        deleteRental
    } = useRentals();

    const { customers } = useCustomers();
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [customerSearch, setCustomerSearch] = useState("");

    const [rentalForm, setRentalForm] = useState({
        dvdId: dvd.id,
        customerId: null,
        rentalDate: "",
        expectedReturnDate: ""
    });

    async function refreshRentalChanges() {
        await fetchRentals();
        await onSuccess?.();
    }

    function filteredCustomers() {
        const search = customerSearch.toLowerCase();

        return customers.customersData?.filter(customer => {
            const name =
                `${customer.firstName} ${customer.lastName}`.toLowerCase();

            const email = customer.email?.toLowerCase() ?? "";

            return name.includes(search) || email.includes(search);
        }) ?? [];
    }

    function selectCustomer(customer) {
        setError("");
        setSelectedCustomer(customer);

        setRentalForm(form => ({
            ...form,
            customerId: customer.id
        }));
    }

    function updateField(e) {
        setError("");

        setRentalForm(form => ({
            ...form,
            [e.target.name]: e.target.value
        }));
    }

    async function saveRental(e) {
        e.preventDefault();

        try {
            setError("");

            await createRental(rentalForm);
            await refreshRentalChanges();

            close();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleReturn(id) {
        try {
            setError("");

            await returnRental(id);
            await refreshRentalChanges();
        } catch (err) {
            setError(err.message);
        }
    }

    async function handleDelete(id) {
        try {
            setError("");

            await deleteRental(id);
            await refreshRentalChanges();
        } catch (err) {
            setError(err.message);
        }
    }

    const dvdRentals =
        rentals.rentalsData?.filter(
            rental =>
                rental.dvd.id === dvd.id &&
                rental.actualReturnDate === null
        ) ?? [];

    return (
        <Modal
            title={
                mode === "create"
                    ? `Rent ${dvd.title}`
                    : `${dvd.title} Rentals`
            }
            close={close}
        >
            {error && (
                <div className="form-error">
                    {error}
                </div>
            )}

            {mode === "create" && (
                <div className="form">
                    <div className="form-group">
                        <label>Customer</label>

                        <input
                            placeholder="Search customer by name or email..."
                            value={customerSearch}
                            onChange={e => {
                                setError("");
                                setCustomerSearch(e.target.value);
                            }}
                        />
                    </div>

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="button button-secondary"
                            onClick={() => navigate("/customers")}
                        >
                            + Manage Customers
                        </button>
                    </div>

                    <div className="customer-list">
                        {filteredCustomers().map(customer => (
                            <button
                                key={customer.id}
                                type="button"
                                className={
                                    selectedCustomer?.id === customer.id
                                        ? "customer-option customer-option-selected"
                                        : "customer-option"
                                }
                                onClick={() => selectCustomer(customer)}
                            >
                                <strong>
                                    {customer.firstName} {customer.lastName}
                                </strong>

                                {customer.email && (
                                    <span>{customer.email}</span>
                                )}
                            </button>
                        ))}
                    </div>

                    {selectedCustomer && (
                        <p className="selected-info">
                            Selected customer:{" "}
                            <strong>
                                {selectedCustomer.firstName}{" "}
                                {selectedCustomer.lastName}
                            </strong>
                        </p>
                    )}

                    <form className="form" onSubmit={saveRental}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Rental Date</label>
                                <input
                                    name="rentalDate"
                                    type="date"
                                    value={rentalForm.rentalDate}
                                    onChange={updateField}
                                />
                            </div>

                            <div className="form-group">
                                <label>Expected Return</label>
                                <input
                                    name="expectedReturnDate"
                                    type="date"
                                    value={rentalForm.expectedReturnDate}
                                    onChange={updateField}
                                />
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button
                                type="button"
                                className="button button-secondary"
                                onClick={close}
                            >
                                Cancel
                            </button>

                            <button
                                className="button button-success"
                                disabled={
                                    !rentalForm.customerId ||
                                    !rentalForm.rentalDate ||
                                    !rentalForm.expectedReturnDate
                                }
                            >
                                Create Rental
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {mode === "list" && (
                <div>
                    {dvdRentals.length === 0 ? (
                        <p className="empty-state">
                            This DVD has no active rentals.
                        </p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {dvdRentals.map(rental => (
                                    <tr key={rental.id}>
                                        <td>
                                            <strong>
                                                {rental.customer.firstName}{" "}
                                                {rental.customer.lastName}
                                            </strong>
                                        </td>

                                        <td>
                                            <div className="actions">
                                                <button
                                                    type="button"
                                                    className="button button-small button-success"
                                                    onClick={() =>
                                                        handleReturn(rental.id)
                                                    }
                                                >
                                                    Return
                                                </button>

                                                <button
                                                    type="button"
                                                    className="button button-small button-danger"
                                                    onClick={() =>
                                                        handleDelete(rental.id)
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
                    )}
                </div>
            )}
        </Modal>
    );
}