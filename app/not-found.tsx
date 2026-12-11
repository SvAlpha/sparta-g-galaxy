import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        subtitle="The page you are looking for could not be found."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Not found' }]}
      />
      <Section tone="ivory">
        <Container>
          <div className="mx-auto max-w-3xl border border-gold-500/30 border-t-2 border-t-gold-500 bg-white px-6 py-12 text-center shadow-soft sm:px-10 sm:py-16">
            <p className="font-display text-6xl font-medium text-gold-700">404</p>
            <h2 className="mt-4 font-display text-3xl font-medium text-navy-950">
              This page is unavailable
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-light-body">
              Check the address or return to the homepage.
            </p>
            <Button href="/" className="mt-8">
              Return home
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
