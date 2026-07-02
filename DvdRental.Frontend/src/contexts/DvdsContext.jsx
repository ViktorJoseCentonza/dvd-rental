import { createContext, useEffect, useState } from "react";

export const DvdsContext = createContext();

export function DvdsProvider({ children }) {
    const [dvds, setDvds] = useState({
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

    async function fetchDvds() {
        try {
            const response = await fetch(
                "http://localhost:5228/api/dvds"
            );

            if (!response.ok) {
                throw new Error(await getErrorMessage(response));
            }

            const data = await response.json();

            setDvds({
                state: "success",
                dvdsData: data
            });
        } catch (err) {
            setDvds({
                state: "error",
                message: `error type: ${err.message}`
            });
        }
    }

    useEffect(() => {
        fetchDvds();
    }, []);

    async function createDVD(dvd) {
        const response = await fetch(
            "http://localhost:5228/api/dvds",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dvd)
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchDvds();
    }

    async function updateDVD(id, dvd) {
        const response = await fetch(
            `http://localhost:5228/api/dvds/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dvd)
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchDvds();
    }

    async function deleteDVD(id) {
        const response = await fetch(
            `http://localhost:5228/api/dvds/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(await getErrorMessage(response));
        }

        await fetchDvds();
    }

    return (
        <DvdsContext.Provider
            value={{
                dvds,
                fetchDvds,
                createDVD,
                updateDVD,
                deleteDVD
            }}
        >
            {children}
        </DvdsContext.Provider>
    );
}