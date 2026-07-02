import { createContext, useEffect, useState } from "react";

export const CustomersContext = createContext();

export function CustomersProvider({ children }) {
    const [customers, setCustomers] = useState({
        state: "loading"
    });

    async function getErrorMessage(response) {
        const text = await response.text();

        try {
            const data = JSON.parse(text);
            return data.message || text;
        } catch {
            return text || "Something went wrong";
        }
    }

    async function fetchCustomers() {
        try {
            const response = await fetch(
                "http://localhost:5228/api/Customers"
            );

            if (!response.ok) {
                throw new Error(await getErrorMessage(response));
            }

            const data = await response.json();

            setCustomers({
                state: "success",
                customersData: data
            });
        } catch (err) {
            setCustomers({
                state: "error",
                message: `error type: ${err.message}`
            });
        }
    }

    useEffect(() => {
        fetchCustomers();
    }, []);

    async function createCustomer(customer) {
        const response = await fetch(
            "http://localhost:5228/api/Customers",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(customer)
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        const data = await response.json();

        await fetchCustomers();

        return data;
    }

    async function updateCustomer(id, customer) {
        const response = await fetch(
            `http://localhost:5228/api/Customers/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(customer)
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchCustomers();
    }

    async function deleteCustomer(id) {
        const response = await fetch(
            `http://localhost:5228/api/Customers/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchCustomers();
    }

    return (
        <CustomersContext.Provider
            value={{
                customers,
                fetchCustomers,
                createCustomer,
                updateCustomer,
                deleteCustomer
            }}
        >
            {children}
        </CustomersContext.Provider>
    );
}