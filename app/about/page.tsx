import { ArrowRight, UserRound } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import Process from '@/components/home/Process';
import { ABOUT_PAGE_CONTENT } from '@/content/about';
import { createNoIndexMetadata } from '@/lib/seo';

export function generateMetadata() {
  return createNoIndexMetadata({
    title: ABOUT_PAGE_CONTENT.pageTitle,
    description: ABOUT_PAGE_CONTENT.subtitle,
    canonicalPath: '/about',
  });
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={ABOUT_PAGE_CONTENT.pageTitle}
        subtitle={ABOUT_PAGE_CONTENT.subtitle}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <Section tone="ivory" ariaLabel="Our story">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow={ABOUT_PAGE_CONTENT.storyEyebrow}
              title={
                <>
                  {ABOUT_PAGE_CONTENT.storyTitleBefore}{' '}
                  <em className="italic text-gold-700">{ABOUT_PAGE_CONTENT.storyTitleAccent}</em>{' '}
                  {ABOUT_PAGE_CONTENT.storyTitleAfter}
                </>
              }
            />
            <div className="mt-8 space-y-5">
              {ABOUT_PAGE_CONTENT.story.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-light-body sm:text-lg sm:leading-8">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" ariaLabel="How we work">
        <Container>
          <SectionHeading
            eyebrow={ABOUT_PAGE_CONTENT.valuesEyebrow}
            title={
              <>
                {ABOUT_PAGE_CONTENT.valuesTitleBefore}{' '}
                <em className="italic text-gold-700">{ABOUT_PAGE_CONTENT.valuesTitleAccent}</em>
              </>
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_PAGE_CONTENT.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.07} className="h-full">
                <Card className="h-full min-h-48 border-gold-500/25 p-6">
                  <span className="font-display text-3xl text-gold-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-navy-950">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-light-body">{value.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Process showScopeNote={false} showVisaSample={false} />

      <Section tone="ivory" ariaLabel="Leadership">
        <Container>
          <SectionHeading
            eyebrow={ABOUT_PAGE_CONTENT.leadershipEyebrow}
            title={
              <>
                {ABOUT_PAGE_CONTENT.leadershipTitleBefore}{' '}
                <em className="italic text-gold-700">{ABOUT_PAGE_CONTENT.leadershipTitleAccent}</em>
              </>
            }
            lead={ABOUT_PAGE_CONTENT.leadershipIntro}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PAGE_CONTENT.leadershipRoles.map((role, index) => (
              <Reveal key={role} delay={index * 0.08} className="h-full">
                <Card className="flex h-full min-h-56 flex-col items-center justify-center border-gold-500/25 p-7 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-card border border-gold-500/30 bg-white text-gold-700">
                    <UserRound aria-hidden className="h-8 w-8" strokeWidth={1.4} />
                  </span>
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-eyebrow text-gold-700">
                    {ABOUT_PAGE_CONTENT.leadershipPlaceholderLabel}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-navy-950">{role}</h3>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="navy" className="relative overflow-hidden" ariaLabel="Contact our team">
        <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold-500/25 lg:inset-6" />
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-gold-200">
                {ABOUT_PAGE_CONTENT.ctaEyebrow}
              </p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-dark-foreground sm:text-5xl">
                {ABOUT_PAGE_CONTENT.ctaLead}{' '}
                <em className="italic text-gold-200">{ABOUT_PAGE_CONTENT.ctaAccent}</em>
              </h2>
              <div aria-hidden className="hairline-gradient mx-auto mt-6 h-px w-16" />
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {ABOUT_PAGE_CONTENT.ctaBody}
              </p>
              <Button href="/contact" size="lg" className="mt-8">
                {ABOUT_PAGE_CONTENT.ctaLabel}
                <ArrowRight aria-hidden className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
