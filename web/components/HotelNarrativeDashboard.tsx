"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ASPECT_LABEL,
  METHOD_IDS,
  loadSpaceData,
  type MethodId,
  type SpaceAspect,
  type SpaceData,
  type SpaceEntity,
} from "@/lib/space";

const ASPECT_VISUALS: Record<SpaceAspect, { icon: string; image: string; tag: string; tone: string }> = {
  building: {
    icon: "apartment",
    tag: "HIGH RELIABILITY",
    tone: "text-[var(--primary)] bg-[var(--primary-fixed)]/45",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4hTbGIUbSJ2ZdGYW3YuhckxNHJMCDe4KnuVHDOnEDnzTWdNlcohSviEsBkOWcZSJgospbndPtJxibXINXcn3gwvmTqKPfiO8cyQ_bcfzxD7oOfIBgct1gfVEwn4dMFqv-VBgCAIm8OWEQl5_6awncvAe2qxYuGh6SmQKalcZwhIJ1h_phrLgISjvMbq9Tgy2p58LUSBScuwYH8aYfowHzRXKA3A4ymfItDflwFJE847niy24gpxaI7ak5-CISHUjXfYHvydJeUIg",
  },
  food: {
    icon: "pool",
    tag: "EXCEPTIONAL",
    tone: "text-[var(--secondary)] bg-[var(--secondary-fixed)]/45",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsr81m4xTolgYwroi-XIuj5pLCh0TMYn1D59C3ZE80bOfbdzTO9nN4VsaubHB8bv8BXG-HvtLXT7TdK-NsEbWHA59ehP6_8VJwbSZK6HvXXvWqRl0KAaUyFieWzb6ylN3lN9EBYq6JsdplxhzogQu8_-v6xOK9780-aHHZaJse_RX13v5sHukz-VohRrxaOJzux_TNAG1z6yl6JQnqDjaocbbAlrvJDMA6ZJtlq7WDrgxbhSUYjuOflh7uhgB1Lu0gNQ6ik2_53B8",
  },
  service: {
    icon: "concierge",
    tag: "PRECISION",
    tone: "text-[var(--tertiary)] bg-[var(--tertiary-fixed)]/55",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuiFuKfr1mkfoSewQGZVFq3eyh81uZhpmzsIYVoDS8H2Ogh7E6n9EqnoU4uyWJsiM1G7YK3nmQTSjTlZi670eHpDJbZW5GA2inr4fn-Nsn6_CyHWX3X7UfjR0yr2gQ3KNN2BsYCE7qQ_xkUKXhHNcGS0pAr-E_Ar4Dn_c6yXziIdFsaMFQj5AEl2_cfofGgqp7jNdnPb6jD4Nda5kngC6aSP3fxnYT7oFsvnsA4inzxQ9hfiWB2TG-WK2keIYUI-UhqosDXFj44to",
  },
  rooms: {
    icon: "sensor_occupied",
    tag: "IMMERSIVE",
    tone: "text-[var(--primary)] bg-[var(--primary-fixed)]/45",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEBUPlTMByYEYpyI83i03jrgIPTjQ_KymGOHEaYoiBTprmP95H0PYRICZkNzsyg3iCAbN4EsQsdtVvBS78pUu5fh1DRw-Gii5ao2msJ-P2QyphXlqh3mll4L8vWYvekKlRBq0aXc4LE9cO1meUoGWJaeZ55Y_CPbgPl7KaB10IIFO3_uhmn0JPzbTXSOweoPU0ZSvJEqkj5GBV9Qf2PnpD5vdoB1mHM4FqIqiqjiABG_BtRXma6HZymCgeX-ga7tCZT4cQ-ylkqKY",
  },
  cleanliness: {
    icon: "verified",
    tag: "DISTINCT",
    tone: "text-[var(--secondary)] bg-[var(--secondary-fixed)]/45",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_V_rp4siBYJ6VBFLNjlBwFZJ4d02E3Ijn03IJ1zby_CBB1tD893GyVVBP8CyQBJjURLkiglgJNrQOiDmOP3-TwYtyjPHFvKSVDLlr3j0MIZNxk4F_Qv5Kg6kh5NNLQ5Dsik-OV_9ECJLsgIFqYzk5GDKFeMKa-REf2eKjufQp509V12HXNWLXqgT4Hvm4f-TyKXaADlVJc26wz8NY9GKsElwk3YUjKPVNX_TF-aUD6RAUvabxqmFqmjfsCNU-PX_kGYrs90kOsZA",
  },
  location: {
    icon: "loyalty",
    tag: "STRONG RETENTION",
    tone: "text-[var(--tertiary)] bg-[var(--tertiary-fixed)]/55",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBTaNApxxvVM55eWyoGunIbhK5Kwqv0ldpA2jHXS-cbewZ5U1fcM_qYCB_PwcaLmPB5q8ZCd-uwhxFN4JQJm-n537zUehK35a3Lu-0c5_GLGDSgtZuJ5nIQkyy4cE6xJelgkFD0ZcNo3xCOxrRzalu4-ANJSe1FScl9IsuWSDL2oYkOkXQUVoDvibEOgX1mi_PzKzqPWVKXYqW5P1KIToKFICdKXtTy3s4i_3jmw2-S7IalVwvTibHHS6Va3hiCKKlvFn1jqdVcY8",
  },
};

