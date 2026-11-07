import styles from "../styles/performance.module.css"
import { createContext, memo, useContext, useState } from "react";
type Theme = "light" | "dark";

const ThemeContext = createContext<Theme | undefined>(undefined);
function useThemeContext() {
    const context = useContext(ThemeContext);
    if(!context) {
        throw new Error('Error in ThemeContext');
    }
    return context;
}

export default function Memo05() {
    const [theme, setTheme] = useState<Theme>('dark');

    function handleClick() {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    }

    return (
        <ThemeContext value={theme}>
            <button onClick={handleClick}>
                Switch Theme
            </button>
            <Greeting name="asdf" />
        </ThemeContext>
    );
}

const Greeting = memo(({ name }: { name: string }) => {
    console.log("Greeting was rendered at", new Date().toLocaleTimeString());
    console.log("ぷろっすに変更が無くても、コンテキストが変更されると再レンダーされてしまう。")
    const theme = useThemeContext();
    return <h3 className={styles[theme]}>Hello, {name}</h3>
});
