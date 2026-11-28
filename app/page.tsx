import Hero from '@/components/home/Hero';
import AboutIntro from '@/components/home/AboutIntro';
import Services from '@/components/home/Services';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Packages from '@/components/home/Packages';
import Process from '@/components/home/Process';
import Testimonials from '@/components/home/Testimonials';
import Blogs from '@/components/home/Blogs';
import FinalCta from '@/components/home/FinalCta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Services />
      <WhyChooseUs />
      <Packages />
      <Process />
      <Testimonials />
      <Blogs />
      <FinalCta />
    </>
  );
}