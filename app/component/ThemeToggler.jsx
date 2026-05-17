"use client"

import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes"
import { Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
function ThemeToggler() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null
    return (
        <Button
            className={"cursor-pointer"}
            variant="gost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
            {theme === "light" ? <Moon className="size-5" /> : <Sun className="size-5" />}
        </Button>
    )
}

export default ThemeToggler
