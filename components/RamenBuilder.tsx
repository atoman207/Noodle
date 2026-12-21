"use client";

import { useMemo, useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import { tx } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { noodles, toppings } from "@/lib/menu";

export function RamenBuilder({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [noodle, setNoodle] = useState(noodles[0].id);
  const [tops, setTops] = useState<string[]>([]);
  const picked = noodles.find((n) => n.id === noodle)!;
  const label = useMemo(() => {
    const t = tops.map((id) => tx(locale, toppings.find((x) => x.id === id)!.name)).join(" + ");
    return `${tx(locale, picked.name)}${t ? " + " + t : ""}`;
  }, [locale, picked, tops]);

  return (
    <div className="builder">
      <h3 className="display">{dict.builder.title}</h3>
      <p className="kicker">{dict.builder.pick}</p>
      <div className="chips">
        {noodles.map((item) => (
          <button key={item.id} type="button" className={`chip${noodle === item.id ? " on" : ""}`} onClick={() => setNoodle(item.id)}>
            {tx(locale, item.name)}
          </button>
        ))}
      </div>
      <p className="kicker">{dict.builder.tops}</p>
      <div className="chips">
        {toppings.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip${tops.includes(item.id) ? " on" : ""}`}
            onClick={() => setTops((prev) => (prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]))}
          >
            {tx(locale, item.name)}
          </button>
        ))}
      </div>
      <p>
        <strong>{dict.builder.result}:</strong> {label}
      </p>
      <button className="btn-yellow" type="button" onClick={() => navigator.clipboard.writeText(`#MyRamenChallenge ${label} @Noodles24`)}>
        {dict.builder.share}
      </button>
    </div>
  );
}
