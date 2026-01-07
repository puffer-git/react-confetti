import { ConfettiProvider, useConfettiProvider } from "./ConfettiProvider";

export default function ConfettiButton({ children, onClick }) {
    const confetti = useConfettiProvider();

    const handleClick = () => {
        onClick();
        confetti.addConfetti();
    };

    return (
        <ConfettiProvider>
            <button className="btn" onClick={handleClick}>
                {children}
            </button>
        </ConfettiProvider>
    );
}