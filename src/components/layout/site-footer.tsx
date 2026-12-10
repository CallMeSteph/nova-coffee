import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { contactCta, mainNav, projectCredit, projectNotice } from "@/config/site";

/**
 * Shared footer. Set on linen so it stands apart from both the espresso
 * closings and the cream page. Opens with a way to the contact page from
 * anywhere on the site, and carries the fictional-brand notice and credit.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-espresso/10 bg-linen">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-8 border-b border-espresso/15 pb-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12 lg:pb-14">
          <p className="max-w-[30rem] font-display text-[1.5rem] leading-snug text-espresso md:text-[1.75rem]">
            ¿Una pregunta o una idea?{" "}
            <em className="text-roast [font-variation-settings:'SOFT'_100]">
              Toda conversación empieza con un hola.
            </em>
          </p>
          <ButtonLink href={contactCta.href} variant="outline" className="justify-self-start">
            {contactCta.label}
          </ButtonLink>
        </div>

        <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Logo className="self-start" />
          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] gap-x-9 md:flex md:flex-wrap">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-espresso underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-(--duration-base) ease-(--ease-out-soft) hover:decoration-terracotta"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-espresso/15 pt-6 text-sm leading-relaxed text-ink-muted md:flex-row md:justify-between md:gap-8">
          <p>{projectNotice}</p>
          <p>{projectCredit}</p>
        </div>
      </Container>
    </footer>
  );
}
