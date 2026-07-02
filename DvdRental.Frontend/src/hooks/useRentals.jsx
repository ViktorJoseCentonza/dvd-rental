import { useContext } from "react";
import { RentalsContext } from "../contexts/RentalsContext";

export function useRentals() {
    return useContext(RentalsContext);
}