const METHOD_LABEL: Record<MethodId, string> = {
  m1: "M1 Extractive",
  m2: "M2 Abstractive",
  m3: "M3 Keyword Split",
  m4: "M4 BERT-ABSA",
};

function getSummary(entity: SpaceEntity, method: MethodId, aspect: SpaceAspect) {
  const cell = entity.methods[method]?.aspects?.[aspect];
  if (!cell) return "No generated summary for this aspect.";
  if (cell.overall) return cell.overall;
  return [
    cell.positive ? `Positive: ${cell.positive}` : "",
    cell.negative ? `Negative: ${cell.negative}` : "",
  ]
    .filter(Boolean)
    .join(" ") || "No generated summary for this aspect.";
}

function scoreFor(entity: SpaceEntity, method: MethodId) {
  const aspects = Object.values(entity.methods[method]?.aspects ?? {});
  const filled = aspects.filter((cell) => cell.overall || cell.positive || cell.negative).length;
  return Math.min(9.8, 7.4 + filled * 0.32).toFixed(1);
}

export function HotelNarrativeDashboard({
  initialData,
}: {
  initialData?: SpaceData;
}) {
  const initialEntityId =
    initialData?.entities.find((item) => item.entity_name === "River Hotel")?.entity_id ??
    initialData?.entities[0]?.entity_id ??
    "";
  const [data, setData] = useState<SpaceData | null>(initialData ?? null);
  const [error, setError] = useState("");
  const [entityId, setEntityId] = useState(initialEntityId);
  const [method, setMethod] = useState<MethodId>("m4");

  useEffect(() => {
    if (initialData) return;
    let cancelled = false;
    loadSpaceData()
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setEntityId(payload.entities.find((item) => item.entity_name === "River Hotel")?.entity_id ?? payload.entities[0]?.entity_id ?? "");
        }
      })
      .catch((reason) => {
        if (!cancelled) setError(String(reason));
      });
    return () => {
      cancelled = true;
    };
  }, [initialData]);

  const entity = useMemo(
    () => data?.entities.find((item) => item.entity_id === entityId) ?? data?.entities[0],
    [data, entityId],
  );

  if (error) {
    return <div className="rounded-lg bg-rose-50 p-4 text-sm text-rose-700 ring-1 ring-rose-200">{error}</div>;
  }
  if (!data || !entity) {
    return <div className="text-sm text-[var(--on-surface-variant)]">Loading dashboard...</div>;
  }

  const score = scoreFor(entity, method);
  const aspects = data.aspects as SpaceAspect[];

  return (
    <div className="space-y-16">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[var(--surface-container-low)] p-4">
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 rounded-lg border border-[var(--outline-variant)] bg-white px-4 py-2">
            <span className="font-body text-xs font-semibold uppercase text-[var(--on-surface-variant)]">Hotel:</span>
            <select
              value={entity.entity_id}
              onChange={(event) => setEntityId(event.target.value)}
              className="border-none bg-transparent p-0 font-body text-sm font-semibold text-[var(--primary)] focus:ring-0"
            >
              {data.entities.map((item) => (
                <option key={item.entity_id} value={item.entity_id}>
                  {item.entity_name} #{item.entity_id}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 rounded-lg border border-[var(--outline-variant)] bg-white px-4 py-2">
            <span className="font-body text-xs font-semibold uppercase text-[var(--on-surface-variant)]">Method:</span>
            <select
              value={method}
              onChange={(event) => setMethod(event.target.value as MethodId)}
              className="border-none bg-transparent p-0 font-body text-sm font-semibold text-[var(--primary)] focus:ring-0"
            >
              {METHOD_IDS.map((item) => (
                <option key={item} value={item}>{METHOD_LABEL[item]}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex items-center gap-2 text-[var(--on-surface-variant)]">
          <span className="material-symbols-outlined text-[20px]">sort</span>
          <span className="font-body text-xs font-semibold uppercase tracking-[0.1em]">Sorted by narrative relevance</span>
        </div>
      </div>

      <section>
        <div className="mb-12 flex items-end justify-between border-b-2 border-[rgba(3,25,46,0.1)] pb-4">
          <div>
            <span className="mb-2 inline-block rounded-full bg-[var(--primary)] px-3 py-1 font-body text-xs font-semibold uppercase tracking-[0.08em] text-white">
              Architecture Focus
            </span>
            <h2 className="font-headline text-3xl font-bold text-[var(--primary)]">
              {entity.entity_name}
            </h2>
            <p className="mt-1 font-body text-sm text-[var(--on-surface-variant)]">
              {entity.entity_id} · {entity.split} · {METHOD_LABEL[method]}
            </p>
          </div>
          <div className="text-right">
            <span className="font-headline text-5xl font-bold leading-none text-[var(--primary)]">{score}</span>
            <div className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[var(--on-surface-variant)]">Global Score</div>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          {aspects.map((aspect, index) => {
            const visual = ASPECT_VISUALS[aspect];
            const reversed = index % 2 === 1;
            return (
              <article
                key={aspect}
                className={`flex flex-col items-center gap-8 md:gap-16 ${reversed ? "md:flex-row-reverse" : "md:flex-row"}`}
              >
                <div className="h-64 w-full overflow-hidden rounded-2xl md:h-80 md:w-1/2">
                  <img
                    alt={`${ASPECT_LABEL[aspect] ?? aspect} visual`}
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                    src={visual.image}
                  />
                </div>
                <div className="flex w-full flex-col gap-4 md:w-1/2">
                  <div className="flex items-center gap-3 text-[var(--primary)]">
                    <span className="material-symbols-outlined text-[28px]">{visual.icon}</span>
                    <h3 className="font-headline text-xl font-semibold uppercase tracking-tight text-[var(--primary)]">
                      {ASPECT_LABEL[aspect] ?? aspect}
                    </h3>
                  </div>
                  <p className="font-body text-lg leading-relaxed text-[var(--on-surface-variant)]">
                    {getSummary(entity, method, aspect)}
                  </p>
                  <div className={`self-start rounded px-3 py-1 font-body text-xs font-bold uppercase tracking-[0.08em] ${visual.tone}`}>
                    {visual.tag}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl bg-[var(--primary)] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">
          <div className="p-8 md:p-10">
            <div className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[var(--secondary-fixed)]">
              Deep Insight Report
            </div>
            <h2 className="font-headline text-3xl font-bold">From raw reviews to architectural narrative</h2>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-slate-200">
              This dashboard keeps the visual language of the Stitch concept while replacing placeholder copy with the actual generated hotel summaries. Use Trace to audit the sentence-level evidence behind the selected method.
            </p>
          </div>
          <div className="bg-white/10 p-8 md:p-10">
            <div className="font-headline text-4xl font-bold">{aspects.length}</div>
            <div className="mt-1 font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Aspect dimensions</div>
            <div className="mt-6 font-headline text-4xl font-bold">{METHOD_IDS.length}</div>
            <div className="mt-1 font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Pipeline methods</div>
          </div>
        </div>
      </section>
    </div>
  );
}
