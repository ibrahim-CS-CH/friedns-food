import { ThemeToggle } from "./theme-toggle"

    export const Navbar = () => {
        return (
            <div className="flex justify-between items-center p-4 " >
                <ThemeToggle />
            </div>
        )
    }