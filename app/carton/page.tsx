"use client";

import { useState } from "react";
import { Divider, Flowers } from "@/components/Ornaments";
import { QrCode, siteUrl } from "@/components/QrCode";
import { WEDDING } from "@/lib/config";

/**
 * Cartons A6 (10,5 × 14,8 cm) à poser sur les assiettes : 4 par feuille A4.
 * Optionnel : une liste de prénoms pour des cartons personnalisés.
 */
export default function CartonPage() {
  const [names, setNames] = useState("");
  const [blank, setBlank] = useState(4);
  const list = names
    .split("\n")
    .map((n) => n.trim())
    .filter(Boolean);
  const cards: (string | null)[] = list.length ? list : Array.from({ length: blank }, () => null);
  const sheets: (string | null)[][] = [];
  for (let i = 0; i < cards.length; i += 4) sheets.push(cards.slice(i, i + 4));

  return (
    <main className="flex min-h-dvh flex-col items-center gap-6 px-4 py-8 print:block print:min-h-0 print:p-0">
      <style>{`@page { size: A4 portrait; margin: 0; }`}</style>

      <section className="no-print w-full max-w-xl space-y-4 rounded-3xl border border-sable bg-papier/70 p-5">
        <h1 className="font-script text-5xl text-terra">Cartons pour les assiettes</h1>
        <p className="text-brun/80">
          Format A6 (10,5 × 14,8 cm), 4 cartons par feuille A4. Imprimez en taille réelle (« 100 % », sans « ajuster à la page »), puis découpez le long des pointillés.
        </p>
        <label className="block">
          <span className="mb-1 block font-medium">Prénoms des invités (facultatif, un par ligne)</span>
          <textarea
            className="field !h-40 py-3"
            placeholder={"Marie\nKarim\nLéa & Thomas"}
            value={names}
            onChange={(e) => setNames(e.target.value)}
          />
          <span className="mt-1 block text-sm text-brun/60">
            {list.length ? `${list.length} carton(s) personnalisé(s), ${sheets.length} feuille(s).` : "Laissez vide pour des cartons identiques."}
          </span>
        </label>
        {!list.length && (
          <label className="flex items-center gap-3">
            <span className="font-medium">Nombre de cartons</span>
            <input
              type="number"
              min={4}
              step={4}
              className="field !h-12 !w-28"
              value={blank}
              onChange={(e) => setBlank(Math.max(4, Math.min(400, Number(e.target.value) || 4)))}
            />
          </label>
        )}
        <button className="btn-primary" onClick={() => window.print()}>
          Imprimer
        </button>
      </section>

      {sheets.map((sheet, s) => (
        <div
          key={s}
          className="grid h-[297mm] w-[210mm] shrink-0 grid-cols-2 grid-rows-2 bg-white shadow-xl max-[820px]:hidden print:!grid print:break-after-page print:last-of-type:break-after-auto print:shadow-none"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} name={sheet[i]} empty={i >= sheet.length} />
          ))}
        </div>
      ))}
      <p className="no-print hidden text-center text-sm text-brun/60 max-[820px]:block">Aperçu disponible sur ordinateur ; l&apos;impression fonctionne aussi depuis le téléphone.</p>
    </main>
  );
}

function Card({ name, empty }: { name: string | null | undefined; empty: boolean }) {
  return (
    <div className="relative h-[148.5mm] w-[105mm] overflow-hidden border-[0.3mm] border-dashed border-sable bg-creme print:border-[#cbb79c]">
      {!empty && (
        <div className="flex h-full flex-col items-center px-[9mm] pt-[11mm] text-center">
          <Flowers className="absolute -right-2 -bottom-1 w-[34mm]" />
          <Flowers className="absolute -left-2 -top-1 w-[24mm] rotate-180" flip />

          {name ? (
            <p className="font-script text-[26pt] leading-none text-terra-fonce">{name}</p>
          ) : (
            <p className="font-serif text-[9pt] uppercase tracking-[.3em] text-terra-fonce">Le mariage de</p>
          )}
          <h2 className={`font-script leading-none text-terra ${name ? "mt-[2mm] text-[19pt]" : "mt-[2mm] text-[25pt]"}`}>{WEDDING.title}</h2>
          <Divider className="mt-[3mm] scale-75" />

          <p className="mt-[2.5mm] font-serif text-[15pt] font-semibold leading-tight text-terra-fonce">
            Vos photos sont
            <br />
            nos plus beaux souvenirs&nbsp;!
          </p>

          <div className="mt-[4mm] rounded-[3mm] border border-sable bg-papier p-[2.5mm]">
            <QrCode className="size-[36mm] [&_svg]:size-full" />
          </div>

          <p className="mt-[3.5mm] font-serif text-[10.5pt] leading-snug text-brun">
            Scannez, présentez-vous
            <br />
            et partagez vos photos du week-end.
          </p>
          <p className="mt-[1.5mm] text-[7pt] text-brun/60">Sans application · {siteUrl().replace(/^https?:\/\//, "")}</p>
          <p className="mt-auto mb-[3mm] font-script text-[17pt] leading-none text-terra">Merci d&apos;être à nos côtés</p>
          <p className="mb-[7mm] font-serif text-[8.5pt] text-terra-fonce">{WEDDING.shortDates} · {WEDDING.venue}</p>
        </div>
      )}
    </div>
  );
}
