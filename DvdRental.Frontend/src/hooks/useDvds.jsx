import { useContext } from "react";
import { DvdsContext } from "../contexts/DvdsContext";

export function useDvds() {
    return useContext(DvdsContext);
}