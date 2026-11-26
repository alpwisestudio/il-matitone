"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { hours, shop } from "./content";

// Barra in basso solo su telefono: compare quando i bottoni della hero escono dallo schermo,
// così WhatsApp e telefono restano sempre sotto il pollice.
export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 500;
      const atMap = document.getElementById("vieni")?.getBoundingClientRect().top ?? 1e9;
      setVisible(passed && atMap > -400);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div aria-hidden="true" className="stripes h-1" />
      <div className="flex gap-2 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a
          href={shop.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-wa text-base font-semibold text-white active:bg-wa-hover"
        >
          Scrivici su WhatsApp
        </a>
        <a
          href={shop.phoneHref}
          tabIndex={visible ? 0 : -1}
          className="flex min-h-12 items-center justify-center rounded-full border-2 border-ink/80 px-5 text-base font-semibold active:bg-ink active:text-paper"
        >
          Chiama
        </a>
      </div>
    </div>
  );
}

const noopSubscribe = () => () => {};

// Tabella orari con il giorno di oggi evidenziato (calcolato nel browser).
export function HoursTable() {
  // Sul server il giorno non si sa (null); nel browser getDay() parte da domenica, la tabella da lunedì.
  const today = useSyncExternalStore(
    noopSubscribe,
    () => (new Date().getDay() + 6) % 7,
    () => null,
  );

  return (
    <table className="mt-3 w-full text-[17px]">
      <tbody className="divide-y divide-line border-y border-line">
        {hours.map((h, i) => {
          const isToday = i === today;
          return (
            <tr key={h.day} className={isToday ? "bg-paper-2" : ""}>
              <th scope="row" className={`py-2.5 pr-3 pl-2 text-left ${isToday ? "font-semibold" : "font-normal"}`}>
                {h.day}
                {isToday && (
                  <span className="ml-2 rounded-full bg-orange/25 px-2 py-0.5 text-xs font-semibold text-ink">oggi</span>
                )}
              </th>
              <td
                className={`whitespace-nowrap py-2.5 pr-2 text-right text-[15px] tabular-nums min-[400px]:text-[17px] ${h.time === "Chiuso" ? "text-muted" : ""} ${
                  isToday ? "font-semibold" : ""
                }`}
              >
                {h.time}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
