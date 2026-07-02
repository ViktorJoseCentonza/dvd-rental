import { useState } from "react";
import { useCustomers } from "../hooks/useCustomers";
import Modal from "./Modal";

export default function CustomerModal({ customer, close, onSaved }) {
    const { createCustomer, updateCustomer } = useCustomers();

    const [error, setError] = useState("");

    const [customerForm, setCustomerForm] = useState({
        firstName: customer?.firstName ?? "",
        lastName: customer?.lastName ?? "",
        email: customer?.email ?? ""
    });

    function updateField(e) {
        setError("");

        setCustomerForm(form => ({
            ...form,
            [e.target.name]: e.target.value
        }));
    }

    async function saveCustomer(e) {
        e.preventDefault();

        try {
            setError("");

            const savedCustomer = customer
                ? await updateCustomer(customer.id, customerForm)
                : await createCustomer(customerForm);

            onSaved?.(savedCustomer);

            close();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <Modal
            title={customer ? "Edit Customer" : "New Customer"}
            close={close}
        >
            <form className="form" onSubmit={saveCustomer}>
                {error && (
                    <div className="form-error">
                        {error}
                    </div>
                )}

                <div className="form-row">
                    <div className="form-group">
                        <label>First Name</label>
                        <input
                            name="firstName"
                            placeholder="First name"
                            value={customerForm.firstName}
                            onChange={updateField}
                        />
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>
                        <input
                            name="lastName"
                            placeholder="Last name"
                            value={customerForm.lastName}
                            onChange={updateField}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="customer@email.com"
                        value={customerForm.email}
                        onChange={updateField}
                    />
                </div>

                <div className="modal-actions">
                    <button
                        type="button"
                        className="button button-secondary"
                        onClick={close}
                    >
                        Cancel
                    </button>

                    <button className="button">
                        Save Customer
                    </button>
                </div>
            </form>
        </Modal>
    );
}