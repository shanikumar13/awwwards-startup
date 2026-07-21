'use client';

import { SmoothScroll } from '@/components/providers/SmoothScroll';
import { PageTransition } from '@/components/providers/PageTransition';
import { CustomCursor } from '@/components/cursor/CustomCursor';
import { Loader } from '@/components/ui/Loader';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Work } from '@/components/sections/Work';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <CustomCursor />
      <PageTransition>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Work />
          <Services />
          <Process />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </PageTransition>
    </SmoothScroll>
  );
}
