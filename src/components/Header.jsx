import React, { useState, useEffect, useRef } from "react";
import './Header.css';

export default function Header({
    brand = { text: "plant", href: "/" },
    links = [
        { label: "Главная", href: "#" },
        { label: "Растения", href: "#" },
        { label: "Животные", href: "#" },
        { label: "Кустарники", href: "#" }
    ]
}) {
    const [open, setOpen] = useState(false);
    const navRef = useRef(null);

    // Close nav when clicking outside nav or burger
    useEffect(() => {
        if (!open) return;
        const handleClick = (e) => {
            if (
                navRef.current &&
                !navRef.current.contains(e.target) &&
                !e.target.classList.contains("hdr__burger") &&
                !e.target.closest('.hdr__burger')
            ) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [open]);

    // Close nav on Escape key
    useEffect(() => {
        if (!open) return;
        const handleKey = (e) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [open]);

    // Prevent body scroll when nav open (on mobile)
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <header className="hdr">
            <a className="hdr__logo" href={brand.href} tabIndex={0}>
                {brand.text}
            </a>

            <button
                className="hdr__burger"
                aria-label={open ? "Закрыть меню" : "Открыть меню"}
                aria-expanded={open}
                aria-controls="main-navigation"
                onClick={() => setOpen((v) => !v)}
                type="button"
                tabIndex={0}
            >
                <span />
                <span />
                <span />
            </button>

            <nav
                id="main-navigation"
                className={`hdr__nav${open ? " is-open" : ""}`}
                ref={navRef}
                aria-hidden={!open && window.innerWidth < 768}
            >
                {links.map((l) => (
                    <a
                        key={l.label}
                        className="hdr__link"
                        href={l.href}
                        tabIndex={open || window.innerWidth >= 768 ? 0 : -1}
                        onClick={e => {
                            e.preventDefault();
                            if (l.onClick) l.onClick();
                            setOpen(false);
                        }}
                    >
                        {l.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}