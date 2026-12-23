"use client";

import Link from "next/link";
import { useRef } from "react";
import { SECTIONS, type SectionId } from "@/content/site";

/* Two lines that become an X. The menu button shows them parallel; inside the
   open menu they start parallel and turn into the close icon. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={open ? "menu-icon is-open" : "menu-icon"}
    >
      <span />
      <span />
    </span>
  );
}

/*
  A native modal <dialog>: the browser traps focus inside it, closes it on Escape
  and returns focus to the menu button. Only below 768px; wider screens show
  the links in the nav.
*/
export function MobileMenu({ current }: { current: SectionId | null }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls="site-menu"
        onClick={() => dialog.current?.showModal()}
        className="needs-js icon-button md:hidden"
      >
        <MenuIcon open={false} />
      </button>

      <dialog
        id="site-menu"
        ref={dialog}
        aria-label="Menu"
        className="site-menu"
      >
        <div className="mx-4 mt-3 flex items-center justify-between rounded-xl border border-transparent py-2 pr-2 pl-4">
          <span className="type-label">Prashant Singh</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="icon-button"
          >
            <MenuIcon open />
          </button>
        </div>
        <nav aria-label="Menu" className="px-(--page-gutter) pt-12">
          <ul className="flex flex-col gap-2">
            {SECTIONS.map((section, i) => (
              <li key={section.id} style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={`/#${section.id}`}
                  onClick={close}
                  aria-current={current === section.id ? "true" : undefined}
                  className="block py-2 type-heading-2 text-ink-muted hover:text-ink aria-[current=true]:text-ink"
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
}
