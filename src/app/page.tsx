import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Transparent collateral-backed lending on Stellar",
  description:
    "PledgeOS coordinates off-chain pawn operations with on-chain loan lifecycle, repayment, and auditable events on Stellar.",
};

const trustPillars = [
  {
    title: "Off-chain, where it belongs",
    body: "Customer identity, KYC documents, appraisal evidence, and physical custody records stay in controlled systems operated by the pawn operator. Nothing sensitive is written to a public ledger.",
  },
  {
    title: "On-chain, where it matters",
    body: "Loan terms, funding, repayments, maturity transitions, and settlement are recorded on Stellar via Soroban contracts. Every financial action produces an auditable, tamper-evident event.",
  },
  {
    title: "Linked by opaque references",
    body: "On-chain records carry opaque identifiers that point to off-chain operational records. Auditors can verify the financial trail without ever exposing personal data.",
  },
];

const lifecycle = [
  { step: "01", title: "Appraise & offer", detail: "Operator records collateral and issues a transparent loan offer." },
  { step: "02", title: "Agree on-chain", detail: "Customer accepts terms; a Soroban contract locks the agreement." },
  { step: "03", title: "Fund & repay", detail: "Funding and repayments settle as Stellar asset transfers." },
  { step: "04", title: "Release or resolve", detail: "Settlement triggers collateral release; defaults follow agreed rules." },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <header className="border-b border-border bg-surface/80 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand text-sm font-bold text-brand-foreground">
              P
            </span>
            <span>PledgeOS</span>
          </Link>
          <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
            <a href="#trust-model" className="text-muted-foreground transition-colors hover:text-foreground">
              Trust model
            </a>
            <a href="#how-it-works" className="text-muted-foreground transition-colors hover:text-foreground">
              How it works
            </a>
            <Link
              href="/sign-in"
              className="rounded-md bg-brand px-4 py-2 font-medium text-brand-foreground transition-colors hover:opacity-90"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <section className="border-b border-border bg-surface-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center rounded-full bg-brand-muted px-3 py-1 text-xs font-semibold tracking-wide text-brand">
              Built on Stellar &amp; Soroban
            </p>
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Collateral-backed lending,{" "}
              <span className="text-brand">transparent by design.</span>
            </h1>
            <p className="max-w-lg text-lg leading-8 text-muted-foreground">
              PledgeOS gives pawn operators a modern workflow for appraisal, custody, and
              lending — while customers get a verifiable on-chain record of every loan
              action that affects their money.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/sign-in"
                className="inline-flex h-12 items-center justify-center rounded-md bg-brand px-6 font-medium text-brand-foreground transition-colors hover:opacity-90"
              >
                Get started
              </Link>
              <a
                href="#trust-model"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-surface px-6 font-medium text-foreground transition-colors hover:bg-surface-muted"
              >
                See the trust model
              </a>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-surface p-6 shadow-sm">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              At a glance
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-muted text-[10px] font-bold text-brand">✓</span>
                <span className="text-muted-foreground"><span className="font-medium text-foreground">Programmable agreements.</span> Loan terms enforced by Soroban smart contracts.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-muted text-[10px] font-bold text-brand">✓</span>
                <span className="text-muted-foreground"><span className="font-medium text-foreground">Private by default.</span> Identity, KYC, and custody data never touch the chain.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-muted text-[10px] font-bold text-brand">✓</span>
                <span className="text-muted-foreground"><span className="font-medium text-foreground">Auditable end-to-end.</span> Every payment and state change is a verifiable on-chain event.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-muted text-[10px] font-bold text-brand">✓</span>
                <span className="text-muted-foreground"><span className="font-medium text-foreground">Real operations.</span> Built around real pawn workflows — appraisal, custody, release.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="trust-model" className="border-b border-border bg-background">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand">The trust model</p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Private operations. Public proof.
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              PledgeOS separates what must stay confidential from what benefits from
              transparency. The result is a system operators can run and customers can verify.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {trustPillars.map((pillar) => (
              <article
                key={pillar.title}
                className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-6"
              >
                <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{pillar.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-border bg-surface-muted p-6">
            <p className="text-sm leading-7 text-muted-foreground">
              <span className="font-semibold text-foreground">The boundary, plainly:</span>{" "}
              physical collateral is never on-chain. Personal data is never on-chain. Only the
              agreed loan state, asset movements, and contract events that both parties rely on
              are recorded on Stellar — so the money trail is verifiable without compromising
              anyone&apos;s privacy.
            </p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-b border-border bg-surface-muted">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand">How it works</p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              From collateral to settlement, end to end.
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              A single workflow connects the operator&apos;s back office to an on-chain
              agreement both sides can trust.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lifecycle.map((item) => (
              <div key={item.step} className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-6">
                <span className="font-mono text-sm font-semibold text-brand">{item.step}</span>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Ready to run transparent pawn operations?
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Start with an account and see how PledgeOS brings clarity to every loan.
            </p>
          </div>
          <Link
            href="/sign-in"
            className="inline-flex h-12 items-center justify-center rounded-md bg-brand px-6 font-medium text-brand-foreground transition-colors hover:opacity-90"
          >
            Sign in to PledgeOS
          </Link>
        </div>
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PledgeOS. Open-source collateral-backed lending on Stellar.</p>
          <div className="flex gap-6">
            <a href="#trust-model" className="transition-colors hover:text-foreground">Trust model</a>
            <a href="https://github.com/PledgeOS" className="transition-colors hover:text-foreground" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
