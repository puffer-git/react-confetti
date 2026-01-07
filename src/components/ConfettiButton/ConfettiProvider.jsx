import { createContext, useContext } from "react";
import Confetti from 'js-confetti';

const ConfettiContext = createContext(new Confetti());

export function ConfettiProvider({ children }) {
    return (
        <ConfettiContext.Provider>
            {children}
        </ConfettiContext.Provider>
    );
}

export function useConfettiProvider() {
    const context = useContext(ConfettiContext);
    if (context === undefined) {
        throw new Error(
            "useConfettiProvider must be used within a ConfettiProvider"
        );
    }
    return context;
}