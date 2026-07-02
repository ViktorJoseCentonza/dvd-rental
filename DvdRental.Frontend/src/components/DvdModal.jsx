import { useState } from "react";
import { useDvds } from "../hooks/useDvds";
import Modal from "./Modal";

export default function DvdModal({ dvd, close }) {
    const { createDVD, updateDVD } = useDvds();

    const [error, setError] = useState("");

    const [dvdForm, setDvdForm] = useState({
        title: dvd?.title ?? "",
        category: dvd?.category ?? "",
        releaseDate: dvd?.releaseDate?.split("T")[0] ?? "",
        durationMinutes: dvd?.durationMinutes ?? "",
        quantity: dvd?.quantity ?? ""
    });

    function updateField(e) {
        const { name, value } = e.target;

        setError("");

        setDvdForm(form => ({
            ...form,
            [name]:
                name === "durationMinutes" || name === "quantity"
                    ? Number(value)
                    : value
        }));
    }

    async function saveDVD(e) {
        e.preventDefault();

        try {
            setError("");

            if (dvd) {
                await updateDVD(dvd.id, dvdForm);
            } else {
                await createDVD(dvdForm);
            }

            close();
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <Modal
            title={dvd ? "Edit DVD" : "New DVD"}
            close={close}
        >
            <form className="form" onSubmit={saveDVD}>
                {error && (
                    <div className="form-error">
                        {error}
                    </div>
                )}

                <div className="form-group">
                    <label>Title</label>
                    <input
                        name="title"
                        placeholder="Enter DVD title"
                        value={dvdForm.title}
                        onChange={updateField}
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <input
                        name="category"
                        placeholder="Action, Drama, Comedy..."
                        value={dvdForm.category}
                        onChange={updateField}
                    />
                </div>

                <div className="form-group">
                    <label>Release Date</label>
                    <input
                        name="releaseDate"
                        type="date"
                        value={dvdForm.releaseDate}
                        onChange={updateField}
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Duration</label>
                        <input
                            name="durationMinutes"
                            type="number"
                            placeholder="Minutes"
                            value={dvdForm.durationMinutes}
                            onChange={updateField}
                        />
                    </div>

                    <div className="form-group">
                        <label>Quantity</label>
                        <input
                            name="quantity"
                            type="number"
                            placeholder="Copies"
                            value={dvdForm.quantity}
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

                    <button className="button">
                        Save
                    </button>
                </div>
            </form>
        </Modal>
    );
}