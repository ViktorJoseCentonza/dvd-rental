import { createContext, useEffect, useState } from "react";

export const RentalsContext = createContext();

export function RentalsProvider({ children }) {
    const [rentals, setRentals] = useState({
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

    async function fetchRentals() {
        try {
            const response = await fetch(
                "http://localhost:5228/api/rentals"
            );

            if (!response.ok) {
                throw new Error(await getErrorMessage(response));
            }

            const data = await response.json();

            setRentals({
                state: "success",
                rentalsData: data
            });
        } catch (err) {
            setRentals({
                state: "error",
                message: `error type: ${err.message}`
            });
        }
    }

    useEffect(() => {
        fetchRentals();
    }, []);

    async function createRental(rental) {
        const payload = {
            customerId: Number(rental.customerId),
            dvdId: Number(rental.dvdId),
            rentalDate: rental.rentalDate,
            expectedReturnDate: rental.expectedReturnDate
        };

        const response = await fetch(
            "http://localhost:5228/api/rentals",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchRentals();
    }

    async function returnRental(id) {
        const response = await fetch(
            `http://localhost:5228/api/rentals/${id}/return`,
            {
                method: "PUT"
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchRentals();
    }

    async function deleteRental(id) {
        const response = await fetch(
            `http://localhost:5228/api/rentals/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchRentals();
    }

    return (
        <RentalsContext.Provider
            value={{
                rentals,
                fetchRentals,
                setRentals,
                createRental,
                returnRental,
                deleteRental
            }}
        >
            {children}
        </RentalsContext.Provider>
    );
}