import type { Metadata } from 'next';
import Image from 'next/image';
import { FaArrowLeft, FaFolderOpen } from 'react-icons/fa6';

import { Footer } from '@/shared/components/layout/footer';
import { Navbar } from '@/shared/components/layout/navbar';
import { ButtonLink } from '@/shared/components/ui/button-link';

export const metadata: Metadata = {
  title: 'Page Not Found — Charles',
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main
        id="main-content"
        className="flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-24 text-center md:pt-40 md:pb-32 lg:px-8"
      >
        <Image
          src="/images/mascot/fallbacks/confused.png"
          alt=""
          width={144}
          height={144}
          aria-hidden="true"
          className="h-32 w-32 object-contain md:h-36 md:w-36"
        />
        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Error 404
        </p>
        <h1 className="mt-4 text-heading-sm font-bold leading-tight tracking-[-0.04em] md:text-4xl lg:text-5xl">
          Page <span className="font-accent font-normal tracking-normal">Not Found</span>
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
          This page doesn’t exist or may have been moved. Head back home or jump straight into selected works.
        </p>

        <div className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row">
          <ButtonLink href="/">
            <FaArrowLeft aria-hidden="true" />
            Back to Home
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            <FaFolderOpen aria-hidden="true" />
            Browse Projects
          </ButtonLink>
        </div>
      </main>

      <Footer />
    </div>
  );
}
