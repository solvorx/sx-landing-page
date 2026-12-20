import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  dentuxBillingNotice,
  dentuxConfig,
  dentuxPlans,
  type DentuxPlan,
} from "@/lib/dentux";
import { waLink } from "@/lib/site";

const formatQuota = (value: number) =>
  new Intl.NumberFormat("es-PY").format(value);

function quotaLines(plan: DentuxPlan) {
  return [
    plan.maxUsers === 1
      ? "1 usuario con acceso"
      : `Hasta ${formatQuota(plan.maxUsers)} usuarios con acceso`,
    plan.maxAppointmentsPerMonth === null
      ? "Turnos sin tope"
      : `Hasta ${formatQuota(plan.maxAppointmentsPerMonth)} turnos por mes`,
    ...(plan.quota.whatsapp > 0
      ? [`${formatQuota(plan.quota.whatsapp)} avisos por WhatsApp al mes`]
      : []),
    `${formatQuota(plan.quota.email)} avisos por correo al mes`,
  ];
}

/**
 * Planes de DentuX. No se muestran precios: se ven en el panel y en el
 * checkout, en vivo desde VorPay (ver `dentuxBillingNotice` y la cláusula
 * "Cómo se paga" de `src/lib/legal.ts`, que tienen que decir lo mismo). Los
 * límites son espejo del catálogo real de `sx-dentux-service`.
 */
export function DentuxPlans() {
  return (
    <section
      id="planes"
      aria-labelledby="planes-title"
      className="scroll-mt-(--header-h) bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Planes</Badge>
          <h2
            id="planes-title"
            className="mt-6 font-display text-3xl font-semibold text-balance text-brand-ink lg:text-4xl"
          >
            Empezá gratis y crecé cuando la agenda lo pida
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-slate/65">
            La diferencia entre planes está en el equipo, los turnos por mes y
            los avisos por WhatsApp y correo. Agenda, pacientes y portal del
            paciente están en todos.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {dentuxPlans.map((plan, i) => (
            <Reveal
              as="li"
              key={plan.code}
              delay={i * 0.1}
              className={`flex flex-col rounded-4xl border p-8 lg:p-10 ${
                plan.featured
                  ? "border-brand-ink/15 bg-brand-ink/[0.02] shadow-[0_30px_70px_-50px] shadow-brand-ink"
                  : "border-brand-ink/8 bg-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <h3 className="font-display text-xl font-semibold text-brand-ink">
                  {plan.name}
                </h3>
                {plan.featured && (
                  <span className="rounded-full bg-brand-magenta/10 px-3 py-1 text-xs font-medium text-brand-magenta">
                    Más elegido
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate/65">
                {plan.summary}
              </p>

              <ul className="mt-7 flex-1 space-y-2.5 border-t border-brand-ink/8 pt-7">
                {[...quotaLines(plan), ...plan.includes].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-brand-slate/70"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-teal"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <Button
                href={waLink}
                variant={plan.featured ? "primary" : "ghost"}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-8 self-start"
              >
                Quiero el plan {plan.name}
              </Button>
            </Reveal>
          ))}
        </ul>

        <Reveal
          delay={0.15}
          className="mx-auto mt-10 max-w-3xl rounded-3xl border border-brand-amber/30 bg-brand-amber/[0.07] px-6 py-5"
        >
          <p className="text-sm leading-relaxed text-brand-slate/75">
            <b className="font-semibold text-brand-ink">Sobre los precios:</b>{" "}
            {dentuxBillingNotice}{" "}
            <Link
              href={dentuxConfig.termsPath}
              className="font-medium text-brand-blue underline underline-offset-2"
            >
              Ver términos y condiciones de {dentuxConfig.name}
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
