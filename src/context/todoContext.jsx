import { createContext } from "react";
import { Flip } from "react-toastify";
export const TodoContext = createContext({});

export let setting = createContext({
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Flip,
});