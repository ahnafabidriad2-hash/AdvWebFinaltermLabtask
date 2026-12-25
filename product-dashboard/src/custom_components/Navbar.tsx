"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/rendering", label: "Rendering" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // "/" matches only itself; the others also match their sub-pages.
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="border-b border-neutral-500 bg-white dark:border-neutral-500 dark:bg-asphalt-raised">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="mr-auto font-bold text-brand hover:text-brand-dark dark:text-sky-300 dark:hover:text-sky-200"
        >
          Product Inventory
        </Link>
        <div className="flex gap-2 md:order-last">
          <ThemeToggle />
          {/* The wrapper hides the menu button once the links fit on screen. */}
          <div className="md:hidden">
            <Button
              variant="secondary"
              aria-expanded={open}
              aria-controls="nav-links"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close" : "Menu"}
            </Button>
          </div>
        </div>
        <ul
          id="nav-links"
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 md:flex md:w-auto md:flex-row`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={`block rounded-sm px-3 py-2 font-medium ${
                  isCurrent(link.href)
                    ? "bg-brand text-white hover:bg-brand-dark"
                    : "hover:bg-neutral-200 dark:hover:bg-neutral-600"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
